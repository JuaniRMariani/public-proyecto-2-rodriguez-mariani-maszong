import { getSubscription } from '@/features/subscriptions/actions';
import { NextRequest, NextResponse } from 'next/server';
import webpush from 'web-push';

webpush.setVapidDetails(
  'mailto:santymaszong@gmail.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '',
  process.env.NEXT_PUBLIC_VAPID_PRIVATE_KEY || '',
);

export async function POST(request: NextRequest) {
  let subscription = null;
  const { endpoint, pushBody } = await request.json();

  try {
    const subscriptionData = await getSubscription(endpoint)

    subscription = {
      endpoint: subscriptionData?.endpoint || '',  
      expirationTime: subscriptionData?.expirationTime ? subscriptionData.expirationTime : null,
      keys: {
        p256dh: subscriptionData?.keys.p256dh || '',
        auth: subscriptionData?.keys.auth || '',
      },
    };

  } catch (err) {
    return NextResponse.json(
      { error: 'No subscription found or invalid JSON', detail: String(err) },
      { status: 400 }
    );
  }

  if (!subscription?.endpoint) {
    return NextResponse.json(
      { error: 'Invalid subscription format' },
      { status: 400 }
    );
  }

  console.log(subscription, 'subs');
  const pushPayload = JSON.stringify(pushBody);

  console.log("SubsPush",JSON.stringify(subscription, null, 2));

  try {
    const response = await webpush.sendNotification(subscription, pushPayload);
    console.log("response",JSON.stringify(response, null, 2));

    return NextResponse.json({ success: true, response }, { status: 200 });
  } catch (error) {

    return NextResponse.json({ error: 'Failed to send notification', detail: error}, { status: 500 });
  }
}