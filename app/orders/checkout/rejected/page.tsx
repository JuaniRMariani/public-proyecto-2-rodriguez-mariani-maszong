import { Suspense } from "react"
import CheckoutFailurePage from "../../../../components/pages/FailureClient"

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Pago fallido...</div>}>
      <CheckoutFailurePage />
    </Suspense>
  )
}
