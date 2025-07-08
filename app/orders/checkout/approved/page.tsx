import { Suspense } from "react"
import SuccessClient from "../../../../components/pages/SuccessClient"

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Cargando confirmación de pago...</div>}>
      <SuccessClient />
    </Suspense>
  )
}
