import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { Order, SiteProject } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

function daysUntil(iso: string | null): number | null {
  if (!iso) return null;
  const due = new Date(iso + 'T00:00:00Z').getTime();
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return Math.round((due - today.getTime()) / 86400000);
}

const STAGE_PCT: Record<string, number> = {
  aguardando_pagamento: 10,
  pago: 25,
  briefing_recebido: 45,
  em_producao: 65,
  aguardando_aprovacao: 85,
  publicado: 100,
  manutencao: 100,
};

export default async function ClienteOverview() {
  const user = await requireUser();
  const supabase = await createClient();

  const [{ data: ordersData }, { data: projectsData }] = await Promise.all([
    supabase
      .from('orders')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('site_projects')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false }),
  ]);

  const orders = (ordersData ?? []) as Order[];
  const projects = (projectsData ?? []) as SiteProject[];
  const current = projects[0] ?? null;
  const activeCount = projects.filter((p) => p.status !== 'cancelado').length;
  const remainingDays = current ? daysUntil(current.next_due_date) : null;
  const pct = current ? STAGE_PCT[current.status] ?? 10 : 0;
  const greeting = (user.email ?? 'cliente').split('@')[0];

  return (
    <div className="flex flex-col gap-8">
      {/* Boas-vindas + ações rápidas */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2
            className="text-[30px] leading-[36px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Olá, {greeting}
          </h2>
          <p className="text-[14px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Acompanhe seu site, renovações pré-pagas e solicitações em um só lugar.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/cliente/financeiro/verificar"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
              qr_code_2
            </span>
            Gerar pagamento
          </Link>
          <Link
            href="/planos"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              color: C.onSurface,
              border: `1px solid ${C.outlineVariant}`,
              ...body,
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
              add
            </span>
            Solicitar novo site
          </Link>
        </div>
      </section>

      {/* Métricas principais */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Kpi
          label="Projetos ativos"
          icon="web"
          iconBg={C.surfaceVariant}
          iconFg={C.primary}
          value={String(activeCount)}
          sub={
            current ? `MC-${String(current.id).slice(0, 3).toUpperCase()}` : 'Nenhum ainda'
          }
        />
        <KpiChip
          label="Status do projeto"
          icon="rate_review"
          iconBg={C.pendingContainer}
          iconFg={C.onPendingContainer}
          chipLabel={
            current ? STATUS_LABELS[current.status as never] ?? current.status : '—'
          }
          chipBg={C.pendingContainer}
          chipFg={C.onPendingContainer}
          sub={
            current?.status === 'aguardando_aprovacao'
              ? 'Prévia pronta para revisão'
              : 'Acompanhe as etapas'
          }
        />
        <Kpi
          label="Próximo vencimento"
          icon="calendar_today"
          iconBg={C.surfaceContainerLow}
          iconFg={C.onSurface}
          value={current?.next_due_date ?? '—'}
          sub="Renovação mensal: R$ 47,90"
          valueSize="md"
        />
        <Kpi
          label="Dias restantes de serviço"
          icon="verified"
          iconBg={C.successContainer}
          iconFg={C.onSuccessContainer}
          value={remainingDays !== null ? `${Math.max(0, remainingDays)} dias` : '—'}
          sub="Pagamento em dia"
          subColor={C.success}
          valueColor={C.success}
        />
      </section>

      {/* Projeto em andamento + Ações rápidas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article
          className="lg:col-span-7 rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
                MC-{current ? String(current.id).slice(0, 3).toUpperCase() : '—'}
              </span>
              <h3
                className="text-[24px] leading-[30px]"
                style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
              >
                {current ? 'Website do seu projeto' : 'Você ainda não tem projeto'}
              </h3>
              <p
                className="text-[12px]"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                {current
                  ? `Criado em ${new Date(current.created_at).toLocaleDateString('pt-BR')}`
                  : 'Comece pelos planos e crie o seu'}
              </p>
            </div>
            {current && current.status !== 'publicado' && (
              <Link
                href={`/cliente/projetos/${current.id}/aprovacao`}
                className="px-4 py-2 rounded-[8px] text-[13px] font-semibold"
                style={{
                  backgroundColor: C.brandCream,
                  color: C.primary,
                  ...body,
                }}
              >
                Revisar e aprovar site
              </Link>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <div
              className="flex justify-between text-[11px] font-semibold"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              <span>
                Etapa atual:{' '}
                {current
                  ? STATUS_LABELS[current.status as never] ?? current.status
                  : '—'}
              </span>
              <span style={{ ...mono }}>{pct}%</span>
            </div>
            <div
              className="w-full h-2.5 rounded-full overflow-hidden"
              style={{ backgroundColor: C.surfaceContainer }}
            >
              <div
                className="h-full rounded-full"
                style={{ width: `${pct}%`, backgroundColor: C.primary }}
              />
            </div>
          </div>
          <div
            className="pt-3 flex flex-wrap gap-3"
            style={{ borderTop: `1px solid ${C.outlineVariant}` }}
          >
            <Link
              href="/cliente/projetos"
              className="text-[13px] font-semibold"
              style={{ color: C.primary, ...body }}
            >
              Ver meus projetos
            </Link>
            {current && (
              <Link
                href={`/cliente/projetos/${current.id}`}
                className="text-[13px] font-semibold"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Acompanhar linha do tempo
              </Link>
            )}
          </div>
        </article>

        <article
          className="lg:col-span-5 rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <h3
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Ações rápidas
          </h3>
          <div className="grid grid-cols-1 gap-2">
            <QuickAction icon="folder_open" label="Ver meus projetos" href="/cliente/projetos" />
            <QuickAction
              icon="edit_note"
              label="Abrir solicitação"
              href="/cliente/solicitacoes"
            />
            <QuickAction icon="support_agent" label="Acessar suporte" href="/cliente/suporte" />
          </div>
        </article>
      </section>

      {/* Notificações + Solicitações recentes */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article
          className="rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <div className="flex items-center justify-between">
            <h3
              className="text-[20px] leading-[26px]"
              style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
            >
              Notificações recentes
            </h3>
          </div>
          {orders.length === 0 ? (
            <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
              Nada por aqui ainda.
            </p>
          ) : (
            <ul>
              {orders.slice(0, 3).map((o, i) => (
                <li
                  key={o.id}
                  className="py-3 flex flex-col gap-1"
                  style={
                    i < Math.min(orders.length, 3) - 1
                      ? { borderBottom: `1px solid ${C.outlineVariant}` }
                      : undefined
                  }
                >
                  <span
                    className="text-[14px] font-semibold"
                    style={{ color: C.onSurface, ...body }}
                  >
                    Pedido{' '}
                    {STATUS_LABELS[o.status as never] ?? o.status} — R${' '}
                    {Number(o.total_paid).toFixed(2).replace('.', ',')}
                  </span>
                  <span
                    className="text-[12px]"
                    style={{ color: C.onSurfaceVariant, ...body }}
                  >
                    {new Date(o.created_at).toLocaleDateString('pt-BR')}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article
          className="rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <div className="flex items-center justify-between">
            <h3
              className="text-[20px] leading-[26px]"
              style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
            >
              Solicitações recentes
            </h3>
            <Link
              href="/cliente/solicitacoes"
              className="text-[13px] font-semibold"
              style={{ color: C.primary, ...body }}
            >
              Ver todas
            </Link>
          </div>
          <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Peça ajustes no seu site em{' '}
            <Link
              href="/cliente/solicitacoes"
              className="underline"
              style={{ color: C.primary, fontWeight: 600 }}
            >
              /cliente/solicitacoes
            </Link>
            .
          </p>
        </article>
      </section>
    </div>
  );
}

function Kpi({
  label,
  icon,
  iconBg,
  iconFg,
  value,
  sub,
  valueColor,
  subColor,
  valueSize,
}: {
  label: string;
  icon: string;
  iconBg: string;
  iconFg: string;
  value: string;
  sub?: string;
  valueColor?: string;
  subColor?: string;
  valueSize?: 'md' | 'lg';
}) {
  return (
    <article
      className="rounded-[12px] p-5 flex flex-col gap-2"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
        boxShadow: '0 1px 2px rgba(11,12,14,0.04)',
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-[12px] font-semibold uppercase tracking-[0.2px]"
          style={{ color: C.onSurfaceVariant, ...body }}
        >
          {label}
        </span>
        <span
          className="w-8 h-8 rounded flex items-center justify-center"
          style={{ backgroundColor: iconBg, color: iconFg }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
            {icon}
          </span>
        </span>
      </div>
      <span
        className={
          valueSize === 'md'
            ? 'text-[24px] leading-[30px] tabular-nums'
            : 'text-[30px] leading-[36px] tabular-nums'
        }
        style={{ color: valueColor ?? C.onSurface, ...mono }}
      >
        {value}
      </span>
      {sub && (
        <span
          className="text-[12px]"
          style={{ color: subColor ?? C.onSurfaceVariant, ...body }}
        >
          {sub}
        </span>
      )}
    </article>
  );
}

function KpiChip({
  label,
  icon,
  iconBg,
  iconFg,
  chipLabel,
  chipBg,
  chipFg,
  sub,
}: {
  label: string;
  icon: string;
  iconBg: string;
  iconFg: string;
  chipLabel: string;
  chipBg: string;
  chipFg: string;
  sub?: string;
}) {
  return (
    <article
      className="rounded-[12px] p-5 flex flex-col gap-2"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
        boxShadow: '0 1px 2px rgba(11,12,14,0.04)',
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-[12px] font-semibold uppercase tracking-[0.2px]"
          style={{ color: C.onSurfaceVariant, ...body }}
        >
          {label}
        </span>
        <span
          className="w-8 h-8 rounded flex items-center justify-center"
          style={{ backgroundColor: iconBg, color: iconFg }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
            {icon}
          </span>
        </span>
      </div>
      <div>
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
          style={{ backgroundColor: chipBg, color: chipFg, ...body }}
        >
          {chipLabel}
        </span>
      </div>
      {sub && (
        <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
          {sub}
        </span>
      )}
    </article>
  );
}

function QuickAction({ icon, label, href }: { icon: string; label: string; href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between p-3 rounded-[8px]"
      style={{
        backgroundColor: C.surfaceContainerLow,
        color: C.onSurface,
      }}
    >
      <span className="flex items-center gap-3 text-[14px] font-semibold" style={body}>
        <span
          className="material-symbols-outlined"
          style={{ fontSize: 22, color: C.primary }}
        >
          {icon}
        </span>
        {label}
      </span>
      <span
        className="material-symbols-outlined"
        style={{ fontSize: 20, color: C.onSurfaceVariant }}
      >
        chevron_right
      </span>
    </Link>
  );
}
