import webpush from 'web-push';
import fs from 'fs';

const vapidKeys = webpush.generateVAPIDKeys();

let envContent = '';
if (fs.existsSync('.env')) {
  envContent = fs.readFileSync('.env', 'utf-8');
}

const lines = envContent
  .split('\n')
  .filter(
    (line) =>
      !line.startsWith('NEXT_PUBLIC_VAPID_PUBLIC_KEY=') &&
      !line.startsWith('NEXT_PUBLIC_VAPID_PRIVATE_KEY=')
  );

lines.push(`NEXT_PUBLIC_VAPID_PUBLIC_KEY=${vapidKeys.publicKey}`);
lines.push(`NEXT_PUBLIC_VAPID_PRIVATE_KEY=${vapidKeys.privateKey}`);


fs.writeFileSync('.env', lines.join('\n'));
console.log('#### VAPID keys generated and saved to .env file ### \n');