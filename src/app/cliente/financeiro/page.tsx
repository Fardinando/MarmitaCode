import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { Order } from '@/lib/types';
import { STATUS_LABELS, TIER_LABELS } from '@/lib/types';
import Link from 'next/link';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Chip,
  Icon,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function Financeiro() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('orders')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const orders = (data ?? []) as Order[];

  const totalPaid = orders
    .filter((o) =>
      ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'].includes(o.status),
    )
    .reduce((s, o) => s + Number(o.total_paid), 0);

  return (
    <div className="max-w-4xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Financeiro
      </HeadlineLg>
      <BodyLg className="mb-8">Faturas, pagamentos e pendências.</BodyLg>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <div
          className="p-5 rounded-[14px]"
          style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
        >
          <Icon name="payments" style={{ fontSize: 22, color: C.primary }} />
          <div
            className="text-[22px] mt-2"
            style={{ color: C.primary, ...mono, fontWeight: 700 }}
          >
            R$ {totalPaid.toFixed(2).replace('.', ',')}
          </div>
          <div
            className="text-[11px] font-semibold uppercase tracking-[0.2px] mt-1"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Total pago
          </div>
        </div>
        <div
          className="p-5 rounded-[14px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <Icon name="receipt_long" style={{ fontSize: 22, color: C.onSurfaceVariant }} />
          <div
            className="text-[22px] mt-2"
            style={{ color: C.onSurface, ...mono, fontWeight: 600 }}
          >
            {orders.length}
          </div>
          <div
            className="text-[11px] font-semibold uppercase tracking-[0.2px] mt-1"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Pedidos
          </div>
        </div>
      </div>

      <TitleMd className="mb-4" style={{ color: C.onSurface }}>
        Histórico
      </TitleMd>
      {orders.length === 0 ? (
        <BodyMd>Nenhum pedido ainda.</BodyMd>
      ) : (
        <div
          className="rounded-[14px] overflow-hidden"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          {orders.map((o, i) => (
            <div
              key={o.id}
              className="flex items-center justify-between gap-3 p-4 flex-wrap"
              style={
                i < orders.length - 1
                  ? { borderBottom: `1px solid ${C.outlineVariant}` }
                  : undefined
              }
            >
              <div>
                <div style={{ color: C.onSurface, ...body, fontWeight: 600 }}>
                  {TIER_LABELS[o.tier]}
                </div>
                <div
                  className="text-[12px] mt-1"
                  style={{ color: C.onSurfaceVariant, ...mono }}
                >
                  {new Date(o.created_at).toLocaleDateString('pt-BR')}
                </div>
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <span style={{ color: C.onSurface, ...mono, fontWeight: 600 }}>
                  R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
                </span>
                <Chip tone="primary">{STATUS_LABELS[o.status as never] ?? o.status}</Chip>
                {o.status === 'aguardando_pagamento' && (
                  <Link
                    href="/cliente/financeiro/verificar"
                    className="text-[12px] font-semibold underline"
                    style={{ color: C.primary, ...body }}
                  >
                    Verificar
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
