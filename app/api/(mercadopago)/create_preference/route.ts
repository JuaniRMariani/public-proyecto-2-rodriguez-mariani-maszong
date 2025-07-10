import { NextRequest, NextResponse } from 'next/server'
import { Preference } from 'mercadopago'
import { clientMP } from '@/features/mercadopago/client';

export async function POST(req: NextRequest) {
  try {
    // const body = await req.json()
    const { items, payer } = await req.json();
    const preference = new Preference(clientMP)

    const result = await preference.create({ 
      body: {
        items,
        payer,
        // back_urls: {
        //     success: "https://climbgear.vercel.app/orders/checkout/success",
        //     failure: "https://climbgear.vercel.app/orders/checkout/failure",
        //     pending: "https://climbgear.vercel.app/orders/checkout/pending",
        // },
        // auto_return: "approved",
      },
  })

    return NextResponse.json({ preferenceId: result.id }, { status: 200 })
  } catch (error) {
    console.error('Error creando preferencia', error)
    return NextResponse.json({ error: 'Error al crear preferencia' }, { status: 500 })
  }
}
