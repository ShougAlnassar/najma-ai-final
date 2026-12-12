import { logoUrl } from '@/lib/logo';

/** The Najma star, loaded from the logo API (/api/logo). */
export function Logo({ size = 32, tile = false, className }: { size?: number; tile?: boolean; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logoUrl(tile ? 'icon' : 'mark')}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={className}
      style={tile ? { borderRadius: size * 0.28 } : undefined}
      draggable={false}
    />
  );
}
