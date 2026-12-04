import 'server-only';
import * as webpush from 'web-push';
import { q } from './db';

let configured = false;
export function pushConfigured() {
  return !!(process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}
function setup() {
  if (configured) return;
  if (!pushConfigured()) throw new Error('Faltan VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY');
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT || 'mailto:admin@example.com',
    process.env.VAPID_PUBLIC_KEY!,
    process.env.VAPID_PRIVATE_KEY!,
  );
  configured = true;
}

export type PushPayload = { title: string; body: string; url?: string; tag?: string };

/** Envía a todos los dispositivos de un usuario. Borra suscripciones vencidas (404/410). */
export async function sendToUser(userId: number, payload: PushPayload) {
  setup();
  const subs = await q<{ id: number; endpoint: string; p256dh: string; auth: string }>(
    'SELECT id, endpoint, p256dh, auth FROM push_subscriptions WHERE user_id = $1',
    [userId],
  );
  let sent = 0, removed = 0, failed = 0;
  for (const s of subs) {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify(payload),
        { TTL: 60 * 60 * 4, urgency: 'normal' },
      );
      await q('UPDATE push_subscriptions SET last_ok_at = now() WHERE id = $1', [s.id]);
      sent++;
    } catch (e: unknown) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) {
        await q('DELETE FROM push_subscriptions WHERE id = $1', [s.id]);
        removed++;
      } else failed++;
    }
  }
  return { devices: subs.length, sent, removed, failed };
}
