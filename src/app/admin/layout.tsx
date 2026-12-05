import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { signOut } from '@/app/login/actions';
import { C, body } from '@/components/ui';
import { PageFade } from '@/components/PanelMotion';

export const dynamic = 'force-dynamic';

const NAV: { href: string; label: string; icon: string }[] = [
  { href: '/admin', label: 'Visão geral', icon: 'dashboard' },
  { href: '/admin/clientes', label: 'Clientes', icon: 'group' },
  { href: '/admin/projetos', label: 'Projetos', icon: 'web' },
  { href: '/admin/pedidos', label: 'Pedidos e orçamentos', icon: 'assignment' },
  { href: '/admin/financeiro', label: 'Financeiro', icon: 'payments' },
  { href: '/admin/inadimplencia', label: 'Inadimplência', icon: 'warning' },
  { href: '/admin/solicitacoes', label: 'Solicitações', icon: 'support_agent' },
  { href: '/admin/templates', label: 'Portfólio', icon: 'photo_library' },
  { href: '/admin/configuracoes', label: 'Configurações', icon: 'settings' },
  { href: '/admin/descontos', label: 'Descontos', icon: 'sell' },
  { href: '/admin/dominio', label: 'Domínio', icon: 'language' },
  { href: '/admin/contratantes', label: 'Contratantes', icon: 'badge' },
  { href: '/admin/vincular', label: 'Vincular órfãos', icon: 'link' },
  { href: '/admin/relatorios', label: 'Relatórios', icon: 'bar_chart' },
  { href: '/admin/auditoria', label: 'Histórico de atividades', icon: 'history' },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row pt-16"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      {/* Sidebar desktop */}
      <aside
        className="hidden lg:flex lg:w-64 lg:shrink-0 flex-col justify-between p-4 fixed top-16 left-0 bottom-0 z-30 overflow-y-auto"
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
            <div className="flex flex-col">
              <span
                className="text-[15px] font-semibold leading-tight"
                style={{ color: C.inverseOnSurface, ...body }}
              >
                Painel Admin
              </span>
              <span
                className="text-[11px]"
                style={{ color: 'rgba(245,246,248,0.6)', ...body }}
              >
                MarmitaCode WaaS
              </span>
            </div>
          </div>

          <nav className="flex flex-col gap-0.5" aria-label="Menu do painel admin">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded text-[13px] font-semibold transition-colors"
                style={{ color: 'rgba(245,246,248,0.78)', ...body }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  {item.icon}
                </span>
                {item.label}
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
              className="text-[13px] font-semibold"
              style={{ color: C.inverseOnSurface, ...body }}
            >
              Administrador
            </span>
            <span
              className="text-[11px]"
              style={{ color: 'rgba(245,246,248,0.6)', ...body }}
            >
              Acesso completo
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
      <div
        className="lg:hidden overflow-x-auto px-4 py-3"
        style={{ backgroundColor: C.inverseSurface }}
      >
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
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <PageFade>{children}</PageFade>
        </main>
      </div>
    </div>
  );
}
