'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { C, body, Icon } from '@/components/ui';

type NavItem = { href: string; label: string };

export function MobileMenu({ nav, signedIn }: { nav: NavItem[]; signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent | TouchEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        className="inline-flex items-center justify-center w-10 h-10 rounded-[8px]"
        style={{
          backgroundColor: C.surfaceContainerLow,
          color: C.onSurface,
        }}
      >
        <motion.span
          className="material-symbols-outlined"
          style={{ fontSize: 24, display: 'inline-block' }}
          animate={reduce ? undefined : { rotate: open ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {open ? 'close' : 'menu'}
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="menu"
            className="absolute right-0 top-12 w-64 rounded-[12px] p-3 flex flex-col gap-1 origin-top-right"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
              boxShadow: '0 12px 40px rgba(11,12,14,0.14)',
            }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {nav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={reduce ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 + i * 0.03, duration: 0.2 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  role="menuitem"
                  className="block px-3 py-2 rounded-[8px] text-[14px] font-semibold"
                  style={{ color: C.onSurface, ...body }}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <div
              className="mt-2 pt-3 flex flex-col gap-2"
              style={{ borderTop: `1px solid ${C.outlineVariant}` }}
            >
              {signedIn ? (
                <Link
                  href="/cliente/conta"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-[8px] text-[14px] font-semibold text-center inline-flex items-center justify-center gap-2"
                  style={{ color: C.onSurface, border: `1px solid ${C.outlineVariant}` }}
                >
                  <Icon name="person" style={{ fontSize: 16 }} /> Minha conta
                </Link>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 rounded-[8px] text-[14px] font-semibold text-center"
                  style={{ color: C.onSurface, border: `1px solid ${C.outlineVariant}` }}
                >
                  Entrar
                </Link>
              )}
              <Link
                href="/orcamento"
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-[8px] text-[14px] font-semibold text-center"
                style={{ backgroundColor: C.primary, color: C.onPrimary }}
              >
                Solicitar orçamento
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
