import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Order, SiteProject } from '@/lib/types';
import { TIER_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const PAID = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];

export default async function AdminRelatorios() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: ordersData }, { data: projectsData }] = await Promise.all([
    admin.from('orders').select('*'),
    admin.from('site_projects').select('*'),
  ]);
  const orders = (ordersData ?? []) as Order[];
  const projects = (projectsData ?? []) as SiteProject[];
  const converted = orders.filter((o) => PAID.includes(o.status)).length;
  const conversion = orders.length ? Math.round((converted / orders.length) * 100) : 0;
  const active = projects.filter((p) => p.monthly_status === 'ativo').length;
  const retention = projects.length ? Math.round((active / projects.length) * 1000) / 10 : 0;
  const tierCount = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.tier] = (acc[o.tier] ?? 0) + 1;
    return acc;
  }, {});
  const topTier = Object.entries(tierCount).sort((a, b) => b[1] - a[1])[0];
  const topTierPct = topTier && orders.length
    ? Math.round((topTier[1] / orders.length) * 100)
    : 0;

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Relatórios
      </h1>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Kpi
          label="Conversão de orçamentos"
          value={`${conversion}%`}
          sub="Pedidos pagos sobre total"
          subColor={C.success}
        />
        <Kpi
          label="Retenção de assinaturas"
          value={`${retention.toString().replace('.', ',')}%`}
          sub="Projetos em dia sobre total"
        />
        <Kpi
          label="Plano mais contratado"
          value={topTier ? TIER_LABELS[topTier[0] as keyof typeof TIER_LABELS] ?? topTier[0] : '—'}
          sub={topTier ? `${topTierPct}% das contratações` : 'Sem contratações ainda'}
          invert
        />
      </section>
    </div>
  );
}

function Kpi({
  label,
  value,
  sub,
  subColor,
  invert,
}: {
  label: string;
  value: string;
  sub: string;
  subColor?: string;
  invert?: boolean;
}) {
  return (
    <article
      className="rounded-[12px] p-6 flex flex-col gap-2"
      style={
        invert
          ? { backgroundColor: C.inverseSurface, color: C.inverseOnSurface }
          : {
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }
      }
    >
      <span
        className="text-[11px] font-semibold uppercase"
        style={{
          color: invert ? 'rgba(245,246,248,0.6)' : C.onSurfaceVariant,
          ...body,
        }}
      >
        {label}
      </span>
      <span
        className={invert ? 'text-[26px] leading-[32px]' : 'text-[34px] leading-[42px] tabular-nums'}
        style={{
          color: invert ? C.brandCaramel : C.onSurface,
          ...(invert ? { fontFamily: '"Alata", sans-serif' } : mono),
        }}
      >
        {value}
      </span>
      <span
        className="text-[12px]"
        style={{
          color: invert ? 'rgba(245,246,248,0.6)' : subColor ?? C.onSurfaceVariant,
          ...body,
        }}
      >
        {sub}
      </span>
    </article>
  );
}
