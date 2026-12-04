import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { SiteProject } from '@/lib/types';
import { STATUS_LABELS, MONTHLY_LABELS } from '@/lib/types';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Chip,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminProjetos() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin
    .from('site_projects')
    .select('*')
    .order('created_at', { ascending: false });
  const projects = (data ?? []) as SiteProject[];

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Projetos
      </HeadlineLg>
      <BodyLg className="mb-8">{projects.length} sites sob gestão.</BodyLg>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.length === 0 ? (
          <BodyMd>Nenhum projeto ainda.</BodyMd>
        ) : (
          projects.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-[14px]"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                <TitleMd className="!text-[15px]" style={{ color: C.onSurface }}>
                  MC-{String(p.id).slice(0, 8)}
                </TitleMd>
                <div className="flex gap-2 flex-wrap">
                  <Chip tone="primary">{STATUS_LABELS[p.status as never] ?? p.status}</Chip>
                  <Chip tone="primary">
                    {MONTHLY_LABELS[p.monthly_status] ?? p.monthly_status}
                  </Chip>
                </div>
              </div>
              <div className="text-[12px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                {p.site_url ?? 'sem URL'} · venc. {p.next_due_date ?? '—'}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
