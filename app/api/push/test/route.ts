import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { pushConfigured, sendToUser } from '@/lib/push';

export async function POST() {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: 'no autenticado' }, { status: 401 });
  if (!pushConfigured()) return NextResponse.json({ error: 'El servidor no tiene configuradas las claves VAPID.' }, { status: 500 });
  const r = await sendToUser(s.id, {
    title: 'Residuolingo',
    body: '¡Funciona! Argi te avisará a las 20:00 si no has practicado. ⚡',
    tag: 'prueba',
  });
  return NextResponse.json({ ok: true, ...r });
}
