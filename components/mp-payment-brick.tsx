"use client"

import { paymentAction } from '@/features/checkout/mercadopago';
import { Payment, initMercadoPago  } from '@mercadopago/sdk-react';
import { useContext, useEffect } from 'react';
import { useRouter } from "next/navigation";
import { CartContext } from '@/context/cart-context';

interface PaymentBrickProps {
    preferenceId: string;
    setIsRedirecting: (isRedirecting: boolean) => void;
}

export default function PaymentBrick({ preferenceId, setIsRedirecting }: PaymentBrickProps) {
    const { clearCart } = useContext(CartContext);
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
        const result = await paymentAction(param);
        console.log("Respuesta del pago brick.tsx:", JSON.stringify(result));

        if (result.status === "approved") {
            router.push(`/orders/checkout/success?payment_id=${result.id}&status=${result.status}`);
            clearCart();
            createOrder(
                {
                    code: result.id,
                    userId: result.userId,
                    totalPrice: result.transactionAmount, // O el campo que corresponda al total
                    status: result.status,
                }
            )
        } else if (result.status === "pending") {
            router.push(`/orders/checkout/pending?payment_id=${result.id}&status=${result.status}`);
        } else if (result.status === "failure") {
            router.push(`/orders/checkout/failure?payment_id=${result.id}&status=${result.status}`);
        } else if (result.status === "redirecting") {
            setIsRedirecting(true)
        } else {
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