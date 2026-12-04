import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

type StageState = 'done' | 'current' | 'next';

const STATUS_STAGE: Record<string, number> = {
  aguardando_pagamento: 0,
  pago: 0,
  briefing_recebido: 1,
  em_producao: 3,
  aguardando_aprovacao: 4,
  publicado: 5,
  manutencao: 5,
};

const STAGES = [
  { label: 'Briefing recebido' },
  { label: 'Layout e identidade' },
  { label: 'Desenvolvimento' },
  { label: 'Aprovação do cliente' },
  { label: 'Publicação no ar' },
];

export default async function ProjetoDetalhe({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_projects')
    .select('*')
    .eq('id', id)
    .eq('client_id', user.id)
    .single();

  const project = data as SiteProject | null;
  if (!project) notFound();

  const done = STATUS_STAGE[project.status] ?? 0;
  const stageDate = new Date(project.updated_at).toLocaleDateString('pt-BR');

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/cliente/projetos"
            aria-label="Voltar"
            className="p-2 rounded-[8px]"
            style={{ backgroundColor: C.surfaceContainerLow, color: C.onSurface }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
              arrow_back
            </span>
          </Link>
          <div>
            <h1
              className="text-[20px] leading-[26px]"
              style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
            >
              Website do seu projeto
            </h1>
            <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
              MC-{String(project.id).slice(0, 3).toUpperCase()}
            </span>
          </div>
        </div>
        {project.status !== 'publicado' && (
          <Link
            href={`/cliente/projetos/${project.id}/aprovacao`}
            className="px-4 py-2 rounded-[8px] text-[13px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Aprovar site
          </Link>
        )}
      </div>

      {/* Linha do tempo */}
      <section
        className="rounded-[12px] p-6 flex flex-col gap-5"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <h2
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Linha do tempo do preparo
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {STAGES.map((s, i) => {
            const state: StageState = i < done ? 'done' : i === done ? 'current' : 'next';
            const bg =
              state === 'done'
                ? C.successContainer
                : state === 'current'
                  ? C.pendingContainer
                  : C.surfaceContainerLow;
            const fg =
              state === 'done'
                ? C.onSuccessContainer
                : state === 'current'
                  ? C.onPendingContainer
                  : C.onSurfaceVariant;
            const border = state === 'current' ? `2px solid ${C.primary}` : undefined;
            const labelTxt =
              state === 'done'
                ? `Etapa ${i + 1} · Concluída`
                : state === 'current'
                  ? `Etapa ${i + 1} · Atual`
                  : `Etapa ${i + 1} · Próxima`;
            return (
              <li
                key={s.label}
                className="p-4 rounded-[10px] flex flex-col gap-1"
                style={{ backgroundColor: bg, color: fg, border }}
              >
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.2px]"
                  style={body}
                >
                  {labelTxt}
                </span>
                <strong className="text-[14px] font-semibold" style={body}>
                  {s.label}
                </strong>
                <span className="text-[12px]" style={mono}>
                  {state === 'current' ? stageDate : state === 'done' ? '—' : 'Aguardando'}
                </span>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Arquivos + upload */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article
          className="lg:col-span-7 rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <div className="flex items-center justify-between">
            <h2
              className="text-[20px] leading-[26px]"
              style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
            >
              Arquivos enviados
            </h2>
            <span
              className="text-[11px] font-semibold"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              0 arquivos
            </span>
          </div>
          <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Os arquivos que você e a nossa equipe compartilharem aparecem aqui.
          </p>
        </article>

        <article
          className="lg:col-span-5 rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Enviar novo material
          </h2>
          <div
            className="rounded-[10px] p-5 text-center flex flex-col items-center gap-2"
            style={{
              backgroundColor: C.surfaceContainerLow,
              border: `2px dashed ${C.outline}`,
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 32, color: C.primary }}
            >
              cloud_upload
            </span>
            <span
              className="text-[14px] font-semibold"
              style={{ color: C.onSurface, ...body }}
            >
              Arraste fotos ou documentos
            </span>
            <span
              className="text-[12px]"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Ou peça na conversa de suporte.
            </span>
          </div>
        </article>
      </section>

      {/* Site info */}
      <section
        className="rounded-[12px] p-6 grid grid-cols-1 md:grid-cols-3 gap-3"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <InfoBox label="Site" value={project.site_url ?? '—'} />
        <InfoBox label="Próximo vencimento" value={project.next_due_date ?? '—'} />
        <InfoBox
          label="Atualizado em"
          value={new Date(project.updated_at).toLocaleDateString('pt-BR')}
        />
      </section>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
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
          color: C.onSurface,
          ...mono,
          fontWeight: 600,
          wordBreak: 'break-all',
        }}
      >
        {value}
      </span>
    </div>
  );
}
