import { NextRequest, NextResponse } from 'next/server';
import webpush from 'web-push';
import { readFile } from 'fs/promises';

webpush.setVapidDetails(
  'mailto:santymaszong@gmail.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || '',
  process.env.NEXT_PUBLIC_VAPID_PRIVATE_KEY || '',
);

export async function POST(request: NextRequest) {
  let subscription;

  try {
    const data = await readFile('subscription.json', 'utf-8');
    const parsed = JSON.parse(data);

    subscription = {
      endpoint: parsed.endpoint,
      keys: {
        p256dh: parsed.keys.p256dh,
        auth: parsed.keys.auth,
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
  const body = await request.json();
  const pushPayload = JSON.stringify(body);

  console.log("SubsPush",JSON.stringify(subscription, null, 2));

  try {
    const response = await webpush.sendNotification(subscription, pushPayload);
    console.log("response",JSON.stringify(response, null, 2));

    return NextResponse.json({ success: true, response }, { status: 200 });
  } catch (error) {

    return NextResponse.json({ error: 'Failed to send notification', detail: error}, { status: 500 });
  }
}

