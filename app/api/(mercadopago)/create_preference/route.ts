import { NextRequest, NextResponse } from 'next/server'
import { MercadoPagoConfig, Preference } from 'mercadopago'

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN as string,
  options: { timeout: 5000 },
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const preference = new Preference(client)
    const result = await preference.create({
      body: body
    })

    return NextResponse.json({ preferenceId: result.id }, { status: 200 })
  } catch (error) {
    console.error('Error creando preferencia', error)
    return NextResponse.json({ error: 'Error al crear preferencia' }, { status: 500 })
  }
}
