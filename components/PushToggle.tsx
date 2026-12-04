'use client';
import { useEffect, useState } from 'react';

function b64ToUint8(base64: string) {
  const pad = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

type State = 'cargando' | 'no-soportado' | 'ios-instalar' | 'bloqueado' | 'off' | 'on';

export default function PushToggle({ publicKey }: { publicKey: string | null }) {
  const [st, setSt] = useState<State>('cargando');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as unknown as { standalone?: boolean }).standalone === true;
      if (ios && !standalone) return setSt('ios-instalar');
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return setSt('no-soportado');
      if (Notification.permission === 'denied') return setSt('bloqueado');
      const reg = await navigator.serviceWorker.register('/sw.js');
      const sub = await reg.pushManager.getSubscription();
      setSt(sub ? 'on' : 'off');
    })().catch(() => setSt('no-soportado'));
  }, []);

  async function activar() {
    if (!publicKey) return setMsg('El servidor aún no tiene configuradas las claves de notificación (VAPID).');
    setBusy(true);
    setMsg('');
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') {
        setSt(perm === 'denied' ? 'bloqueado' : 'off');
        return;
      }
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToUint8(publicKey) });
      const res = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription: sub.toJSON() }),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'no se pudo guardar');
      setSt('on');
      setMsg('¡Listo! Te avisaremos a las 20:00 si ese día no has practicado.');
    } catch (e) {
      setMsg(`No se pudo activar: ${e instanceof Error ? e.message : e}`);
    } finally {
      setBusy(false);
    }
  }

  async function desactivar() {
    setBusy(true);
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) {
      await fetch('/api/push/subscribe', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: sub.endpoint }) });
      await sub.unsubscribe();
    }
    setSt('off');
    setMsg('Recordatorios desactivados en este dispositivo.');
    setBusy(false);
  }

  async function probar() {
    setBusy(true);
    const r = await fetch('/api/push/test', { method: 'POST' });
    const d = await r.json().catch(() => ({}));
    setMsg(r.ok ? (d.sent ? 'Notificación de prueba enviada. Debería llegar en unos segundos.' : 'No hay dispositivos activos para enviar.') : d.error || 'Error');
    setBusy(false);
  }

  return (
    <div className="card space-y-3 p-4">
      {st === 'cargando' && <p className="text-gris">Revisando este dispositivo…</p>}
      {st === 'no-soportado' && <p className="text-gris">Este navegador no permite notificaciones push. En el celular usa Chrome (Android) o instala la app desde Safari (iPhone).</p>}
      {st === 'ios-instalar' && (
        <div className="space-y-2 text-sm">
          <p className="font-bold">En iPhone, primero instala la app:</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>Abre esta página en <b>Safari</b>.</li>
            <li>Toca <b>Compartir</b> (el cuadrado con la flecha) → <b>Agregar a inicio</b>.</li>
            <li>Abre Residuolingo desde el ícono nuevo y vuelve a esta sección.</li>
          </ol>
          <p className="text-gris">Requiere iOS 16.4 o posterior.</p>
        </div>
      )}
      {st === 'bloqueado' && <p className="text-sm text-rojo">Las notificaciones están bloqueadas para este sitio. Actívalas en los ajustes del navegador o del teléfono y vuelve a intentar.</p>}
      {st === 'off' && (
        <>
          <p className="text-sm">Recibe un aviso a las <b>20:00</b> (hora de Chile) los días que todavía no hayas practicado.</p>
          <button className="btn btn-azul" disabled={busy} onClick={activar}>🔔 Activar recordatorios</button>
        </>
      )}
      {st === 'on' && (
        <>
          <p className="text-sm font-bold text-verde-osc">🔔 Recordatorios activos en este dispositivo.</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-blanco" disabled={busy} onClick={probar}>Enviar prueba</button>
            <button className="btn btn-blanco" disabled={busy} onClick={desactivar}>Desactivar</button>
          </div>
        </>
      )}
      {msg && <p className="text-sm text-gris">{msg}</p>}
    </div>
  );
}
