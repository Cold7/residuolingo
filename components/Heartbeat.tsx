'use client';
import { useEffect } from 'react';

/** Avisa al servidor cada 60 s que la pestaña está visible (registra minutos y sesiones de conexión). */
export default function Heartbeat() {
  useEffect(() => {
    const ping = () => {
      if (document.visibilityState === 'visible') fetch('/api/heartbeat', { method: 'POST', keepalive: true }).catch(() => {});
    };
    ping();
    const t = setInterval(ping, 60_000);
    document.addEventListener('visibilitychange', ping);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', ping);
    };
  }, []);
  return null;
}
