import Link from 'next/link';
import { RenewButton } from '@/components/RenewButton';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { AdminMetrics } from '@/components/AdminMetrics';
import { siteConfig } from '@/lib/site-config';
import {
  MONTHLY_LABELS,
  STATUS_LABELS,
  TIER_LABELS,
  type MonthlyStatus,
  type Order,
  type OrderStatus,
  type Profile,
  type SiteProject,
} from '@/lib/types';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineLg,
  HeadlineMd,
  TitleMd,
  BodyLg,
  BodyMd,
  Chip,
  Icon,
  PrimaryBtn,
  GhostBtn,
  body,
  mono,
} from '@/components/ui';

export const metadata = { title: 'Minha conta | MarmitaCode' };
export const dynamic = 'force-dynamic';

const PAID_STATUSES: OrderStatus[] = [
  'pago',
  'briefing_recebido',
  'em_producao',
  'publicado',
  'manutencao',
];

export default async function AccountPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profileData } = await supabase.from('profiles').select('role').eq('id', user.id).single();
  const profile = profileData as Pick<Profile, 'role'> | null;
  const isAdmin = profile?.role === 'admin';

  if (isAdmin) {
    const admin = createAdminClient();
    const [{ data: allOrders }, { data: allProjects }, { count: clientsCount }, { count: templatesCount }] =
      await Promise.all([
        admin.from('orders').select('id, status, total_paid, created_at, template_slug, tier'),
        admin.from('site_projects').select('id, status, monthly_status, created_at'),
        admin.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
        admin.from('templates').select('*', { count: 'exact', head: true }).eq('active', true),
      ]);

    return (
      <PageShell>
        <Section>
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-14 md:py-16">
            <Chip tone="primary" className="mb-5">Administrador</Chip>
            <HeadlineLg style={{ color: C.onSurface }}>Minha conta</HeadlineLg>
            <BodyMd className="mt-2">{user.email}</BodyMd>

            <div className="mt-10">
              <AdminMetrics
                orders={allOrders ?? []}
                projects={allProjects ?? []}
                clientsCount={clientsCount ?? 0}
                templatesCount={templatesCount ?? 0}
              />
            </div>

            <div className="mt-10 flex gap-3 flex-wrap">
              <PrimaryBtn href="/admin">Ir pro painel admin</PrimaryBtn>
              <GhostBtn href="/admin/pedidos">Ver pedidos</GhostBtn>
            </div>
          </div>
        </Section>
      </PageShell>
    );
  }

  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });

  const { data: projects } = await supabase
    .from('site_projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });

  const orderList = (orders as Order[]) ?? [];
  const projectList = (projects as SiteProject[]) ?? [];

  const pendingBriefings = orderList.filter(
    (o) =>
      PAID_STATUSES.includes(o.status) &&
      o.status === 'pago' &&
      !(o.briefing && typeof o.briefing === 'object' && 'confirmed_at' in o.briefing),
  );

  const inProduction = orderList.filter(
    (o) => o.status === 'briefing_recebido' || o.status === 'em_producao',
  );

  const published = projectList.filter((p) => p.status === 'publicado' || p.site_url);

  const hasDomainOrder = orderList.some((o) => {
    const b = o.briefing as Record<string, unknown> | null;
    return b && (b.wants_domain === 'sim' || b.domain_name);
  });

  return (
    <PageShell>
      <Section>
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-14 md:py-16">
          <Chip className="mb-5">Minha conta</Chip>
          <HeadlineLg style={{ color: C.onSurface }}>Bem-vindo de volta</HeadlineLg>
          <BodyMd className="mt-2">{user.email}</BodyMd>

          {pendingBriefings.length > 0 && (
            <section className="mt-10 space-y-4">
              {pendingBriefings.map((o) => (
                <Link
                  key={o.id}
                  href={`/briefing/${o.id}`}
                  className="group block p-6 md:p-8 rounded-[20px] transition-transform hover:scale-[1.005]"
                  style={{
                    backgroundColor: C.primary,
                    color: C.onPrimary,
                    boxShadow: '0 12px 40px rgba(184,75,0,0.25)',
                  }}
                >
                  <div className="flex items-start gap-5 flex-wrap">
                    <div
                      className="w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0"
                      style={{ backgroundColor: 'rgba(255,255,255,0.14)' }}
                    >
                      <Icon name="assignment" style={{ fontSize: 24 }} />
                    </div>
                    <div className="flex-1 min-w-[200px]">
                      <span
                        className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                        style={{ color: 'rgba(255,255,255,0.85)', ...body }}
                      >
                        Pedido pago · aguardando seu briefing
                      </span>
                      <TitleMd className="mt-2 !text-[18px] md:!text-[20px]" style={{ color: C.onPrimary }}>
                        Responda o questionário pra começarmos seu site
                      </TitleMd>
                      <BodyMd className="mt-2" style={{ color: 'rgba(255,255,255,0.85)' }}>
                        Template: {o.template_slug ?? 'Personalizado'} · Pedido #{o.id.slice(0, 8)}
                      </BodyMd>
                    </div>
                    <Icon name="arrow_forward" style={{ fontSize: 24 }} />
                  </div>
                </Link>
              ))}
            </section>
          )}

          {hasDomainOrder && (
            <Link
              href="/tutorial/dominio-proprio"
              className="group block mt-8 p-6 rounded-[16px] transition-colors"
              style={{
                backgroundColor: C.primaryContainer,
                border: `1px solid ${C.primary}`,
              }}
            >
              <div className="flex items-center gap-4 flex-wrap">
                <div
                  className="w-11 h-11 rounded-[10px] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: C.primary, color: C.onPrimary }}
                >
                  <Icon name="language" style={{ fontSize: 22 }} />
                </div>
                <div className="flex-1 min-w-[200px]">
                  <span
                    className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                    style={{ color: C.primary, ...body }}
                  >
                    Domínio próprio
                  </span>
                  <TitleMd style={{ color: C.onPrimaryContainer }}>
                    Tutorial: Registro.br passo a passo
                  </TitleMd>
                </div>
                <Icon name="arrow_forward" style={{ fontSize: 22, color: C.primary }} />
              </div>
            </Link>
          )}

          <section className="mt-10">
            <SectionLabel>Resumo</SectionLabel>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <StatCard icon="assignment" label="Pedidos" value={orderList.length} />
              <StatCard icon="schedule" label="Em produção" value={inProduction.length} highlight />
              <StatCard icon="rocket_launch" label="No ar" value={published.length} />
              <StatCard icon="language" label="Com domínio" value={hasDomainOrder ? 1 : 0} />
            </div>
          </section>

          <section className="mt-10">
            <SectionLabel>Meus pedidos</SectionLabel>
            {orderList.length === 0 ? (
              <Empty text="Você ainda não fez nenhum pedido." cta={{ href: '/planos', label: 'Ver planos' }} />
            ) : (
              <div className="mt-4 space-y-3">
                {orderList.map((o) => {
                  const needsBriefing =
                    o.status === 'pago' &&
                    !(o.briefing && typeof o.briefing === 'object' && 'confirmed_at' in o.briefing);
                  return (
                    <div
                      key={o.id}
                      className="p-5 rounded-[14px] flex flex-wrap items-center gap-4 justify-between"
                      style={{
                        backgroundColor: C.surfaceContainerLowest,
                        border: `1px solid ${C.outlineVariant}`,
                      }}
                    >
                      <div>
                        <TitleMd style={{ color: C.onSurface }}>
                          {o.template_slug ?? 'Personalizado'}
                        </TitleMd>
                        <p
                          className="text-[13px] mt-1"
                          style={{ color: C.onSurfaceVariant, ...body }}
                        >
                          {TIER_LABELS[o.tier]} ·{' '}
                          {new Date(o.created_at).toLocaleDateString('pt-BR')} · #{o.id.slice(0, 8)}
                        </p>
                      </div>
                      <StatusBadge status={o.status as OrderStatus} />
                      <div className="text-right">
                        <p
                          className="text-[11px] font-semibold uppercase tracking-[0.2px]"
                          style={{ color: C.onSurfaceVariant, ...body }}
                        >
                          Total pago
                        </p>
                        <p
                          className="text-[16px] font-semibold"
                          style={{ color: C.primary, ...mono }}
                        >
                          R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
                        </p>
                      </div>
                      {needsBriefing && (
                        <Link
                          href={`/briefing/${o.id}`}
                          className="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold"
                          style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
                        >
                          Responder briefing
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {projectList.length > 0 &&
            (() => {
              const orderByProject = new Map(orderList.map((o) => [o.id, o]));
              const projectsWithDue = projectList.map((p) => {
                const order = orderByProject.get(p.order_id);
                let effectiveDue = p.next_due_date;
                if (!effectiveDue && order && PAID_STATUSES.includes(order.status)) {
                  const base = new Date(order.created_at);
                  base.setDate(base.getDate() + 30);
                  effectiveDue = base.toISOString().slice(0, 10);
                }
                return { p, effectiveDue };
              });
              return (
                <section className="mt-10">
                  <SectionLabel>Meus sites</SectionLabel>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-5">
                    {projectsWithDue.map(({ p, effectiveDue }) => (
                      <div
                        key={p.id}
                        className="p-6 rounded-[16px]"
                        style={{
                          backgroundColor: C.surfaceContainerLowest,
                          border: `1px solid ${C.outlineVariant}`,
                        }}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <span
                            className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                            style={{ color: C.onSurfaceVariant, ...body }}
                          >
                            Projeto
                          </span>
                          <MonthlyBadge status={p.monthly_status as MonthlyStatus} />
                        </div>
                        <TitleMd className="mb-2" style={{ color: C.onSurface }}>
                          {p.status}
                        </TitleMd>
                        {p.site_url ? (
                          <a
                            href={p.site_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[13px] break-all"
                            style={{ color: C.primary, ...mono }}
                          >
                            {p.site_url}
                          </a>
                        ) : (
                          <BodyMd>URL ainda não definida</BodyMd>
                        )}
                        {effectiveDue &&
                          (() => {
                            const due = new Date(effectiveDue + 'T00:00:00');
                            const today = new Date();
                            today.setHours(0, 0, 0, 0);
                            const daysLeft = Math.round((due.getTime() - today.getTime()) / 86400000);
                            const canRenew = daysLeft <= 10 && p.monthly_status !== 'cancelado';
                            const nextIfRenew = new Date(due);
                            nextIfRenew.setDate(nextIfRenew.getDate() + 30);
                            const statusColor =
                              daysLeft < 0 ? C.error : daysLeft <= 10 ? C.primary : C.onSurfaceVariant;
                            return (
                              <div
                                className="mt-4 pt-4"
                                style={{ borderTop: `1px solid ${C.outlineVariant}` }}
                              >
                                <span
                                  className="text-[11px] font-semibold uppercase tracking-[0.2px]"
                                  style={{ color: C.onSurfaceVariant, ...body }}
                                >
                                  Próxima mensalidade
                                </span>
                                <p
                                  className="text-[14px] font-semibold mt-1"
                                  style={{ color: C.onSurface, ...mono }}
                                >
                                  {due.toLocaleDateString('pt-BR')}{' '}
                                  <span
                                    className="font-semibold"
                                    style={{ color: statusColor, ...body }}
                                  >
                                    ·{' '}
                                    {daysLeft < 0
                                      ? `atrasada ${-daysLeft} dia${-daysLeft === 1 ? '' : 's'}`
                                      : daysLeft === 0
                                        ? 'vence hoje'
                                        : `vence em ${daysLeft} dia${daysLeft === 1 ? '' : 's'}`}
                                  </span>
                                </p>
                                {canRenew && (
                                  <>
                                    <BodyMd className="mt-2">
                                      Pagando agora, o próximo vencimento vai para{' '}
                                      <span style={{ color: C.onSurface, fontWeight: 600 }}>
                                        {nextIfRenew.toLocaleDateString('pt-BR')}
                                      </span>
                                      .
                                    </BodyMd>
                                    <RenewButton projectId={p.id} />
                                  </>
                                )}
                              </div>
                            );
                          })()}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })()}

          <div className="mt-14 flex flex-col items-center gap-3">
            <PrimaryBtn href="/planos">Encomendar outro site</PrimaryBtn>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                'Olá, Chef! Vim do site da MarmitaCode e preciso conversar.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] text-[14px] font-semibold"
              style={{ backgroundColor: '#25D366', color: '#00140A', ...body }}
            >
              <Icon name="chat" style={{ fontSize: 18 }} /> Converse com o Chef
            </a>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="text-[12px] font-semibold uppercase tracking-[0.2px]"
      style={{ color: C.primary, ...body }}
    >
      {children}
    </span>
  );
}

function StatCard({
  icon,
  label,
  value,
  highlight,
}: {
  icon: string;
  label: string;
  value: number;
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
        className="text-[28px] font-semibold mt-2"
        style={{ color: highlight ? C.primary : C.onSurface, ...mono }}
      >
        {value}
      </div>
      <div
        className="text-[12px] font-semibold uppercase tracking-[0.2px] mt-1"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const tone: Parameters<typeof Chip>[0]['tone'] =
    status === 'publicado'
      ? 'success'
      : status === 'em_producao'
        ? 'pending'
        : status === 'cancelado'
          ? 'error'
          : 'default';
  return <Chip tone={tone}>{STATUS_LABELS[status]}</Chip>;
}

function MonthlyBadge({ status }: { status: MonthlyStatus }) {
  const tone: Parameters<typeof Chip>[0]['tone'] =
    status === 'ativo' ? 'success' : status === 'cancelado' ? 'error' : 'warning';
  return <Chip tone={tone}>{MONTHLY_LABELS[status]}</Chip>;
}

function Empty({ text, cta }: { text: string; cta?: { href: string; label: string } }) {
  return (
    <div
      className="mt-4 p-10 rounded-[16px] text-center"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <BodyLg className="mb-5">{text}</BodyLg>
      {cta && <PrimaryBtn href={cta.href}>{cta.label}</PrimaryBtn>}
    </div>
  );
}
