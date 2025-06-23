import { CartItem } from "@/features/orders/types"

export async function createPreferenceId(cartItems: CartItem[]){
    if (cartItems.length === 0) return

    try {
        const res = await fetch('/api/create_preference', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                items: cartItems.map(item => ({
                    id: item.product.id,
                    title: item.product.name,
                    description: item.product.description,
                    picture_url: item.product.image, 
                    category_id: item.product.category,
                    quantity: item.quantity,
                    unit_price: item.product.price,
                    currency_id: 'ARS',
                })),
                payer: {
                    name: 'Test User',
                    email: 'test0@gmail.com',
                },
            }),
        })

    if (!res.ok) throw new Error('Error al crear preferencia')

    const data = await res.json()

    return data.preferenceId
    } catch (err) {
    console.error('Error al crear preferencia:', err)
    }

    return
  }


export async function paymentAction({ selectedPaymentMethod, formData }: { selectedPaymentMethod: string, formData: any }): Promise<any> {
    try {
        console.log("Procesando pago con método:", selectedPaymentMethod);
        console.log("Datos del formulario:", JSON.stringify(formData));

        if (selectedPaymentMethod !== "wallet_purchase" && selectedPaymentMethod !== "onboarding_credits") {
            const response = await fetch("/api/process_payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            // if (!response.ok) throw new Error("Error al procesar el pago");
            console.log("Respuesta del pago mercadopago.ts:", JSON.stringify(response));
            return await response.json();
        }

        return {status:"redirecting"}; // Para pagos con wallet o onboarding_credits, asumimos que el pago es aprobado directamente
    } catch (error) {
        console.error("Error en el pago:", error);
        throw error;
    }
}