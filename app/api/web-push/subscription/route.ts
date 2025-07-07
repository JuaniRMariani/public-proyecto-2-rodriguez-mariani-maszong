import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';

export async function POST(req: NextRequest) {
  const body: { subscription: PushSubscription } = await req.json();
  await writeFile('subscription.json', JSON.stringify(body.subscription));
  
  return NextResponse.json({ message: 'Subscription set.' }, { status: 200 })
}