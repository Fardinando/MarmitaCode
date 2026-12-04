import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

type AuditRow = {
  id: number;
  actor_id: string | null;
  action: string;
  target_type: string | null;
  target_id: string | null;
  created_at: string;
};

export default async function AdminAuditoria() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin
    .from('audit_log')
    .select('id, actor_id, action, target_type, target_id, created_at')
    .order('created_at', { ascending: false })
    .limit(100);
  const rows = (data ?? []) as AuditRow[];

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Histórico de atividades
      </HeadlineLg>
      <BodyLg className="mb-8">Últimas 100 ações registradas.</BodyLg>

      {rows.length === 0 ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <Icon name="history" style={{ fontSize: 40, color: C.onSurfaceVariant }} />
          <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
            Sem registros
          </TitleMd>
          <BodyMd>Nenhuma ação registrada ainda.</BodyMd>
        </div>
      ) : (
        <div
          className="rounded-[14px] overflow-hidden"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          {rows.map((r, i) => (
            <div
              key={r.id}
              className="p-4 flex items-center justify-between gap-3 flex-wrap"
              style={
                i < rows.length - 1
                  ? { borderBottom: `1px solid ${C.outlineVariant}` }
                  : undefined
              }
            >
              <div>
                <span style={{ color: C.onSurface, ...body, fontWeight: 600 }}>{r.action}</span>
                <div className="text-[12px] mt-1" style={{ color: C.onSurfaceVariant, ...mono }}>
                  {r.target_type}:{r.target_id ?? '—'}
                </div>
              </div>
              <div className="text-[12px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                {new Date(r.created_at).toLocaleString('pt-BR')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
