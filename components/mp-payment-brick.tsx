"use client"

import { paymentAction } from '@/features/checkout/mercadopago';
import { Payment, initMercadoPago  } from '@mercadopago/sdk-react';
import { useContext, useEffect } from 'react';
import { useRouter } from "next/navigation";
import { CartContext } from '@/context/cart-context';
import { createOrder } from '@/features/orders/actions';
import { CreateOrderPayload } from '@/features/orders/types';
import { useSession } from 'next-auth/react';

interface PaymentBrickProps {
    preferenceId: string;
    setIsRedirecting: (isRedirecting: boolean) => void;
}

export default function PaymentBrick({ preferenceId, setIsRedirecting }: PaymentBrickProps) {
    const { data } = useSession();
    const { cartItems, clearCart, getTotalPrice } = useContext(CartContext);
    const router = useRouter();

    useEffect(() => {
        // Inicializás MercadoPago al montar el componente
        initMercadoPago(process.env.NEXT_PUBLIC_MERCADO_PAGO_PUBLIC_KEY!, { locale: "es-AR" })
    }, [])
    
    const initialization = {
        amount: 100,
        preferenceId: preferenceId,
    };
    const customization = {
        paymentMethods: {
            ticket: ["all"],
            creditCard: ["all"],
            prepaidCard: ["all"],
            debitCard: ["all"],
            mercadoPago: ["all"],
        },
    };

    const onSubmit = async (param: any) => {
        const paymentResult = await paymentAction(param);

        const clientEmail = (param?.selectedPaymentMethod === "wallet_purchase" || param.selectedPaymentMethod === "onboarding_credits") ? 
            data?.user?.email || "" : 
            param?.formData?.payer.email || "";
        
        try {
            if (paymentResult.status === "approved") {
                const orderData: CreateOrderPayload = {
                    code: paymentResult.id.toString(),
                    userId: data?.user?.id.toString(),
                    clientEmail: clientEmail,
                    createdAt: new Date(),
                    products: cartItems.map((item) => ({
                        productId: item.product.id,
                        quantity: item.quantity,
                    })),
                    totalPrice: getTotalPrice(),
                    status: paymentResult.status,
                };

                    const orderResult = createOrder(orderData);
                    console.log("Orden creada:", orderResult);
                    clearCart();
                    router.push(`/orders/checkout/success?payment_id=${paymentResult.id}&status=${paymentResult.status}`);
                
            } else if (paymentResult.status === "pending") {
                router.push(`/orders/checkout/pending?payment_id=${paymentResult.id}&status=${paymentResult.status}`);
            } else if (paymentResult.status === "redirecting") {
                setIsRedirecting(true)
            } else if (paymentResult.status === "failure") {
                router.push(`/orders/checkout/failure?payment_id=${paymentResult.id}&status=${paymentResult.status}`);
            } else {
                router.push(`/orders/checkout/failure?error=Estado no manejado`);
            }
        } catch (error) {
            console.error("Error al crear la orden:", error);
            router.push(`/orders/checkout/failure?error=Estado no manejado`);
        }      
    };

    const onError = async (error: any) => {
        // callback llamado para todos los casos de error de Brick
        console.log(error);
    };
    const onReady = async () => {
        /*
        Callback llamado cuando el Brick está listo.
        Aquí puede ocultar cargamentos de su sitio, por ejemplo.
        */
    }; 

    return (
        <Payment
            initialization={initialization}
            customization={customization}
            onSubmit={onSubmit}
            onReady={onReady}
            onError={onError}
        />
    )
}