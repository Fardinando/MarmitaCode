import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';
import { STATUS_LABELS, TIER_LABELS, type Order, type OrderStatus } from '@/lib/types';
import { updateOrderStatus } from '@/app/admin/actions';
import { C, HeadlineLg, BodyMd, Chip, body, mono } from '@/components/ui';

export const metadata = { title: '' };

export const dynamic = 'force-dynamic';

const STATUSES: OrderStatus[] = [
  'aguardando_pagamento',
  'pago',
  'briefing_recebido',
  'em_producao',
  'publicado',
  'manutencao',
  'cancelado',
];

const PAGE_SIZE = 25;

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; status?: string }>;
}) {
  const { page: pageStr, status: statusFilter } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const admin = createAdminClient();
  let query = admin
    .from('orders')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (statusFilter && STATUSES.includes(statusFilter as OrderStatus)) {
    query = query.eq('status', statusFilter);
  }

  const { data, count } = await query.range(from, to);
  const orders = (data as Order[]) ?? [];
  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (overrides: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    if (statusFilter) params.set('status', statusFilter);
    for (const [k, v] of Object.entries(overrides)) {
      if (v === undefined || v === '') params.delete(k);
      else params.set(k, String(v));
    }
    const s = params.toString();
    return s ? `?${s}` : '';
  };

  const cardStyle = {
    backgroundColor: C.surfaceContainerLowest,
    border: `1px solid ${C.outlineVariant}`,
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <HeadlineLg style={{ color: C.onSurface }}>Pedidos</HeadlineLg>
        <span
          className="text-[12px] font-semibold"
          style={{ color: C.onSurfaceVariant, ...mono }}
        >
          {total} · pág. {page}/{totalPages}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        <FilterChip
          href={`/admin/pedidos${qs({ status: undefined, page: undefined })}`}
          active={!statusFilter}
        >
          Todos
        </FilterChip>
        {STATUSES.map((s) => (
          <FilterChip
            key={s}
            href={`/admin/pedidos${qs({ status: s, page: undefined })}`}
            active={statusFilter === s}
          >
            {STATUS_LABELS[s]}
          </FilterChip>
        ))}
      </div>

      {orders.length === 0 ? (
        <BodyMd>Nenhum pedido encontrado.</BodyMd>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <details key={o.id} className="rounded-[14px] p-6" style={cardStyle}>
              <summary className="cursor-pointer flex flex-wrap items-center gap-4 justify-between">
                <span className="text-[14px] font-semibold" style={{ color: C.onSurface, ...body }}>
                  {o.template_slug ?? 'Personalizado'}{' '}
                  <span style={{ color: C.onSurfaceVariant }}>· {TIER_LABELS[o.tier]}</span>
                </span>
                <BodyMd className="text-[13px]">
                  {o.contact_name} — {o.contact_email}
                </BodyMd>
                <span
                  className="text-[15px] font-semibold"
                  style={{ color: C.primary, ...mono }}
                >
                  R$ {Number(o.total_paid).toFixed(2)}
                </span>
              </summary>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-1 text-[14px]">
                  <Info label="ID" value={o.id} mono />
                  <Info label="Status" value={STATUS_LABELS[o.status as OrderStatus]} />
                  <Info label="Telefone" value={o.contact_phone ?? '-'} />
                  <Info label="Empresa" value={o.company_name ?? '-'} />
                  <Info label="Setup" value={`R$ ${Number(o.setup_price).toFixed(2)}`} mono />
                  <Info
                    label="Mensalidade"
                    value={`R$ ${Number(o.monthly_price).toFixed(2)}/mês`}
                    mono
                  />
                  <Info
                    label="Domínio"
                    value={
                      o.domain_years
                        ? `${o.domain_years} ano(s) — R$ ${Number(o.domain_total).toFixed(2)}`
                        : 'Não'
                    }
                  />
                  <Info label="Desconto" value={o.discount_code ?? '-'} />
                  <Info label="IP" value={o.client_ip ?? '-'} mono />
                </div>

                <div>
                  <span
                    className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
                    style={{ color: C.onSurfaceVariant, ...body }}
                  >
                    Briefing
                  </span>
                  <pre
                    className="text-[12px] rounded-[10px] p-4 overflow-auto max-h-52"
                    style={{
                      backgroundColor: C.surfaceContainerLow,
                      border: `1px solid ${C.outlineVariant}`,
                      color: C.onSurfaceVariant,
                      ...mono,
                    }}
                  >
                    {JSON.stringify(o.briefing, null, 2)}
                  </pre>

                  <form action={updateOrderStatus} className="flex gap-2 mt-4">
                    <input type="hidden" name="id" value={o.id} />
                    <select
                      name="status"
                      defaultValue={o.status}
                      className="flex-1 px-3 py-2.5 rounded-[10px] text-[14px] outline-none"
                      style={{
                        backgroundColor: C.surfaceContainerLowest,
                        border: `1px solid ${C.outlineVariant}`,
                        color: C.onSurface,
                      }}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
                    <button
                      className="px-5 py-2.5 rounded-[10px] text-[13px] font-semibold"
                      style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
                    >
                      Atualizar
                    </button>
                  </form>
                </div>
              </div>
            </details>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-10">
          {page > 1 && (
            <PageLink href={`/admin/pedidos${qs({ page: page - 1 })}`}>← Anterior</PageLink>
          )}
          <span
            className="text-[13px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...mono }}
          >
            {page} / {totalPages}
          </span>
          {page < totalPages && (
            <PageLink href={`/admin/pedidos${qs({ page: page + 1 })}`}>Próxima →</PageLink>
          )}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-3.5 py-1.5 rounded-full text-[12px] font-semibold"
      style={{
        backgroundColor: active ? C.primary : C.surfaceContainerLowest,
        color: active ? C.onPrimary : C.onSurfaceVariant,
        border: `1px solid ${active ? C.primary : C.outlineVariant}`,
        ...body,
      }}
    >
      {children}
    </Link>
  );
}

function PageLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
        color: C.onSurface,
        ...body,
      }}
    >
      {children}
    </Link>
  );
}

function Info({ label, value, mono: useMono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div
      className="flex justify-between gap-3 py-2"
      style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
    >
      <span className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
        {label}
      </span>
      <span
        className="text-[13px] text-right break-all"
        style={{ color: C.onSurface, ...(useMono ? mono : body) }}
      >
        {value}
      </span>
    </div>
  );
}
