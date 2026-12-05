import { createAdminClient } from '@/lib/supabase/admin';
import type { Order, SiteProject } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/types';
import Link from 'next/link';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const PAID = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];

export default async function AdminOverview() {
  const admin = createAdminClient();
  const [
    { data: ordersData },
    { data: projectsData },
    { count: clientsCount },
  ] = await Promise.all([
    admin.from('orders').select('*').order('created_at', { ascending: false }),
    admin.from('site_projects').select('*'),
    admin.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
  ]);

  const orders = (ordersData ?? []) as Order[];
  const projects = (projectsData ?? []) as SiteProject[];
  const paid = orders.filter((o) => PAID.includes(o.status));
  const activeProjects = projects.filter((p) => p.status !== 'cancelado').length;
  const publishedCount = projects.filter((p) => p.status === 'publicado').length;
  const awaitingApproval = projects.filter((p) => p.status === 'aguardando_aprovacao').length;
  const overdue = projects.filter((p) => p.monthly_status === 'atrasado').length;

  const now = new Date();
  const months: { label: string; value: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const next = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    const sum = paid
      .filter((o) => {
        const t = new Date(o.created_at);
        return t >= d && t < next;
      })
      .reduce((s, o) => s + Number(o.total_paid), 0);
    const labels = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    months.push({ label: labels[d.getMonth()], value: sum });
  }
  const maxVal = Math.max(...months.map((m) => m.value), 100);
  const totalRevenue = paid.reduce((s, o) => s + Number(o.total_paid), 0);
  const currentMonthRevenue = months[months.length - 1]?.value ?? 0;

  return (
    <div className="flex flex-col gap-6">
      {/* Topbar local */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Visão geral operacional
        </h1>
        <span
          className="px-3 py-1 rounded-full text-[11px] font-semibold"
          style={{
            backgroundColor: C.successContainer,
            color: C.onSuccessContainer,
            ...body,
          }}
        >
          Mercado Pago conectado
        </span>
      </div>

      {/* KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi
          label="Total de clientes"
          value={String(clientsCount ?? 0)}
          sub="Contas com papel cliente"
        />
        <Kpi
          label="Projetos ativos"
          value={String(activeProjects)}
          sub={`${awaitingApproval} aguardando aprovação`}
        />
        <Kpi
          label="Sites publicados"
          value={String(publishedCount)}
          sub={`${projects.length} projetos no total`}
        />
        <Kpi
          invert
          label="Receita mensal confirmada"
          value={`R$ ${currentMonthRevenue.toFixed(2).replace('.', ',')}`}
          sub={`${overdue} pagamento${overdue === 1 ? '' : 's'} em atraso`}
        />
      </section>

      {/* Gráfico 6 meses */}
      <section
        className="rounded-[12px] p-6 flex flex-col gap-4"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2
              className="text-[20px] leading-[26px]"
              style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
            >
              Evolução da receita confirmada
            </h2>
            <p
              className="text-[12px]"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Contratações iniciais + renovações mensais pré-pagas
            </p>
          </div>
          <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
            Últimos 6 meses
          </span>
        </div>
        <div
          className="grid grid-cols-6 gap-3 items-end h-36 pt-4"
          style={{ borderTop: `1px solid ${C.outlineVariant}` }}
        >
          {months.map((m, i) => {
            const h = Math.max(4, (m.value / maxVal) * 100);
            const current = i === months.length - 1;
            const prev = i === months.length - 2;
            const bar = current ? C.primary : prev ? C.brandCaramel : C.surfaceContainerHigh;
            return (
              <div
                key={i}
                className="flex flex-col items-center gap-1.5 h-full justify-end"
              >
                <div
                  className="w-full max-w-12 rounded-t"
                  style={{ height: `${h}%`, backgroundColor: bar }}
                  title={`R$ ${m.value.toFixed(2)}`}
                />
                <span
                  className="text-[11px]"
                  style={{
                    color: current ? C.onSurface : C.onSurfaceVariant,
                    ...mono,
                  }}
                >
                  {m.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Alertas operacionais */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AlertCard
          icon="rate_review"
          title="Aguardando aprovação"
          value={awaitingApproval}
          tone="pending"
          href="/admin/projetos"
        />
        <AlertCard
          icon="warning"
          title="Em atraso"
          value={overdue}
          tone="warning"
          href="/admin/inadimplencia"
        />
        <AlertCard
          icon="assignment"
          title="Pedidos (total)"
          value={orders.length}
          tone="info"
          href="/admin/pedidos"
        />
      </section>

      {/* Pedidos recentes */}
      <section
        className="rounded-[12px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div
          className="p-5 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
        >
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Pedidos recentes
          </h2>
          <Link
            href="/admin/pedidos"
            className="text-[12px] font-semibold"
            style={{ color: C.primary, ...body }}
          >
            Ver todos →
          </Link>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead style={{ backgroundColor: C.surfaceContainerLow }}>
              <tr>
                <Th>Código</Th>
                <Th>Data</Th>
                <Th>Plano</Th>
                <Th>Valor</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map((o, i) => (
                <tr
                  key={o.id}
                  style={
                    i < Math.min(orders.length, 8) - 1
                      ? { borderBottom: `1px solid ${C.outlineVariant}` }
                      : undefined
                  }
                >
                  <Td mono>PED-{String(o.id).slice(0, 4).toUpperCase()}</Td>
                  <Td mono>{new Date(o.created_at).toLocaleDateString('pt-BR')}</Td>
                  <Td>{o.tier}</Td>
                  <Td mono>R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}</Td>
                  <Td>
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                      style={{
                        backgroundColor: PAID.includes(o.status)
                          ? C.successContainer
                          : C.pendingContainer,
                        color: PAID.includes(o.status)
                          ? C.onSuccessContainer
                          : C.onPendingContainer,
                        ...body,
                      }}
                    >
                      {STATUS_LABELS[o.status as never] ?? o.status}
                    </span>
                  </Td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-6 text-center">
                    <span style={{ color: C.onSurfaceVariant, ...body }}>
                      Nenhum pedido ainda.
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

function Kpi({
  label,
  value,
  sub,
  invert,
}: {
  label: string;
  value: string;
  sub?: string;
  invert?: boolean;
}) {
  return (
    <article
      className="rounded-[10px] p-5 flex flex-col gap-1"
      style={
        invert
          ? {
              backgroundColor: C.inverseSurface,
              color: C.inverseOnSurface,
            }
          : {
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }
      }
    >
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.2px]"
        style={{
          color: invert ? 'rgba(245,246,248,0.6)' : C.onSurfaceVariant,
          ...body,
        }}
      >
        {label}
      </span>
      <span
        className="text-[26px] leading-[32px] tabular-nums"
        style={{
          color: invert ? C.brandCaramel : C.onSurface,
          ...mono,
        }}
      >
        {value}
      </span>
      {sub && (
        <span
          className="text-[12px]"
          style={{
            color: invert ? 'rgba(245,246,248,0.6)' : C.onSurfaceVariant,
            ...body,
          }}
        >
          {sub}
        </span>
      )}
    </article>
  );
}

function AlertCard({
  icon,
  title,
  value,
  tone,
  href,
}: {
  icon: string;
  title: string;
  value: number;
  tone: 'pending' | 'warning' | 'info';
  href: string;
}) {
  const tones = {
    pending: [C.pendingContainer, C.onPendingContainer],
    warning: [C.warningContainer, C.onWarningContainer],
    info: [C.infoContainer, C.onInfoContainer],
  } as const;
  const [bg, fg] = tones[tone];
  return (
    <Link
      href={href}
      className="rounded-[10px] p-5 flex items-center gap-4"
      style={{ backgroundColor: bg, color: fg }}
    >
      <span
        className="w-10 h-10 rounded flex items-center justify-center"
        style={{ backgroundColor: 'rgba(11,12,14,0.08)' }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: 22 }}>
          {icon}
        </span>
      </span>
      <div>
        <div
          className="text-[22px] leading-[26px] tabular-nums"
          style={{ ...mono, fontWeight: 700 }}
        >
          {value}
        </div>
        <div className="text-[12px] font-semibold" style={body}>
          {title}
        </div>
      </div>
    </Link>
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

function Td({ children, mono: m }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <td
      className="px-5 py-3 text-[13px]"
      style={{ color: C.onSurface, ...(m ? mono : body) }}
    >
      {children}
    </td>
  );
}
