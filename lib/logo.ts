// The Najma star — the same mark as the original launch page — as one source of truth.
// Served by /api/logo and used for the in-app logo, favicon and the installable app icons.

const DEFS = `
<radialGradient id="sg"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".9"/><stop offset=".55" stop-color="#FFD54A" stop-opacity=".25"/><stop offset="1" stop-color="#FFD54A" stop-opacity="0"/></radialGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset=".5" stop-color="#F5B800"/><stop offset="1" stop-color="#D99400"/></linearGradient>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#132E6E"/><stop offset="1" stop-color="#071233"/></linearGradient>`;

const STAR = `
<circle cx="24" cy="24" r="17" fill="url(#sg)"/>
<path d="M24 11C24.6 20 28 23.4 37 24 28 24.6 24.6 28 24 37 23.4 28 20 24.6 11 24 20 23.4 23.4 20 24 11Z" transform="rotate(45 24 24)" fill="url(#gold)" opacity=".6"/>
<path d="M24 2C25 17 31 23 46 24 31 25 25 31 24 46 23 31 17 25 2 24 17 23 23 17 24 2Z" fill="url(#gold)"/>
<circle cx="24" cy="24" r="2.4" fill="#fff" opacity=".95"/>`;

export type LogoVariant = 'mark' | 'icon';

/** mark = transparent star; icon = star on the navy app-icon tile (full bleed, maskable-safe). */
export function logoSvg(variant: LogoVariant = 'mark'): string {
  const body =
    variant === 'icon'
      ? `<rect width="48" height="48" fill="url(#bg)"/><g transform="translate(24 24) scale(.62) translate(-24 -24)">${STAR}</g>`
      : STAR;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48"><defs>${DEFS}</defs>${body}</svg>`;
}

export const logoUrl = (variant: LogoVariant = 'mark', format: 'svg' | 'png' = 'svg', size?: number) =>
  `/api/logo?variant=${variant}&format=${format}${size ? `&size=${size}` : ''}`;
