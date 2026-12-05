'use client';

import { usePathname } from 'next/navigation';

const HIDDEN_PREFIXES = ['/admin', '/cliente'];

export function useHideSiteChrome() {
  const pathname = usePathname() ?? '';
  return HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
}

export function SiteChromeGate({ children }: { children: React.ReactNode }) {
  const hidden = useHideSiteChrome();
  if (hidden) return null;
  return <>{children}</>;
}

export function MainPad({ children }: { children: React.ReactNode }) {
  const hidden = useHideSiteChrome();
  return <div className={hidden ? '' : 'pt-16'}>{children}</div>;
}
