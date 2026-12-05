import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Order, SiteProject } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const PAID = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export default async function AdminFinanceiro() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: ordersData }, { data: projectsData }, { data: profilesData }] = await Promise.all([
    admin.from('orders').select('*').order('created_at', { ascending: false }),
    admin.from('site_projects').select('*'),
    admin.from('profiles').select('id, name, email'),
  ]);
  const orders = (ordersData ?? []) as Order[];
  const projects = (projectsData ?? []) as SiteProject[];
  const names = new Map<string, string>();
  for (const p of profilesData ?? []) {
    const r = p as { id: string | null; name?: string | null; email?: string | null };
    if (!r.id) continue;
    names.set(r.id, r.name ?? r.email?.split('@')[0] ?? '—');
  }
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthlyRevenue = orders
    .filter((o) => PAID.includes(o.status) && new Date(o.created_at) >= monthStart)
    .reduce((s, o) => s + Number(o.total_paid), 0);
  const activeSubs = projects.filter((p) => p.monthly_status === 'ativo').length;
  const pixVerifying = orders.filter(
    (o) => o.status === 'aguardando_pagamento' && (o as Order & { last_verification_requested_at?: string | null }).last_verification_requested_at,
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Financeiro e pagamentos
      </h1>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article
          className="rounded-[12px] p-6 flex flex-col gap-1"
          style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
        >
          <span
            className="text-[11px] font-semibold uppercase"
            style={{ color: 'rgba(245,246,248,0.6)', ...body }}
          >
            Receita confirmada ({MONTHS[now.getMonth()]})
          </span>
          <span
            className="text-[34px] leading-[42px] tabular-nums"
            style={{ color: C.brandCaramel, ...mono }}
          >
            R$ {monthlyRevenue.toFixed(2).replace('.', ',')}
          </span>
          <span className="text-[12px]" style={{ color: 'rgba(245,246,248,0.6)', ...body }}>
            Iniciais + renovações R$ 47,90
          </span>
        </article>
        <KpiCard label="Assinaturas ativas" value={String(activeSubs)} sub="Renovação mensal pré-paga" />
        <KpiCard
          label="Pagamentos Pix em verificação"
          value={String(pixVerifying)}
          sub="Aguardando retorno do Mercado Pago"
          accent
        />
      </section>

      <section
        className="rounded-[12px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div
          className="p-5"
          style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
        >
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Transações recentes
          </h2>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead style={{ backgroundColor: C.surfaceContainerLow }}>
              <tr>
                <Th>ID</Th>
                <Th>Cliente</Th>
                <Th>Tipo</Th>
                <Th>Valor</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 20).map((o, i, arr) => {
                const paid = PAID.includes(o.status);
                return (
                  <tr
                    key={o.id}
                    style={
                      i < arr.length - 1
                        ? { borderBottom: `1px solid ${C.outlineVariant}` }
                        : undefined
                    }
                  >
                    <td className="px-5 py-4 text-[12px]" style={mono}>
                      MP-{String(o.id).slice(0, 6).toUpperCase()}
                    </td>
                    <td className="px-5 py-4 text-[13px]" style={{ color: C.onSurface, ...body, fontWeight: 600 }}>
                      {names.get(o.client_id ?? '') ?? '—'}
                    </td>
                    <td className="px-5 py-4 text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
                      Contratação / renovação
                    </td>
                    <td className="px-5 py-4 text-[13px] tabular-nums" style={{ color: C.onSurface, ...mono }}>
                      R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{
                          backgroundColor: paid ? C.successContainer : C.pendingContainer,
                          color: paid ? C.onSuccessContainer : C.onPendingContainer,
                          ...body,
                        }}
                      >
                        {paid ? 'Confirmado' : 'Em verificação'}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center">
                    <span style={{ color: C.onSurfaceVariant, ...body }}>
                      Nenhuma transação ainda.
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function KpiCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <article
      className="rounded-[12px] p-6 flex flex-col gap-1"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <span
        className="text-[11px] font-semibold uppercase"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <span
        className="text-[34px] leading-[42px] tabular-nums"
        style={{ color: accent ? C.primary : C.onSurface, ...mono }}
      >
        {value}
      </span>
      <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
        {sub}
      </span>
    </article>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th
      className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2px]"
      style={{ color: C.onSurfaceVariant, ...body }}
    >
      {children}
    </th>
  );
}
