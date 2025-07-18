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
  userId: string | undefined,
  onSubscribe: (subs: PushSubscription | null) => void,
): void {
  const state: NotificationPermission = Notification.permission;
  switch (state) {
    case 'denied':
      break;
    case 'granted':
      registerAndSubscribe(userId, onSubscribe);
      break;
    case 'default':
      break;
  }
}

export async function registerAndSubscribe(
  userId: string | undefined,
  onSubscribe: (subs: PushSubscription | null) => void,
): Promise<void> {
  try {
    await navigator.serviceWorker.register(SERVICE_WORKER_FILE_PATH);    
    const registration = await navigator.serviceWorker.ready;
    const existingSubscription = await registration.pushManager.getSubscription();
        
    if (!existingSubscription) 
      await subscribe(userId, onSubscribe);
    else 
      onSubscribe(existingSubscription);

  } catch (e) {
    console.error('Failed to register service-worker: ', e);
  }
}

async function subscribe(
  userId: string | undefined,
  onSubscribe: (subs: PushSubscription | null) => void
): Promise<void> {
  
  try {
    const registration = await navigator.serviceWorker.ready;
    
  const convertedKey = urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '')
    
    // Crear nueva suscripción con la VAPID actual
    const newSubscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: convertedKey,
    });

    console.info('Created subscription Object: ', newSubscription.toJSON());

    await submitSubscription(userId, newSubscription);
    onSubscribe(newSubscription);
  } catch (e) {
    console.error('Failed to subscribe cause of: ', e);
  }
}

export async function unsubscribe(
  onSubscribe: (subs: PushSubscription | null) => void
): Promise<void> {
    try{
        const registration = await navigator.serviceWorker.ready;
        const existingSubscription = await registration.pushManager.getSubscription();
        
        if (existingSubscription) {
            console.log('Unsubscribing existing push subscription...');
            await existingSubscription.unsubscribe();
            
            await fetch('/api/unsubscribe', {
              method: 'POST',
              body: JSON.stringify({ endpoint: existingSubscription.endpoint }),
              headers: { 'Content-Type': 'application/json' },
            });

            onSubscribe(null);
            console.log('Unsubscribed successfully.');
        }
    }
    catch (e) {
        console.error('Failed to unsubscribe cause of: ', e);
    }
}

async function submitSubscription(
  userId: string | undefined,
  subscription: PushSubscription
): Promise<void> {
  const endpointUrl = '/api/subscription';

  const res = await fetch(endpointUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userId, subscription }),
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
  const endPointUrl = '/api/send';

  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.getSubscription();
        

  const pushBody = {
    title: title ?? 'Test Push Notification',
    body: message ?? 'This is a test push message',
    image: '/next.png',
    icon: 'nextjs.png',
    url: 'https://google.com',
  };
  
  if(subscription) {
    const res = await fetch(endPointUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ endpoint: subscription.endpoint, pushBody}),
    });

    const result = await res.json();
    console.log(result);
  }
}

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = atob(base64)
  return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)))
}