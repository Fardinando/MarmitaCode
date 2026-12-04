import { STATUS_LABELS, type OrderStatus } from '@/lib/types';
import { C, TitleMd, BodyMd, Icon, body, mono } from '@/components/ui';

interface OrderLite {
  id: string;
  status: string;
  total_paid: number;
  created_at: string;
  template_slug: string | null;
  tier: string;
}

interface ProjectLite {
  id: string;
  status: string;
  monthly_status: string;
  created_at: string;
}

const PAID_STATUSES = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];

const card = {
  backgroundColor: C.surfaceContainerLowest,
  border: `1px solid ${C.outlineVariant}`,
};

export function AdminMetrics({
  orders,
  projects,
  clientsCount,
  templatesCount,
}: {
  orders: OrderLite[];
  projects: ProjectLite[];
  clientsCount: number;
  templatesCount: number;
}) {
  const paidOrders = orders.filter((o) => PAID_STATUSES.includes(o.status));
  const totalRevenue = paidOrders.reduce((s, o) => s + Number(o.total_paid), 0);
  const publishedCount = projects.filter((p) => p.status === 'publicado').length;
  const inProduction = orders.filter((o) =>
    ['briefing_recebido', 'em_producao'].includes(o.status),
  ).length;
  const awaitingBriefing = orders.filter((o) => o.status === 'pago').length;

  const statusCount: Record<string, number> = {};
  for (const o of orders) {
    statusCount[o.status] = (statusCount[o.status] ?? 0) + 1;
  }
  const statusEntries = Object.entries(statusCount).sort((a, b) => b[1] - a[1]);

  const now = new Date();
  const monthlyRevenue: { label: string; value: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const next = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    const sum = paidOrders
      .filter((o) => {
        const t = new Date(o.created_at);
        return t >= d && t < next;
      })
      .reduce((s, o) => s + Number(o.total_paid), 0);
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    monthlyRevenue.push({ label: months[d.getMonth()], value: sum });
  }

  const templateCount: Record<string, number> = {};
  for (const o of orders) {
    const k = o.template_slug ?? 'Personalizado';
    templateCount[k] = (templateCount[k] ?? 0) + 1;
  }
  const topTemplates = Object.entries(templateCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const maxMonthlyRev = Math.max(...monthlyRevenue.map((m) => m.value), 100);
  const maxTemplate = Math.max(...topTemplates.map(([, v]) => v), 1);

  return (
    <>
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard
          icon="payments"
          label="Receita total"
          value={`R$ ${totalRevenue.toFixed(2).replace('.', ',')}`}
          sub={`${paidOrders.length} pagos`}
          highlight
        />
        <MetricCard
          icon="assignment"
          label="Pedidos totais"
          value={String(orders.length)}
          sub={`${awaitingBriefing} aguardando briefing`}
        />
        <MetricCard
          icon="rocket_launch"
          label="Sites no ar"
          value={String(publishedCount)}
          sub={`${inProduction} em produção`}
        />
        <MetricCard
          icon="group"
          label="Clientes"
          value={String(clientsCount)}
          sub={`${templatesCount} templates ativos`}
        />
      </section>

      <section className="mb-8 p-7 rounded-[16px]" style={card}>
        <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
          <div>
            <span
              className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-1"
              style={{ color: C.primary, ...body }}
            >
              Receita
            </span>
            <TitleMd className="!text-[18px] md:!text-[20px]" style={{ color: C.onSurface }}>
              Últimos 6 meses
            </TitleMd>
          </div>
          <div className="text-right">
            <BodyMd className="text-[12px]">Total período</BodyMd>
            <div className="text-[18px] font-semibold" style={{ color: C.primary, ...mono }}>
              R${' '}
              {monthlyRevenue
                .reduce((s, m) => s + m.value, 0)
                .toFixed(2)
                .replace('.', ',')}
            </div>
          </div>
        </div>
        <div className="flex items-end gap-2 h-48">
          {monthlyRevenue.map((m, i) => {
            const h = (m.value / maxMonthlyRev) * 100;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end flex-1">
                  <div
                    className="w-full rounded-t-[6px] transition-all min-h-[2px]"
                    style={{
                      height: `${h}%`,
                      background: `linear-gradient(180deg, ${C.brandCaramel} 0%, ${C.primary} 100%)`,
                    }}
                    title={`R$ ${m.value.toFixed(2)}`}
                  />
                </div>
                <div
                  className="text-[11px] font-semibold uppercase"
                  style={{ color: C.onSurfaceVariant, ...body }}
                >
                  {m.label}
                </div>
                <div className="text-[10px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                  {m.value > 0
                    ? m.value >= 1000
                      ? `${(m.value / 1000).toFixed(1)}k`
                      : m.value.toFixed(0)
                    : '-'}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-5 mb-8">
        <section className="p-7 rounded-[16px]" style={card}>
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-1"
            style={{ color: C.primary, ...body }}
          >
            Status
          </span>
          <TitleMd className="mb-5 !text-[18px] md:!text-[20px]" style={{ color: C.onSurface }}>
            Pedidos por status
          </TitleMd>
          {statusEntries.length === 0 ? (
            <BodyMd className="py-8 text-center">Nenhum pedido ainda.</BodyMd>
          ) : (
            <div className="space-y-3">
              {statusEntries.map(([status, count]) => {
                const pct = (count / orders.length) * 100;
                return (
                  <div key={status}>
                    <div className="flex justify-between text-[13px] mb-1.5">
                      <span style={{ color: C.onSurface, ...body, fontWeight: 600 }}>
                        {STATUS_LABELS[status as OrderStatus] ?? status}
                      </span>
                      <span style={{ color: C.onSurface, ...mono, fontWeight: 600 }}>
                        {count}{' '}
                        <span style={{ color: C.onSurfaceVariant }}>({pct.toFixed(0)}%)</span>
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full overflow-hidden"
                      style={{ backgroundColor: C.surfaceContainerLow }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: statusColor(status) }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="p-7 rounded-[16px]" style={card}>
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-1"
            style={{ color: C.primary, ...body }}
          >
            Ranking
          </span>
          <TitleMd className="mb-5 !text-[18px] md:!text-[20px]" style={{ color: C.onSurface }}>
            Templates mais pedidos
          </TitleMd>
          {topTemplates.length === 0 ? (
            <BodyMd className="py-8 text-center">Nenhum pedido ainda.</BodyMd>
          ) : (
            <div className="space-y-3">
              {topTemplates.map(([slug, count], i) => (
                <div key={slug} className="flex items-center gap-3">
                  <span
                    className="text-[16px] font-semibold w-6"
                    style={{ color: C.onSurfaceVariant, ...mono }}
                  >
                    #{i + 1}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <span
                        className="text-[13px] font-semibold truncate"
                        style={{ color: C.onSurface, ...body }}
                      >
                        {slug}
                      </span>
                      <span className="text-[13px] font-semibold" style={{ color: C.primary, ...mono }}>
                        {count}
                      </span>
                    </div>
                    <div
                      className="h-1.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: C.surfaceContainerLow }}
                    >
                      <div
                        className="h-full"
                        style={{
                          width: `${(count / maxTemplate) * 100}%`,
                          background: `linear-gradient(90deg, ${C.primary} 0%, ${C.brandCaramel} 100%)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <ActionCard icon="schedule" label="Aguardando briefing" value={awaitingBriefing} tone="warning" />
        <ActionCard icon="trending_up" label="Em produção" value={inProduction} tone="info" />
        <ActionCard icon="check_circle" label="Publicados" value={publishedCount} tone="success" />
        <ActionCard icon="dashboard" label="Templates ativos" value={templatesCount} tone="neutral" />
      </section>
    </>
  );
}

function MetricCard({
  icon,
  label,
  value,
  sub,
  highlight,
}: {
  icon: string;
  label: string;
  value: string;
  sub?: string;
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
      <Icon
        name={icon}
        style={{ fontSize: 22, color: highlight ? C.primary : C.onSurfaceVariant }}
      />
      <div
        className="text-[22px] md:text-[26px] font-semibold mt-3"
        style={{ color: highlight ? C.primary : C.onSurface, ...mono }}
      >
        {value}
      </div>
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.2px] mt-1"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </div>
      {sub && (
        <div className="text-[12px] mt-2" style={{ color: C.onSurfaceVariant, ...body }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function ActionCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: string;
  label: string;
  value: number;
  tone: 'warning' | 'info' | 'success' | 'neutral';
}) {
  const toneMap = {
    warning: [C.warningContainer, C.onWarningContainer, C.warning],
    info: [C.infoContainer, C.onInfoContainer, C.info],
    success: [C.successContainer, C.onSuccessContainer, C.success],
    neutral: [C.surfaceContainerLowest, C.onSurface, C.onSurfaceVariant],
  } as const;
  const [bg, fg, accent] = toneMap[tone];
  return (
    <div
      className="p-4 rounded-[12px]"
      style={{ backgroundColor: bg, border: `1px solid ${accent}` }}
    >
      <div className="flex items-center gap-2 mb-2" style={{ color: accent }}>
        <Icon name={icon} style={{ fontSize: 18 }} />
        <span
          className="text-[11px] font-semibold uppercase tracking-[0.2px]"
          style={body}
        >
          {label}
        </span>
      </div>
      <div className="text-[26px] font-semibold" style={{ color: fg, ...mono }}>
        {value}
      </div>
    </div>
  );
}

function statusColor(status: string): string {
  switch (status) {
    case 'publicado':
    case 'manutencao':
      return C.success;
    case 'em_producao':
    case 'briefing_recebido':
      return C.info;
    case 'pago':
      return C.primary;
    case 'aguardando_pagamento':
      return C.warning;
    case 'cancelado':
      return C.error;
    default:
      return C.outline;
  }
}
