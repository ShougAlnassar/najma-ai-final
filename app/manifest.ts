import type { MetadataRoute } from 'next';
import { logoUrl } from '@/lib/logo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Najma AI',
    short_name: 'Najma AI',
    description: 'Najma AI — your agentic banking assistant. It plans, verifies and acts, with your approval.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#071233',
    theme_color: '#0B1F4B',
    categories: ['finance', 'productivity'],
    icons: [
      { src: logoUrl('icon', 'png', 192), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: logoUrl('icon', 'png', 512), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: logoUrl('icon', 'png', 512), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
