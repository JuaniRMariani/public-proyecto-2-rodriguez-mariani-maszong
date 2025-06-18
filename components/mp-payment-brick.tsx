"use client"

import { paymentAction } from '@/lib/mercadopago/payment';
import { Payment, initMercadoPago  } from '@mercadopago/sdk-react';
import { useEffect } from 'react';

export default function PaymentBrick({ preferenceId }: { preferenceId: string }) {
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
    // paymentAction
    // const onSubmit = async ({ selectedPaymentMethod, formData }: any) => {
    //     // callback llamado al hacer clic en el botón enviar datos
    //     return new Promise<void>((resolve, reject) => {
    //         fetch("/process_payment", {
    //             method: "POST",
    //             headers: {
    //             "Content-Type": "application/json",
    //             },
    //             body: JSON.stringify(formData),
    //         })
    //         .then((response) => response.json())
    //         .then((response) => {
    //         // recibir el resultado del pago
    //         resolve();
    //         })
    //         .catch((error) => {
    //         // manejar la respuesta de error al intentar crear el pago
    //         reject();
    //         });
    //     });
    // };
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
            onSubmit={paymentAction}
            onReady={onReady}
            onError={onError}
        />
    )
}