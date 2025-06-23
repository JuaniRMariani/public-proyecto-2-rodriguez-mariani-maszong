import { NextRequest, NextResponse } from 'next/server'
import { Payment } from 'mercadopago'
import { clientMP } from '@/features/mercadopago/client'


export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const payment = new Payment(clientMP)
    console.log('Procesando pago con datos:', JSON.stringify(body))

    const response = await payment.create({ body })
    console.log('Respuesta del pago:', response)
    return NextResponse.json(response, { status: 200 })
  } catch (error) {
    console.error('Error creando pago:', JSON.stringify(error))
    return NextResponse.json({ error: 'Error al procesar el pago en mercado pago' }, { status: 500 })
  }
}
