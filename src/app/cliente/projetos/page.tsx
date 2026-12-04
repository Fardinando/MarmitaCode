import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const STAGE_PCT: Record<string, number> = {
  aguardando_pagamento: 10,
  pago: 25,
  briefing_recebido: 45,
  em_producao: 65,
  aguardando_aprovacao: 85,
  publicado: 100,
  manutencao: 100,
};

export default async function MeusProjetos() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const projects = (data ?? []) as SiteProject[];
  const current = projects[0] ?? null;
  const pct = current ? STAGE_PCT[current.status] ?? 10 : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Meus projetos
        </h1>
        <Link
          href="/planos"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] text-[13px] font-semibold"
          style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
            add
          </span>
          Contratar novo site
        </Link>
      </div>

      {!current ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <span
            className="material-symbols-outlined"
            style={{ fontSize: 40, color: C.onSurfaceVariant }}
          >
            folder_open
          </span>
          <h3
            className="mt-3 text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Nenhum projeto ainda
          </h3>
          <p
            className="mt-2 text-[13px]"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Faça seu primeiro pedido pra começar.
          </p>
        </div>
      ) : (
        <>
          {/* Card do projeto atual */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article
              className="lg:col-span-8 rounded-[12px] p-6 flex flex-col gap-5"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
                boxShadow: '0 1px 2px rgba(11,12,14,0.04)',
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span
                    className="text-[12px]"
                    style={{ color: C.primary, ...mono }}
                  >
                    MC-{String(current.id).slice(0, 3).toUpperCase()}
                  </span>
                  <h2
                    className="text-[24px] leading-[30px]"
                    style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
                  >
                    Website do seu projeto
                  </h2>
                  <p className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                    Iniciado em{' '}
                    {new Date(current.created_at).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor: C.pendingContainer,
                    color: C.onPendingContainer,
                    ...body,
                  }}
                >
                  {STATUS_LABELS[current.status as never] ?? current.status}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <div
                  className="flex justify-between text-[11px] font-semibold"
                  style={{ color: C.onSurfaceVariant, ...body }}
                >
                  <span>Progresso geral</span>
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <InfoBox
                  label="Site"
                  value={current.site_url ?? '—'}
                  monoValue
                />
                <InfoBox
                  label="Próximo vencimento"
                  value={current.next_due_date ?? '—'}
                  monoValue
                />
                <InfoBox
                  label="Assinatura"
                  value="Ativa · R$ 47,90/mês"
                  valueColor={C.success}
                  monoValue
                />
              </div>

              <div
                className="pt-4 flex flex-wrap gap-3"
                style={{ borderTop: `1px solid ${C.outlineVariant}` }}
              >
                {current.status !== 'publicado' && (
                  <Link
                    href={`/cliente/projetos/${current.id}/aprovacao`}
                    className="px-4 py-2.5 rounded-[8px] text-[13px] font-semibold"
                    style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
                  >
                    Revisar e aprovar site
                  </Link>
                )}
                <Link
                  href={`/cliente/projetos/${current.id}`}
                  className="px-4 py-2.5 rounded-[8px] text-[13px] font-semibold"
                  style={{
                    backgroundColor: C.surfaceContainerLowest,
                    color: C.onSurface,
                    border: `1px solid ${C.outlineVariant}`,
                    ...body,
                  }}
                >
                  Ver etapas
                </Link>
              </div>
            </article>

            <aside
              className="lg:col-span-4 rounded-[12px] p-6 flex flex-col justify-between gap-5"
              style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
            >
              <div className="flex flex-col gap-3">
                <span
                  className="self-start px-2.5 py-1 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor: C.brandCaramel,
                    color: C.onPrimaryContainer,
                    ...body,
                  }}
                >
                  {current.status === 'publicado' ? 'Site no ar' : 'Prévia disponível'}
                </span>
                <h3
                  className="text-[20px] leading-[26px]"
                  style={{ color: C.inverseOnSurface, fontFamily: '"Alata", sans-serif' }}
                >
                  {current.status === 'publicado'
                    ? 'Seu site está no ar.'
                    : 'Seu site está pronto para revisão!'}
                </h3>
                <p
                  className="text-[14px]"
                  style={{ color: 'rgba(245,246,248,0.78)', ...body }}
                >
                  {current.status === 'publicado'
                    ? 'Visite seu site publicado.'
                    : 'Confira a versão de homologação em desktop e celular antes de autorizar a publicação.'}
                </p>
              </div>
              {current.site_url && (
                <div
                  className="rounded-[10px] overflow-hidden"
                  style={{ border: `1px solid ${C.outline}` }}
                >
                  <div
                    className="flex items-center gap-2 px-3 py-2"
                    style={{ backgroundColor: 'rgba(245,246,248,0.08)' }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: '#FF605C' }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: '#FFBD44' }}
                    />
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: '#00CA4E' }}
                    />
                    <span
                      className="ml-2 text-[11px]"
                      style={{ color: 'rgba(245,246,248,0.6)', ...mono }}
                    >
                      {current.site_url}
                    </span>
                  </div>
                  <div
                    className="h-32 flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(245,246,248,0.03)' }}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: 48, color: 'rgba(245,246,248,0.2)' }}
                    >
                      web
                    </span>
                  </div>
                </div>
              )}
              <Link
                href={
                  current.status === 'publicado' && current.site_url
                    ? current.site_url
                    : `/cliente/projetos/${current.id}/aprovacao`
                }
                target={current.status === 'publicado' ? '_blank' : undefined}
                className="w-full text-center px-4 py-2.5 rounded-[8px] text-[13px] font-semibold"
                style={{
                  backgroundColor: C.brandCaramel,
                  color: C.onPrimaryContainer,
                  ...body,
                }}
              >
                {current.status === 'publicado'
                  ? 'Abrir site publicado'
                  : 'Abrir tela de aprovação'}
              </Link>
            </aside>
          </section>

          {/* Outros projetos */}
          {projects.length > 1 && (
            <section>
              <h3
                className="mb-3 text-[16px] leading-[22px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Outros projetos
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {projects.slice(1).map((p) => (
                  <Link
                    key={p.id}
                    href={`/cliente/projetos/${p.id}`}
                    className="block p-5 rounded-[12px]"
                    style={{
                      backgroundColor: C.surfaceContainerLowest,
                      border: `1px solid ${C.outlineVariant}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <span
                        className="text-[15px] font-semibold"
                        style={{ color: C.onSurface, ...body }}
                      >
                        MC-{String(p.id).slice(0, 3).toUpperCase()}
                      </span>
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{
                          backgroundColor: C.pendingContainer,
                          color: C.onPendingContainer,
                          ...body,
                        }}
                      >
                        {STATUS_LABELS[p.status as never] ?? p.status}
                      </span>
                    </div>
                    <div
                      className="mt-2 text-[12px]"
                      style={{ color: C.onSurfaceVariant, ...mono }}
                    >
                      {p.site_url ?? 'sem domínio'} · venc. {p.next_due_date ?? '—'}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function InfoBox({
  label,
  value,
  valueColor,
  monoValue,
}: {
  label: string;
  value: string;
  valueColor?: string;
  monoValue?: boolean;
}) {
  return (
    <div
      className="p-3.5 rounded-[10px]"
      style={{ backgroundColor: C.surfaceContainerLow }}
    >
      <span
        className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <span
        className="text-[13px]"
        style={{
          color: valueColor ?? C.onSurface,
          ...(monoValue ? mono : body),
          fontWeight: 600,
          wordBreak: 'break-all',
        }}
      >
        {value}
      </span>
    </div>
  );
}
