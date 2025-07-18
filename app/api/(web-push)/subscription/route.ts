import { NextRequest, NextResponse } from 'next/server';
import { createSubscription, getSubscription } from '@/features/subscriptions/actions';

export async function POST(req: NextRequest) {
  const { userId, subscription } = await req.json();

  if (!subscription?.endpoint || !subscription?.keys?.p256dh || !subscription?.keys?.auth) {
    return NextResponse.json({ error: 'Error subscription data incompleted' }, { status: 400 });
  }

   try {
    const existing = await getSubscription(subscription.endpoint);
    console.log("Existing USERID", userId);
    if (!existing) {
      await createSubscription({
        endpoint: subscription.endpoint,
        expirationTime: subscription.expirationTime ? subscription.expirationTime : null,
        keys: subscription.keys,
        userId: userId
      })
    }

    return NextResponse.json({ message: 'Subscription set.' }, { status: 200 })
  } catch (error) {
    console.error(error);
    console.log("Error to save Subscription", error);
    return NextResponse.json({ error: 'Error to save Subscription' }, { status: 500 });
  }
}