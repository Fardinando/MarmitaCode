import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { SiteProject } from '@/lib/types';
import { MONTHLY_LABELS } from '@/lib/types';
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

export default async function AdminInadimplencia() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin
    .from('site_projects')
    .select('*')
    .in('monthly_status', ['vencido', 'suspenso']);
  const rows = (data ?? []) as SiteProject[];

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Inadimplência
      </HeadlineLg>
      <BodyLg className="mb-8">Projetos com mensalidade vencida ou suspensos.</BodyLg>

      {rows.length === 0 ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <Icon name="verified" style={{ fontSize: 40, color: C.success }} />
          <TitleMd className="mt-3" style={{ color: C.onSurface }}>
            Nenhum em atraso
          </TitleMd>
          <BodyMd>Todos os projetos estão com a mensalidade em dia.</BodyMd>
        </div>
      ) : (
        <div
          className="rounded-[14px] overflow-hidden"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          {rows.map((p, i) => (
            <div
              key={p.id}
              className="p-4 flex items-center justify-between gap-3 flex-wrap"
              style={
                i < rows.length - 1
                  ? { borderBottom: `1px solid ${C.outlineVariant}` }
                  : undefined
              }
            >
              <div>
                <TitleMd className="!text-[14px]" style={{ color: C.onSurface }}>
                  MC-{String(p.id).slice(0, 8)}
                </TitleMd>
                <div className="text-[12px] mt-1" style={{ color: C.onSurfaceVariant, ...mono }}>
                  Venc.: {p.next_due_date ?? '—'}
                </div>
              </div>
              <Chip tone="primary">
                {MONTHLY_LABELS[p.monthly_status] ?? p.monthly_status}
              </Chip>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
