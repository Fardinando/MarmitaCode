import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getProfile } from '@/lib/auth';
import { signOut } from '@/app/login/actions';
import { C, body } from '@/components/ui';
import { PageFade } from '@/components/PanelMotion';

export const dynamic = 'force-dynamic';

const NAV: { href: string; label: string; icon: string; badge?: number }[] = [
  { href: '/cliente', label: 'Visão geral', icon: 'dashboard' },
  { href: '/cliente/projetos', label: 'Meus projetos', icon: 'web' },
  { href: '/cliente/financeiro', label: 'Financeiro', icon: 'payments' },
  { href: '/cliente/solicitacoes', label: 'Solicitações', icon: 'edit_note' },
  { href: '/cliente/assinaturas', label: 'Assinaturas', icon: 'notifications' },
  { href: '/cliente/suporte', label: 'Suporte', icon: 'help' },
  { href: '/cliente/conta', label: 'Minha conta', icon: 'person' },
];

export default async function ClienteLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (!profile) {
    redirect('/login?next=/cliente');
  }

  const displayName = profile.name ?? profile.email ?? 'Cliente';
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row pt-16"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      {/* Sidebar desktop */}
      <aside
        className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between p-4 min-h-screen fixed top-16 left-0 bottom-0 z-30"
        style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
      >
        <div className="flex flex-col gap-6">
          <div className="px-2 py-1.5 flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded flex items-center justify-center"
              style={{ backgroundColor: C.primary, color: C.onPrimary, ...body, fontWeight: 700 }}
            >
              MC
            </div>
            <span
              className="text-[16px] font-semibold"
              style={{ color: C.inverseOnSurface, ...body }}
            >
              Portal do cliente
            </span>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Menu do portal do cliente">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-3 px-3 py-2.5 rounded text-[14px] font-semibold transition-colors"
                style={{ color: 'rgba(245,246,248,0.78)', ...body }}
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                    {item.icon}
                  </span>
                  {item.label}
                </span>
                {item.badge ? (
                  <span
                    className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-semibold"
                    style={{
                      backgroundColor: C.brandCaramel,
                      color: C.onPrimaryContainer,
                      ...body,
                    }}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="pt-4 flex items-center justify-between gap-2 px-2"
          style={{ borderTop: `1px solid ${C.outline}` }}
        >
          <div className="flex flex-col min-w-0">
            <span
              className="text-[14px] font-semibold truncate"
              style={{ color: C.inverseOnSurface, ...body }}
            >
              {displayName}
            </span>
            <span
              className="text-[11px]"
              style={{ color: 'rgba(245,246,248,0.6)', ...body }}
            >
              Cliente
            </span>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              aria-label="Sair"
              className="p-2 rounded"
              style={{ color: 'rgba(245,246,248,0.78)' }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                logout
              </span>
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile chip nav */}
      <div className="lg:hidden overflow-x-auto px-4 py-3" style={{ backgroundColor: C.inverseSurface }}>
        <div className="flex gap-2 min-w-max">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap"
              style={{
                backgroundColor: 'rgba(245,246,248,0.08)',
                color: C.inverseOnSurface,
                ...body,
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64">
        <div
          className="flex items-center justify-end gap-3 px-4 md:px-8 h-14"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            borderBottom: `1px solid ${C.outlineVariant}`,
          }}
        >
          <button
            type="button"
            aria-label="Notificações"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded"
            style={{
              backgroundColor: C.surfaceContainerLow,
              color: C.onSurface,
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
              notifications
            </span>
            <span
              className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: C.brandOrange }}
            />
          </button>
          <div
            className="hidden sm:flex items-center gap-2 pl-3"
            style={{ borderLeft: `1px solid ${C.outlineVariant}` }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold"
              style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
            >
              {initials}
            </div>
            <span
              className="text-[13px] font-semibold"
              style={{ color: C.onSurface, ...body }}
            >
              {displayName}
            </span>
          </div>
        </div>
        <main className="flex-1 p-4 md:p-8 max-w-6xl w-full mx-auto">
          <PageFade>{children}</PageFade>
        </main>
      </div>
    </div>
  );
}
