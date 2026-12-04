import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { MONTHLY_LABELS, STATUS_LABELS } from '@/lib/types';
import { RenewButton } from '@/components/RenewButton';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Chip,
  Icon,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function Assinaturas() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const projects = (data ?? []) as SiteProject[];

  return (
    <div className="max-w-4xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Assinaturas e renovações
      </HeadlineLg>
      <BodyLg className="mb-8">
        A renovação mensal é pré-paga em R$ 47,90. Você antecipa quando quiser.
      </BodyLg>

      {projects.length === 0 ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <Icon name="card_membership" style={{ fontSize: 40, color: C.onSurfaceVariant }} />
          <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
            Nenhuma assinatura
          </TitleMd>
          <BodyMd>Suas assinaturas aparecem aqui após o primeiro projeto publicado.</BodyMd>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="p-6 rounded-[16px]"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                <div>
                  <TitleMd style={{ color: C.onSurface }}>
                    MC-{String(p.id).slice(0, 8)}
                  </TitleMd>
                  <div className="text-[13px] mt-1" style={{ color: C.onSurfaceVariant, ...mono }}>
                    {p.site_url ?? 'sem domínio'}
                  </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <Chip tone="primary">{STATUS_LABELS[p.status as never] ?? p.status}</Chip>
                  <Chip tone="primary">
                    {MONTHLY_LABELS[p.monthly_status] ?? p.monthly_status}
                  </Chip>
                </div>
              </div>

              <div
                className="flex items-baseline gap-2"
                style={{ color: C.onSurface, ...body }}
              >
                <span className="text-[12px]" style={{ color: C.onSurfaceVariant }}>
                  Próxima renovação:
                </span>
                <span style={{ ...mono, fontWeight: 600 }}>
                  {p.next_due_date ?? '—'}
                </span>
              </div>

              <RenewButton projectId={p.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
