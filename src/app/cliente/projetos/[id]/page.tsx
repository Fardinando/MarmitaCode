import { notFound } from 'next/navigation';
import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { STATUS_LABELS, MONTHLY_LABELS } from '@/lib/types';
import {
  C,
  HeadlineLg,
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

export const dynamic = 'force-dynamic';

const STAGES = [
  { key: 'pago', label: 'Pedido confirmado', icon: 'check_circle' },
  { key: 'briefing_recebido', label: 'Briefing recebido', icon: 'assignment' },
  { key: 'em_producao', label: 'Em produção', icon: 'build' },
  { key: 'publicado', label: 'Publicado', icon: 'public' },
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

  const currentStageIdx = STAGES.findIndex((s) => s.key === project.status);

  return (
    <div className="max-w-4xl">
      <Link
        href="/cliente/projetos"
        className="inline-flex items-center gap-1 text-[13px] font-semibold mb-4"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        <Icon name="arrow_back" style={{ fontSize: 16 }} /> Meus projetos
      </Link>
      <div className="flex items-start justify-between flex-wrap gap-3 mb-6">
        <div>
          <HeadlineLg style={{ color: C.onSurface }}>
            MC-{String(project.id).slice(0, 8)}
          </HeadlineLg>
          <BodyLg className="mt-1">Detalhe e etapas do seu projeto.</BodyLg>
        </div>
        <Chip tone="primary">
          {STATUS_LABELS[project.status as never] ?? project.status}
        </Chip>
      </div>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-5" style={{ color: C.onSurface }}>
          Etapas
        </TitleMd>
        <ol className="space-y-4">
          {STAGES.map((s, i) => {
            const done = i <= currentStageIdx;
            return (
              <li key={s.key} className="flex items-start gap-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: done ? C.primary : C.surfaceContainerLow,
                    color: done ? C.onPrimary : C.onSurfaceVariant,
                  }}
                >
                  <Icon name={done ? 'check' : s.icon} style={{ fontSize: 18 }} />
                </div>
                <div className="flex-1 pt-1">
                  <div
                    className="text-[14px] font-semibold"
                    style={{ color: done ? C.onSurface : C.onSurfaceVariant, ...body }}
                  >
                    {s.label}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <InfoCard label="Site" value={project.site_url ?? '—'} />
        <InfoCard
          label="Mensalidade"
          value={MONTHLY_LABELS[project.monthly_status] ?? project.monthly_status}
        />
        <InfoCard label="Próx. renovação" value={project.next_due_date ?? '—'} />
        <InfoCard
          label="Atualizado em"
          value={new Date(project.updated_at).toLocaleDateString('pt-BR')}
        />
      </div>

      <div className="flex gap-3 flex-wrap">
        {project.status !== 'publicado' && (
          <PrimaryBtn href={`/cliente/projetos/${project.id}/aprovacao`} icon="rate_review">
            Aprovar entrega
          </PrimaryBtn>
        )}
        <GhostBtn href="/cliente/solicitacoes">Pedir ajuste</GhostBtn>
        <GhostBtn href="/cliente/suporte">Falar com suporte</GhostBtn>
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="p-4 rounded-[14px]"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <span
        className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <div className="mt-1 text-[15px]" style={{ color: C.onSurface, ...mono, fontWeight: 600 }}>
        {value}
      </div>
    </div>
  );
}
