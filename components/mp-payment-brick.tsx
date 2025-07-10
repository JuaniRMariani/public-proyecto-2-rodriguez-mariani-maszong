"use client"

import { paymentAction } from '@/features/mercadopago/useMercadoPago';
import { Payment, initMercadoPago  } from '@mercadopago/sdk-react';
import { useContext, useEffect, useRef } from 'react';
import { useRouter } from "next/navigation";
import { CartContext } from '@/context/cart-context';
import { createOrder } from '@/features/orders/actions';
import { CreateOrderPayload } from '@/features/orders/types';
import { useSession } from 'next-auth/react';

interface PaymentBrickProps {
    preferenceId: string;
    setIsRedirecting: (isRedirecting: boolean) => void;
    setIsProcessingPayment: (isProcessingPayment: boolean) => void;
}

export default function PaymentBrick({ preferenceId, setIsRedirecting, setIsProcessingPayment }: PaymentBrickProps) {
    const { data } = useSession();
    const { cartItems, clearCart, getTotalPrice } = useContext(CartContext);
    const router = useRouter();
    const hasPushedRef = useRef(false);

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

        setIsProcessingPayment(true);


        const clientEmail = (param?.selectedPaymentMethod === "wallet_purchase" || param.selectedPaymentMethod === "onboarding_credits") ? 
            data?.user?.email || "" : 
            param?.formData?.payer.email || "";
        try {
            if (paymentResult.status === "approved" || paymentResult.status === "pending") {
                const orderData: CreateOrderPayload = {
                    code: `ORD-${paymentResult.id.toString()}`,
                    userId: data?.user?.id.toString(),
                    clientEmail: clientEmail,
                    createdAt: new Date(),
                    items: cartItems.map((item) => ({
                        productId: item.product.id,
                        quantity: item.quantity,
                    })),
                    totalPrice: getTotalPrice(),
                    status: paymentResult.status,
                };

                const orderResult = await createOrder(orderData);
                console.log("Orden creada:", orderResult);
                
                hasPushedRef.current = true;
                router.push(`/orders/checkout/${paymentResult.status}?payment_id=${paymentResult.id}&status=${paymentResult.status}`)                        
            } 
            else if (paymentResult.status === "redirecting") {
                setIsRedirecting(true)
            } 
            else if (paymentResult.status === "rejected") {
                router.push(`/orders/checkout/rejected?payment_id=${paymentResult.id}&status=${paymentResult.status}`);
            } 
            else 
                throw new Error("Estado de pago no manejado");

        } catch (error) {
            console.error("Error al crear la orden:", error);
            router.push(`/orders/checkout/rejected?error=Estado no manejado`);
        }      
    };

    useEffect(() => {
        return () => {
            if (hasPushedRef.current) {
                clearCart();
            }
        };
    }, []);


    return (
        <Payment
            initialization={initialization}
            customization={customization}
            onSubmit={onSubmit}
        />
    )
}