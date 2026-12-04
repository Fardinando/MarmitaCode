import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { C, body } from '@/components/ui';

export const dynamic = 'force-dynamic';

const NAV = [
  { href: '/admin', label: 'Visão geral' },
  { href: '/admin/pedidos', label: 'Pedidos' },
  { href: '/admin/projetos', label: 'Projetos' },
  { href: '/admin/clientes', label: 'Clientes' },
  { href: '/admin/contratantes', label: 'Contratantes' },
  { href: '/admin/templates', label: 'Templates' },
  { href: '/admin/financeiro', label: 'Financeiro' },
  { href: '/admin/inadimplencia', label: 'Inadimplência' },
  { href: '/admin/solicitacoes', label: 'Solicitações' },
  { href: '/admin/relatorios', label: 'Relatórios' },
  { href: '/admin/auditoria', label: 'Auditoria' },
  { href: '/admin/descontos', label: 'Descontos' },
  { href: '/admin/dominio', label: 'Domínio' },
  { href: '/admin/vincular', label: 'Vincular órfãos' },
  { href: '/admin/configuracoes', label: 'Configurações' },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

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
        <p
          className="text-[12px] font-semibold uppercase tracking-[0.2px] mb-8"
          style={{ color: C.primary, ...body }}
        >
          Painel admin
        </p>
        <nav className="space-y-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-3 py-2 rounded-[10px] text-[14px] font-semibold transition-colors"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="flex-1 min-w-0">
        <div
          className="lg:hidden flex gap-3 overflow-x-auto p-4"
          style={{
            borderBottom: `1px solid ${C.outlineVariant}`,
            backgroundColor: C.surfaceContainerLowest,
          }}
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-semibold"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <div className="p-6 lg:p-10 max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
