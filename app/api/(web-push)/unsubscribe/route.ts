import { NextRequest, NextResponse } from 'next/server';
import { deleteSubscription, getSubscription } from '@/features/subscriptions/actions';

export async function POST(req: NextRequest) {
  const { endpoint } = await req.json();
  if (!endpoint) {
    return NextResponse.json({ error: 'Endpoint is required' }, { status: 400 });
  }

   try {
    const existing = await getSubscription(endpoint);
    
    if(existing)
      await deleteSubscription(endpoint);

    return NextResponse.json({ message: 'Subscription deleted.' }, { status: 200 })
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Error when deleting Subscription' }, { status: 500 });
  }
}