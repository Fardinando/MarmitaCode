import { createAdminClient } from '@/lib/supabase/admin';
import type { Discount } from '@/lib/types';
import { saveDiscount, deleteDiscount, toggleDiscount } from '@/app/admin/actions';
import { DiscountForm } from './DiscountForm';
import { C, HeadlineLg, TitleMd, BodyMd, Chip, Icon, body, mono } from '@/components/ui';

export const metadata = { title: '' };
export const dynamic = 'force-dynamic';

interface DiscountWithUsage extends Discount {
  usage_count: number;
}

export default async function AdminDiscountsPage() {
  const admin = createAdminClient();
  const { data: discounts } = await admin
    .from('discounts')
    .select('*')
    .order('created_at', { ascending: false });

  const list = ((discounts as Discount[]) ?? []).slice();
  const codes = list.map((d) => d.code);
  const usageMap: Record<string, number> = {};
  if (codes.length > 0) {
    const { data: orders } = await admin
      .from('orders')
      .select('discount_code')
      .in('discount_code', codes);
    for (const o of orders ?? []) {
      if (!o.discount_code) continue;
      usageMap[o.discount_code] = (usageMap[o.discount_code] ?? 0) + 1;
    }
  }

  const withUsage: DiscountWithUsage[] = list.map((d) => ({
    ...d,
    usage_count: usageMap[d.code] ?? 0,
  }));

  const activeCount = withUsage.filter((d) => d.active).length;
  const totalUsage = withUsage.reduce((s, d) => s + d.usage_count, 0);

  const now = Date.now();
  const isExpired = (d: Discount) => d.expires_at && new Date(d.expires_at).getTime() < now;

  return (
    <div>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <HeadlineLg style={{ color: C.onSurface }}>Cupons de desconto</HeadlineLg>
          <BodyMd className="mt-2">
            Crie códigos de <b style={{ color: C.onSurface }}>% de desconto</b> ou{' '}
            <b style={{ color: C.onSurface }}>R$ fixo</b> no setup do pedido.
          </BodyMd>
        </div>
        <div className="flex gap-3">
          <MiniStat label="Total" value={withUsage.length} />
          <MiniStat label="Ativos" value={activeCount} highlight />
          <MiniStat label="Usos" value={totalUsage} />
        </div>
      </div>

      <DiscountForm action={saveDiscount} />

      <div className="mt-10">
        <span
          className="text-[12px] font-semibold uppercase tracking-[0.2px]"
          style={{ color: C.primary, ...body }}
        >
          Cupons existentes
        </span>

        {withUsage.length === 0 ? (
          <div
            className="mt-4 p-12 rounded-[16px] text-center"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <BodyMd>Nenhum cupom criado ainda. Use o formulário acima pra criar o primeiro.</BodyMd>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {withUsage.map((d) => {
              const expired = isExpired(d);
              const tipoLabel = d.percent > 0 ? `${d.percent}% OFF` : `R$ ${d.amount},00 OFF`;
              const inactive = !d.active || expired;
              return (
                <div
                  key={d.id}
                  className="rounded-[14px] p-5 flex flex-wrap items-center justify-between gap-4"
                  style={{
                    backgroundColor: C.surfaceContainerLowest,
                    border: `1px solid ${C.outlineVariant}`,
                    opacity: inactive ? 0.6 : 1,
                  }}
                >
                  <div className="flex-1 min-w-[260px]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span
                        className="text-[18px] font-semibold uppercase tracking-[0.5px]"
                        style={{ color: C.onSurface, ...mono }}
                      >
                        {d.code}
                      </span>
                      <Chip tone={d.percent > 0 ? 'success' : 'info'}>{tipoLabel}</Chip>
                      {!d.active && <Chip tone="default">Inativo</Chip>}
                      {expired && <Chip tone="error">Expirado</Chip>}
                    </div>
                    <BodyMd className="mt-2 flex items-center gap-2 flex-wrap text-[13px]">
                      <span>Usado {d.usage_count}×</span>
                      {d.expires_at && (
                        <>
                          <span>·</span>
                          <span>Expira {new Date(d.expires_at).toLocaleDateString('pt-BR')}</span>
                        </>
                      )}
                      <span>·</span>
                      <span>Criado {new Date(d.created_at).toLocaleDateString('pt-BR')}</span>
                    </BodyMd>
                  </div>

                  <div className="flex gap-2">
                    <form action={toggleDiscount}>
                      <input type="hidden" name="id" value={d.id} />
                      <input type="hidden" name="active" value={d.active ? 'false' : 'true'} />
                      <button
                        className="px-4 py-2 rounded-[10px] text-[13px] font-semibold"
                        style={
                          d.active
                            ? {
                                backgroundColor: C.surfaceContainerLow,
                                border: `1px solid ${C.outlineVariant}`,
                                color: C.onSurface,
                                ...body,
                              }
                            : {
                                backgroundColor: C.successContainer,
                                color: C.onSuccessContainer,
                                border: `1px solid ${C.success}`,
                                ...body,
                              }
                        }
                      >
                        {d.active ? 'Desativar' : 'Ativar'}
                      </button>
                    </form>
                    <form action={deleteDiscount}>
                      <input type="hidden" name="id" value={d.id} />
                      <button
                        className="px-4 py-2 rounded-[10px] text-[13px] font-semibold"
                        style={{
                          backgroundColor: C.errorContainer,
                          color: C.onErrorContainer,
                          border: `1px solid ${C.error}`,
                          ...body,
                        }}
                      >
                        Excluir
                      </button>
                    </form>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div
        className="mt-12 p-5 rounded-[14px] text-[13px] leading-[22px]"
        style={{
          backgroundColor: C.infoContainer,
          border: `1px solid ${C.info}`,
          color: C.onInfoContainer,
          ...body,
        }}
      >
        <div className="flex items-start gap-2 mb-2">
          <Icon name="info" style={{ fontSize: 16, color: C.info }} />
          <span
            className="text-[12px] font-semibold uppercase tracking-[0.2px]"
            style={{ color: C.info, ...body }}
          >
            Como funciona
          </span>
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>Cupom de <b>%</b> aplica a porcentagem sobre o valor do setup.</li>
          <li>Cupom de <b>R$</b> desconta o valor fixo em reais do setup.</li>
          <li>Cupons só funcionam enquanto estiverem <b>ativos</b> e dentro da data de expiração.</li>
          <li>Deletar é definitivo — pedidos que já usaram o código continuam válidos.</li>
          <li>Códigos aceitam só letras, números, hífen e underscore (ex.: BLACKFRIDAY25).</li>
        </ul>
      </div>
    </div>
  );
}

function MiniStat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div
      className="px-4 py-3 rounded-[12px]"
      style={{
        backgroundColor: highlight ? C.primaryContainer : C.surfaceContainerLowest,
        border: `1px solid ${highlight ? C.primary : C.outlineVariant}`,
      }}
    >
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.2px] mb-1"
        style={{ color: highlight ? C.primary : C.onSurfaceVariant, ...body }}
      >
        {label}
      </div>
      <div
        className="text-[22px] font-semibold"
        style={{ color: highlight ? C.primary : C.onSurface, ...mono }}
      >
        {value}
      </div>
    </div>
  );
}
