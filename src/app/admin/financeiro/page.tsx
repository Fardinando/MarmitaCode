import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Order } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/types';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  Chip,
  Icon,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

const PAID = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];

export default async function AdminFinanceiro() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });
  const orders = (data ?? []) as Order[];

  const total = orders
    .filter((o) => PAID.includes(o.status))
    .reduce((s, o) => s + Number(o.total_paid), 0);
  const pending = orders.filter((o) => o.status === 'aguardando_pagamento').length;

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Financeiro
      </HeadlineLg>
      <BodyLg className="mb-8">Receita total e pagamentos.</BodyLg>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        <Stat label="Receita total" value={`R$ ${total.toFixed(2).replace('.', ',')}`} highlight />
        <Stat label="Pedidos" value={String(orders.length)} />
        <Stat label="Pendentes" value={String(pending)} />
      </div>

      <TitleMd className="mb-4" style={{ color: C.onSurface }}>
        Últimos pagamentos
      </TitleMd>
      <div
        className="rounded-[14px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        {orders.slice(0, 20).map((o, i) => (
          <div
            key={o.id}
            className="p-4 flex items-center justify-between gap-3 flex-wrap"
            style={
              i < Math.min(orders.length, 20) - 1
                ? { borderBottom: `1px solid ${C.outlineVariant}` }
                : undefined
            }
          >
            <div style={{ color: C.onSurface, ...mono }}>
              R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="text-[12px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                {new Date(o.created_at).toLocaleDateString('pt-BR')}
              </div>
              <Chip tone="primary">{STATUS_LABELS[o.status as never] ?? o.status}</Chip>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div
      className="p-5 rounded-[14px]"
      style={{
        backgroundColor: highlight ? C.primaryContainer : C.surfaceContainerLowest,
        border: `1px solid ${highlight ? C.primary : C.outlineVariant}`,
      }}
    >
      <Icon
        name={highlight ? 'payments' : 'receipt_long'}
        style={{ fontSize: 22, color: highlight ? C.primary : C.onSurfaceVariant }}
      />
      <div
        className="text-[22px] mt-2"
        style={{ color: highlight ? C.primary : C.onSurface, ...mono, fontWeight: 700 }}
      >
        {value}
      </div>
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.2px] mt-1"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </div>
    </div>
  );
}
