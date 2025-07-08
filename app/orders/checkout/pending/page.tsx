import { Suspense } from "react"
import CheckoutPendingPage from "../../../../components/pages/PendingClient"

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Esperando la aprobación del pago...</div>}>
      <CheckoutPendingPage />
    </Suspense>
  )
}
