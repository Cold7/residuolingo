import type { Metadata, Viewport } from 'next';
import './globals.css';
import RegisterSW from '@/components/RegisterSW';

export const metadata: Metadata = {
  title: 'Residuolingo · Sistema de Aprendizaje y Entretenimiento',
  description: 'Biología molecular, dinámica molecular y RIP-MD para informáticos, en lecciones cortas con rachas y XP.',
  applicationName: 'Residuolingo',
  appleWebApp: { capable: true, title: 'Residuolingo', statusBarStyle: 'default' },
  icons: { apple: '/icons/apple-touch-icon.png' },
};

export const viewport: Viewport = { themeColor: '#58cc02' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-dvh font-sans antialiased">
        <RegisterSW />
        {children}
      </body>
    </html>
  );
}
