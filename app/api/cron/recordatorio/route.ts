import { NextResponse } from 'next/server';
import { q, TZ, TODAY } from '@/lib/db';
import { pushConfigured, sendToUser } from '@/lib/push';

export const dynamic = 'force-dynamic';

/**
 * Recordatorio diario. Vercel lo llama con dos cron (23:00 y 00:00 UTC) porque Chile cambia de horario:
 * en verano (UTC−3) la hora local 20 cae en la corrida de las 23 UTC y en invierno (UTC−4) en la de las 00 UTC.
 * Solo se envía en la corrida cuya hora local es REMINDER_HOUR (20 por defecto).
 * Se avisa a quienes tienen un dispositivo suscrito y todavía no practican hoy (máximo un aviso por día).
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: 'Falta CRON_SECRET en el servidor' }, { status: 500 });
  if (req.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ error: 'no autorizado' }, { status: 401 });
  if (!pushConfigured()) return NextResponse.json({ error: 'Faltan claves VAPID' }, { status: 500 });

  const target = Number(process.env.REMINDER_HOUR ?? 20);
  const hour = Number(new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', hourCycle: 'h23' }).format(new Date()));
  const force = new URL(req.url).searchParams.get('force') === '1';
  if (hour !== target && !force) return NextResponse.json({ ok: true, skipped: `hora local ${hour}, se envía a las ${target}` });

  const users = await q<{ id: number; streak: number }>(
    `SELECT u.id, CASE WHEN u.last_streak_date = ${TODAY(1)} - 1 THEN u.streak_current ELSE 0 END AS streak
       FROM users u
      WHERE EXISTS (SELECT 1 FROM push_subscriptions p WHERE p.user_id = u.id)
        AND u.last_streak_date IS DISTINCT FROM ${TODAY(1)}
        AND u.last_reminder_date IS DISTINCT FROM ${TODAY(1)}`,
    [TZ],
  );

  const results = [];
  for (const u of users) {
    const payload =
      u.streak > 0
        ? { title: `🔥 Tu racha de ${u.streak} ${u.streak === 1 ? 'día' : 'días'} está en riesgo`, body: 'Una lección de 5 minutos y Argi vuelve a cargarse (+1).' }
        : { title: 'Argi te extraña 🥺', body: 'Hoy todavía no practicas. ¿Una lección cortita?' };
    const r = await sendToUser(u.id, { ...payload, url: '/aprender', tag: 'recordatorio' });
    await q(`UPDATE users SET last_reminder_date = ${TODAY(2)} WHERE id = $1`, [u.id, TZ]);
    results.push({ user: u.id, ...r });
  }
  return NextResponse.json({ ok: true, hour, notified: results.length, results });
}
