import { NextRequest, NextResponse } from 'next/server'
import { MercadoPagoConfig, Payment } from 'mercadopago'

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADO_PAGO_ACCESS_TOKEN as string,
  options: { timeout: 5000 },
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const payment = new Payment(client)
    console.log('Procesando pago con datos:', JSON.stringify(body))

    const response = await payment.create({ body })
    console.log('Respuesta del pago:', response)
    return NextResponse.json(response, { status: 200 })
  } catch (error) {
    console.error('Error creando pago:', error)
    return NextResponse.json({ error: 'Error al procesar el pago' }, { status: 500 })
  }
}
