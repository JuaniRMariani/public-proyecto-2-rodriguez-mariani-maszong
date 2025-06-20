"use client"

import { paymentAction } from '@/features/checkout/mercadopago';
import { Payment, initMercadoPago  } from '@mercadopago/sdk-react';
import { useEffect } from 'react';
import { useRouter } from "next/navigation";

export default function PaymentBrick({ preferenceId }: { preferenceId: string }) {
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
        const status = await paymentAction(param);

        if (status === "approved") {
        router.push("/orders/checkout/success");
        } else if (status === "pending") {
        router.push("/orders/checkout/pending");
        } else {
        router.push("/orders/checkout/failure");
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