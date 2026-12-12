import type { ReactNode } from 'react';

const S = ({ children, size = 22 }: { children: ReactNode; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);

export const Ic = {
  home: (p: { size?: number }) => <S {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M10 20v-6h4v6" /></S>,
  spark: (p: { size?: number }) => <S {...p}><path d="M12 3c.5 5 2.5 7 7.5 7.5-5 .5-7 2.5-7.5 7.5-.5-5-2.5-7-7.5-7.5C9.5 10 11.5 8 12 3Z" /><path d="M19 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5Z" /></S>,
  activity: (p: { size?: number }) => <S {...p}><path d="M8 4h8l4 4v12H4V4h4Z" /><path d="M8 12h8M8 16h5" /></S>,
  shield: (p: { size?: number }) => <S {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" /><path d="m9 12 2 2 4-4" /></S>,
  transfer: (p: { size?: number }) => <S {...p}><path d="M3 7h13l-3-3M21 17H8l3 3" /></S>,
  snow: (p: { size?: number }) => <S {...p}><path d="M12 2v20M4 6l16 12M20 6 4 18" /><path d="m9 3 3 2 3-2M9 21l3-2 3 2" /></S>,
  chart: (p: { size?: number }) => <S {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></S>,
  alert: (p: { size?: number }) => <S {...p}><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></S>,
  eye: (p: { size?: number }) => <S {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></S>,
  eyeOff: (p: { size?: number }) => <S {...p}><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.7-1.3" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></S>,
  bell: (p: { size?: number }) => <S {...p}><path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2Z" /><path d="M10 21h4" /></S>,
  send: (p: { size?: number }) => <S {...p}><path d="M5 12h14M13 6l6 6-6 6" /></S>,
  check: (p: { size?: number }) => <S {...p}><path d="m5 12.5 4.5 4.5L19 7" /></S>,
  chevron: (p: { size?: number }) => <S {...p}><path d="m9 6 6 6-6 6" /></S>,
  person: (p: { size?: number }) => <S {...p}><circle cx="12" cy="8.5" r="3.8" /><path d="M4.5 20c.8-3.6 3.8-5.8 7.5-5.8s6.7 2.2 7.5 5.8" /></S>,
  user: (p: { size?: number }) => <S {...p}><circle cx="9" cy="8" r="3.5" /><path d="M3 20c0-3.5 2.7-6 6-6M15 13l2 2 4-4" /></S>,
  face: (p: { size?: number }) => <S {...p}><path d="M7 4H5a1 1 0 0 0-1 1v2M17 4h2a1 1 0 0 1 1 1v2M7 20H5a1 1 0 0 1-1-1v-2M17 20h2a1 1 0 0 0 1-1v-2" /><path d="M9 10v1M15 10v1M12 10v3h-1M9.5 16a4 4 0 0 0 5 0" /></S>,
  lock: (p: { size?: number }) => <S {...p}><rect x="4" y="10" width="16" height="11" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></S>,
  doc: (p: { size?: number }) => <S {...p}><path d="M5 4h14v16H5z" /><path d="M9 8h6M9 12h6M9 16h3" /></S>,
  salary: (p: { size?: number }) => <S {...p}><rect x="3" y="6" width="18" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 9v.01M18 15v.01" /></S>,
  cart: (p: { size?: number }) => <S {...p}><path d="M3 4h2l2.4 11h10.2L20 8H6.2" /><circle cx="9" cy="19.5" r="1.3" /><circle cx="17" cy="19.5" r="1.3" /></S>,
  food: (p: { size?: number }) => <S {...p}><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 4.5-3 7.5h3V21" /></S>,
  shop: (p: { size?: number }) => <S {...p}><path d="M4 9h16l-1 11H5L4 9Z" /><path d="M9 9V7a3 3 0 0 1 6 0v2" /></S>,
  bill: (p: { size?: number }) => <S {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></S>,
  sun: (p: { size?: number }) => <S {...p}><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></S>,
  moon: (p: { size?: number }) => <S {...p}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></S>,
  globe: (p: { size?: number }) => <S {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3Z" /></S>,
  download: (p: { size?: number }) => <S {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></S>,
  gear: (p: { size?: number }) => <S {...p}><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></S>,
};
