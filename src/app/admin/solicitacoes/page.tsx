import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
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

type Req = {
  id: string;
  client_id: string;
  project_id: string | null;
  title: string;
  description: string;
  status: string;
  created_at: string;
};

const STATUS_TONE: Record<string, string> = {
  aberta: 'Aberta',
  em_analise: 'Em análise',
  em_execucao: 'Em execução',
  concluida: 'Concluída',
  recusada: 'Recusada',
};

export default async function AdminSolicitacoes() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin
    .from('client_requests')
    .select('id, client_id, project_id, title, description, status, created_at')
    .order('created_at', { ascending: false })
    .limit(100);
  const rows = (data ?? []) as Req[];

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Solicitações e suporte
      </HeadlineLg>
      <BodyLg className="mb-8">{rows.length} solicitações mais recentes.</BodyLg>

      {rows.length === 0 ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <Icon name="edit_note" style={{ fontSize: 40, color: C.onSurfaceVariant }} />
          <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
            Fila vazia
          </TitleMd>
          <BodyMd>Nenhuma solicitação pendente.</BodyMd>
        </div>
      ) : (
        <div className="space-y-3">
          {rows.map((r) => (
            <div
              key={r.id}
              className="p-5 rounded-[14px]"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
                <TitleMd className="!text-[15px]" style={{ color: C.onSurface }}>
                  {r.title}
                </TitleMd>
                <Chip tone="primary">{STATUS_TONE[r.status] ?? r.status}</Chip>
              </div>
              <BodyMd className="mb-3">{r.description}</BodyMd>
              <div className="text-[12px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                {new Date(r.created_at).toLocaleString('pt-BR')} ·{' '}
                {r.project_id ? `MC-${r.project_id.slice(0, 8)}` : 'sem projeto'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
