export interface PaymentResult {
  id: string | number;
  status: "approved" | "pending" | "failure" | "redirecting";
}
