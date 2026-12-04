import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Residuolingo',
    short_name: 'Residuolingo',
    description: 'Biología molecular, dinámica molecular y RIP-MD para informáticos, en lecciones cortas.',
    lang: 'es',
    start_url: '/aprender',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#58cc02',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
