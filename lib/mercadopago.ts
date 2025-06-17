interface MercadoPagoItem {
  id: string
  title: string
  description: string
  quantity: number
  unit_price: number
  currency_id: string
}

interface MercadoPagoPayer {
  name: string
  surname: string
  email: string
  phone: {
    area_code: string
    number: string
  }
  address: {
    street_name: string
    street_number: string
    zip_code: string
  }
}

interface MercadoPagoShipments {
  cost: number
  mode: string
}

interface MercadoPagoBackUrls {
  success: string
  failure: string
  pending: string
}

interface MercadoPagoPreferenceRequest {
  items: MercadoPagoItem[]
  payer: MercadoPagoPayer
  shipments: MercadoPagoShipments
  back_urls: MercadoPagoBackUrls
  auto_return: string
  external_reference: string
  notification_url: string
}

interface MercadoPagoPreferenceResponse {
  id: string
  init_point: string
  sandbox_init_point: string
}

export async function createMercadoPagoPreference(
  preferenceData: MercadoPagoPreferenceRequest,
): Promise<MercadoPagoPreferenceResponse> {
  try {
    const response = await fetch("/api/mercadopago/create-preference", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(preferenceData),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error creating MercadoPago preference:", error)
    throw error
  }
}

export async function getMercadoPagoStatus(paymentId: string) {
  try {
    const response = await fetch(`/api/mercadopago/payment-status?payment_id=${paymentId}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error("Error getting MercadoPago status:", error)
    throw error
  }
}
