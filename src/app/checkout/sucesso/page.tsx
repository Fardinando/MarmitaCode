import { createAdminClient } from '@/lib/supabase/admin';
import { STATUS_LABELS, TIER_LABELS, type Order } from '@/lib/types';
import { C, Display, BodyLg, PrimaryBtn, GhostBtn, Icon, body, mono } from '@/components/ui';

export const metadata = { title: '' };

export const dynamic = 'force-dynamic';

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order: orderId } = await searchParams;

  let order: Order | null = null;
  if (orderId) {
    const admin = createAdminClient();
    const { data } = await admin
      .from('orders')
      .select('id, template_slug, tier, status, setup_price, monthly_price, domain_years, domain_total, total_paid')
      .eq('id', orderId)
      .single();
    order = (data as Order) ?? null;
  }

  return (
    <main
      className="min-h-screen px-6 py-20 flex items-center justify-center"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <div className="max-w-2xl w-full text-center">
        <div
          className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-10"
          style={{ backgroundColor: C.successContainer, color: C.onSuccessContainer }}
        >
          <Icon name="check_circle" style={{ fontSize: 44 }} />
        </div>

        <Display className="mb-4">Pedido confirmado</Display>
        <BodyLg className="mb-10" style={{ color: C.onSurfaceVariant }}>
          Recebemos seu pedido. Em breve entramos em contato com os próximos passos.
        </BodyLg>

        {order && (
          <div
            className="text-left rounded-[16px] p-6 md:p-8 mb-10"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <Row label="Pedido" value={`#${order.id.slice(0, 8)}`} mono />
            <Row label="Template" value={order.template_slug ?? 'Personalizado'} />
            <Row label="Plano" value={TIER_LABELS[order.tier]} />
            <Row label="Status" value={STATUS_LABELS[order.status]} />
            <Row label="Setup" value={`R$ ${Number(order.setup_price).toFixed(2)}`} mono />
            <Row label="Mensalidade" value={`R$ ${Number(order.monthly_price).toFixed(2)}/mês`} mono />
            {order.domain_years && (
              <Row
                label="Domínio"
                value={`${order.domain_years} ano(s) — R$ ${Number(order.domain_total).toFixed(2)}`}
                mono
              />
            )}
            <Row label="Total pago" value={`R$ ${Number(order.total_paid).toFixed(2)}`} mono emph />
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-3 justify-center">
          <PrimaryBtn href="/cliente/conta">Acompanhar na minha conta</PrimaryBtn>
          <GhostBtn href="/cases">Ver mais trabalhos</GhostBtn>
        </div>
      </div>
    </main>
  );
}

function Row({ label, value, mono: useMono, emph }: { label: string; value: string; mono?: boolean; emph?: boolean }) {
  return (
    <div
      className="flex justify-between py-3"
      style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
    >
      <span className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
        {label}
      </span>
      <span
        className="text-[14px] font-semibold"
        style={{
          color: emph ? C.primary : C.onSurface,
          ...(useMono ? mono : body),
        }}
      >
        {value}
      </span>
    </div>
  );
}
