import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';
import { STATUS_LABELS, type Order, type OrderStatus } from '@/lib/types';
import { C, HeadlineLg, TitleMd, BodyLg, BodyMd, Chip, body, mono } from '@/components/ui';

export const metadata = { title: '' };

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const admin = createAdminClient();

  const PAID_STATUSES = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];

  const [
    { count: templates },
    { count: orders },
    { count: clients },
    { data: recent },
    { data: paidOrders },
  ] = await Promise.all([
    admin.from('templates').select('*', { count: 'exact', head: true }),
    admin.from('orders').select('*', { count: 'exact', head: true }),
    admin.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
    admin.from('orders').select('*').order('created_at', { ascending: false }).limit(8),
    admin.from('orders').select('total_paid').in('status', PAID_STATUSES),
  ]);

  const recentOrders = (recent as Order[]) ?? [];
  const revenue = ((paidOrders as { total_paid: number }[]) ?? []).reduce(
    (sum, o) => sum + Number(o.total_paid),
    0,
  );

  return (
    <div>
      <HeadlineLg style={{ color: C.onSurface }} className="mb-8">
        Visão geral
      </HeadlineLg>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <Stat label="Templates" value={String(templates ?? 0)} />
        <Stat label="Pedidos" value={String(orders ?? 0)} />
        <Stat label="Contratantes" value={String(clients ?? 0)} />
        <Stat
          label="Receita (pagos)"
          value={`R$ ${revenue.toFixed(2).replace('.', ',')}`}
          highlight
        />
      </div>

      <div className="flex items-center justify-between mb-5">
        <span
          className="text-[12px] font-semibold uppercase tracking-[0.2px]"
          style={{ color: C.primary, ...body }}
        >
          Pedidos recentes
        </span>
        <Link
          href="/admin/pedidos"
          className="text-[13px] font-semibold"
          style={{ color: C.onSurfaceVariant, ...body }}
        >
          Ver todos →
        </Link>
      </div>

      {recentOrders.length === 0 ? (
        <div
          className="p-12 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <BodyLg>Nenhum pedido ainda.</BodyLg>
        </div>
      ) : (
        <div className="space-y-2">
          {recentOrders.map((o) => (
            <Link
              key={o.id}
              href="/admin/pedidos"
              className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-[12px] transition-colors"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <TitleMd style={{ color: C.onSurface }}>
                {o.template_slug ?? 'Personalizado'}
              </TitleMd>
              <BodyMd style={{ margin: 0 }}>{o.contact_name}</BodyMd>
              <Chip
                tone={
                  o.status === 'publicado'
                    ? 'success'
                    : o.status === 'em_producao'
                      ? 'pending'
                      : o.status === 'cancelado'
                        ? 'error'
                        : 'default'
                }
              >
                {STATUS_LABELS[o.status as OrderStatus]}
              </Chip>
              <span className="text-[15px] font-semibold" style={{ color: C.primary, ...mono }}>
                R$ {Number(o.total_paid).toFixed(2)}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className="p-5 rounded-[14px]"
      style={{
        backgroundColor: highlight ? C.primaryContainer : C.surfaceContainerLowest,
        border: `1px solid ${highlight ? C.primary : C.outlineVariant}`,
      }}
    >
      <span
        className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-3"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <span
        className="text-[28px] font-semibold"
        style={{ color: highlight ? C.primary : C.onSurface, ...mono }}
      >
        {value}
      </span>
    </div>
  );
}
