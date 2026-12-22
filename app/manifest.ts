import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Cesar Salem · Full Stack AI Developer',
    short_name: 'Cesar Salem',
    description: site.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#F9F7F5',
    theme_color: '#280016',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/favicon.png', sizes: '64x64', type: 'image/png' },
    ],
  };
}
