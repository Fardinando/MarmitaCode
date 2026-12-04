import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getProfile } from '@/lib/auth';
import { C, body } from '@/components/ui';

export const dynamic = 'force-dynamic';

const NAV: { href: string; label: string; icon: string }[] = [
  { href: '/cliente', label: 'Visão geral', icon: 'dashboard' },
  { href: '/cliente/projetos', label: 'Meus projetos', icon: 'folder' },
  { href: '/cliente/assinaturas', label: 'Assinaturas', icon: 'card_membership' },
  { href: '/cliente/financeiro', label: 'Financeiro', icon: 'payments' },
  { href: '/cliente/solicitacoes', label: 'Solicitações', icon: 'edit_note' },
  { href: '/cliente/suporte', label: 'Suporte', icon: 'support_agent' },
  { href: '/cliente/conta', label: 'Minha conta', icon: 'person' },
];

export default async function ClienteLayout({ children }: { children: React.ReactNode }) {
  const profile = await getProfile();
  if (!profile) {
    redirect('/login?next=/cliente');
  }

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: C.surfaceContainerLow, color: C.onSurface }}
    >
      <aside
        className="w-64 shrink-0 p-6 hidden lg:block"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          borderRight: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div className="mb-8 pt-16">
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-1"
            style={{ color: C.primary, ...body }}
          >
            Portal
          </span>
          <span
            className="block text-[16px] font-semibold"
            style={{ color: C.onSurface, ...body }}
          >
            Cliente
          </span>
        </div>

        <nav className="flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[14px] font-semibold transition-colors"
              style={{ color: C.onSurface, ...body }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="lg:hidden overflow-x-auto pt-16 px-4 pb-2">
          <div className="flex gap-2 min-w-max">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurface,
                  ...body,
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="p-6 lg:p-10 lg:pt-20">{children}</div>
      </main>
    </div>
  );
}
