import { Suspense } from "react"
import ClimbingStore from "../components/pages/HomePage"

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Trayendo productos recomendados para vos...</div>}>
      <ClimbingStore />
    </Suspense>
  )
}
