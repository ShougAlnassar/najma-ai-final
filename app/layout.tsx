import type { Metadata, Viewport } from 'next';
import { Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { logoUrl } from '@/lib/logo';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--f-latin', display: 'swap' });
const plexAr = IBM_Plex_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--f-arabic', display: 'swap' });

export const metadata: Metadata = {
  title: 'Najma AI',
  description: 'Najma AI — your agentic banking assistant. It plans, verifies and acts, with your approval.',
  applicationName: 'Najma AI',
  appleWebApp: { capable: true, title: 'Najma AI', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: logoUrl('mark', 'svg'), type: 'image/svg+xml' },
      { url: logoUrl('icon', 'png', 32), sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: logoUrl('icon', 'png', 180), sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0B1F4B' },
    { media: '(prefers-color-scheme: dark)', color: '#070D1F' },
  ],
};

// Apply saved theme + language before first paint to avoid a flash.
const boot = `try{var t=localStorage.getItem('najma-theme'),l=localStorage.getItem('najma-lang');var d=document.documentElement;d.dataset.theme=t==='dark'?'dark':'light';if(l==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" className={`${inter.variable} ${plexAr.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
