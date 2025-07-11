const SERVICE_WORKER_FILE_PATH = '/sw.js';

export function notificationUnsupported(): boolean {
  let unsupported = false;
  if (
    !('serviceWorker' in navigator) ||
    !('PushManager' in window) ||
    !('showNotification' in ServiceWorkerRegistration.prototype)
  ) {
    unsupported = true;
  }
  return unsupported;
}

export function checkPermissionStateAndAct(
  onSubscribe: (subs: PushSubscription | null) => void,
): void {
  const state: NotificationPermission = Notification.permission;
  switch (state) {
    case 'denied':
      break;
    case 'granted':
      registerAndSubscribe(onSubscribe);
      break;
    case 'default':
      break;
  }
}

export async function registerAndSubscribe(
  onSubscribe: (subs: PushSubscription | null) => void,
): Promise<void> {
  try {
    await navigator.serviceWorker.register(SERVICE_WORKER_FILE_PATH);
    // Si ya existe una suscripción, la eliminamos
    
    await unsubscribe(onSubscribe);

    await subscribe(onSubscribe);
  } catch (e) {
    console.error('Failed to register service-worker: ', e);
  }
}

async function subscribe(onSubscribe: (subs: PushSubscription | null) => void): Promise<void> {
  
  try {
    const registration = await navigator.serviceWorker.ready;
    
    // Crear nueva suscripción con la VAPID actual
    const newSubscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '',
    });

    console.info('Created subscription Object: ', newSubscription.toJSON());

    await submitSubscription(newSubscription);
    onSubscribe(newSubscription);
  } catch (e) {
    console.error('Failed to subscribe cause of: ', e);
  }
}

export async function unsubscribe(onSubscribe: (subs: PushSubscription | null) => void): Promise<void> {
    try{
        const registration = await navigator.serviceWorker.ready;
        const existingSubscription = await registration.pushManager.getSubscription();
        
        if (existingSubscription) {
            console.log('Unsubscribing existing push subscription...');
            await existingSubscription.unsubscribe();
            onSubscribe(null);
            console.log('Unsubscribed successfully.');
        }
    }
    catch (e) {
        console.error('Failed to unsubscribe cause of: ', e);
    }
}

async function submitSubscription(subscription: PushSubscription): Promise<void> {
  const endpointUrl = '/api/web-push/subscription';
  const res = await fetch(endpointUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ subscription }),
  });
  
    if (!res.ok) {
      console.error(`HTTP error ${res.status}`);
      const text = await res.text();
      console.warn('Respuesta del servidor:', text);
      return;
    }

  const result = await res.json();
  
  console.log(result);
}



export async function sendWebPush(title: string | null, message: string | null,): Promise<void> {
  const endPointUrl = '/api/web-push/send';
  const pushBody = {
    title: title ?? 'Test Push Notification',
    body: message ?? 'This is a test push message',
    image: '/next.png',
    icon: 'nextjs.png',
    url: 'https://google.com',
  };
  
  const res = await fetch(endPointUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(pushBody),
  });

  const result = await res.json();
  console.log(result);
}