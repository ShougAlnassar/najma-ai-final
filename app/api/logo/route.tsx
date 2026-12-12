import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import { logoSvg, type LogoVariant } from '@/lib/logo';

// Logo API
//   GET /api/logo                         -> SVG star mark
//   GET /api/logo?variant=icon            -> SVG app icon (star on navy tile)
//   GET /api/logo?format=png&size=512     -> PNG at any size from 16 to 1024
const CACHE = 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const variant: LogoVariant = sp.get('variant') === 'icon' ? 'icon' : 'mark';
  const format = sp.get('format') === 'png' ? 'png' : 'svg';
  const size = Math.min(1024, Math.max(16, Number.parseInt(sp.get('size') ?? '512', 10) || 512));
  const svg = logoSvg(variant);

  if (format === 'svg') {
    return new Response(svg, {
      headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': CACHE },
    });
  }

  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  return new ImageResponse(
    (
      <div style={{ width: size, height: size, display: 'flex' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={size} height={size} alt="Najma AI" />
      </div>
    ),
    { width: size, height: size, headers: { 'Cache-Control': CACHE } },
  );
}
