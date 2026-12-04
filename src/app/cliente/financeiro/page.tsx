import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { Order, SiteProject } from '@/lib/types';
import { STATUS_LABELS, TIER_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

function daysUntil(iso: string | null): number | null {
  if (!iso) return null;
  const due = new Date(iso + 'T00:00:00Z').getTime();
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return Math.round((due - today.getTime()) / 86400000);
}

export default async function Financeiro() {
  const user = await requireUser();
  const supabase = await createClient();
  const [{ data: ordersData }, { data: projectsData }] = await Promise.all([
    supabase
      .from('orders')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('site_projects')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);
  const orders = (ordersData ?? []) as Order[];
  const current = (projectsData?.[0] ?? null) as SiteProject | null;
  const remaining = current ? daysUntil(current.next_due_date) : null;
  const inGoodStanding = Boolean(
    current && current.monthly_status === 'ativo',
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Financeiro e pagamentos
        </h1>
        <Link
          href="/cliente/financeiro/verificar"
          className="px-4 py-2 rounded-[8px] text-[13px] font-semibold"
          style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
        >
          Pagar via Pix / Mercado Pago
        </Link>
      </div>

      {/* Cards financeiros */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article
          className="rounded-[12px] p-6 flex flex-col justify-between gap-3"
          style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
        >
          <span
            className="text-[12px] font-semibold"
            style={{ color: 'rgba(245,246,248,0.6)', ...body }}
          >
            Próxima renovação manual
          </span>
          <span
            className="text-[38px] leading-[46px] tabular-nums"
            style={{ color: C.brandCaramel, ...mono }}
          >
            R$ 47,90
          </span>
          <span
            className="text-[12px]"
            style={{ color: 'rgba(245,246,248,0.6)', ...body }}
          >
            Vencimento em {current?.next_due_date ?? '—'}
            {current && ` · MC-${String(current.id).slice(0, 3).toUpperCase()}`}
          </span>
        </article>

        <article
          className="rounded-[12px] p-6 flex flex-col justify-between gap-3"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <span
            className="text-[12px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Situação atual
          </span>
          <span
            className="self-start px-3 py-1 rounded-full text-[12px] font-semibold"
            style={{
              backgroundColor: inGoodStanding ? C.successContainer : C.pendingContainer,
              color: inGoodStanding ? C.onSuccessContainer : C.onPendingContainer,
              ...body,
            }}
          >
            {inGoodStanding ? 'Em dia' : 'Pendente'}
          </span>
          <span
            className="text-[12px]"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            {remaining !== null
              ? `${Math.max(0, remaining)} dias restantes no ciclo atual`
              : 'Sem projeto ativo'}
          </span>
        </article>

        <article
          className="rounded-[12px] p-6 flex flex-col justify-between gap-3"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <span
            className="text-[12px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Verificação Pix
          </span>
          <span
            className="text-[16px] font-semibold"
            style={{ color: C.onSurface, ...body }}
          >
            Já pagou via Pix?
          </span>
          <Link
            href="/cliente/financeiro/verificar"
            className="text-[13px] font-semibold"
            style={{ color: C.primary, ...body }}
          >
            Solicitar verificação no Mercado Pago →
          </Link>
        </article>
      </section>

      {/* Histórico */}
      <section
        className="rounded-[12px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div
          className="p-6 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
        >
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Histórico de transações
          </h2>
          <span
            className="text-[12px]"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Integração Mercado Pago
          </span>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead style={{ backgroundColor: C.surfaceContainerLow }}>
              <tr>
                <Th>Data</Th>
                <Th>Descrição</Th>
                <Th>Método</Th>
                <Th>Valor</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-6 text-center">
                    <span style={{ color: C.onSurfaceVariant, ...body }}>
                      Nenhuma transação ainda.
                    </span>
                  </td>
                </tr>
              ) : (
                orders.map((o, i) => (
                  <tr
                    key={o.id}
                    style={
                      i < orders.length - 1
                        ? { borderBottom: `1px solid ${C.outlineVariant}` }
                        : undefined
                    }
                  >
                    <Td mono>{new Date(o.created_at).toLocaleDateString('pt-BR')}</Td>
                    <Td>
                      Contratação {TIER_LABELS[o.tier]}
                    </Td>
                    <Td muted>Mercado Pago</Td>
                    <Td mono>
                      R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
                    </Td>
                    <Td>
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{
                          backgroundColor:
                            o.status === 'aguardando_pagamento'
                              ? C.pendingContainer
                              : C.successContainer,
                          color:
                            o.status === 'aguardando_pagamento'
                              ? C.onPendingContainer
                              : C.onSuccessContainer,
                          ...body,
                        }}
                      >
                        {STATUS_LABELS[o.status as never] ?? o.status}
                      </span>
                    </Td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th
      className="px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.2px]"
      style={{ color: C.onSurfaceVariant, ...body }}
    >
      {children}
    </th>
  );
}

function Td({
  children,
  mono: m,
  muted,
}: {
  children: React.ReactNode;
  mono?: boolean;
  muted?: boolean;
}) {
  return (
    <td
      className="px-6 py-4 text-[13px]"
      style={{
        color: muted ? C.onSurfaceVariant : C.onSurface,
        ...(m ? mono : body),
      }}
    >
      {children}
    </td>
  );
}
