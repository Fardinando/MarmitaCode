import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Chip,
  Icon,
  PrimaryBtn,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

type Req = {
  id: string;
  title: string;
  description: string;
  status: string;
  created_at: string;
};

const STATUS_LABEL: Record<string, string> = {
  aberta: 'Aberta',
  em_analise: 'Em análise',
  em_execucao: 'Em execução',
  concluida: 'Concluída',
  recusada: 'Recusada',
};

export default async function Solicitacoes() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('client_requests')
    .select('id, title, description, status, created_at')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const rows = (data ?? []) as Req[];
  return (
    <div className="max-w-3xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Solicitações de ajuste
      </HeadlineLg>
      <BodyLg className="mb-8">
        Peça alterações no seu site (textos, imagens, cores, links). A gente responde em até 1 dia
        útil.
      </BodyLg>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-4" style={{ color: C.onSurface }}>
          Nova solicitação
        </TitleMd>
        <form action="/api/requests/create" method="post" className="space-y-4">
          <label className="block">
            <span
              className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Título
            </span>
            <input
              name="title"
              required
              placeholder="Ex.: trocar foto da home"
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none"
              style={{
                backgroundColor: C.surfaceContainerLow,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
          </label>
          <label className="block">
            <span
              className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Descrição
            </span>
            <textarea
              name="description"
              rows={5}
              required
              placeholder="Descreva o que precisa ser ajustado…"
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none resize-y"
              style={{
                backgroundColor: C.surfaceContainerLow,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
          </label>
          <PrimaryBtn type="submit" icon="send">
            Enviar solicitação
          </PrimaryBtn>
        </form>
      </div>

      <TitleMd className="mb-3" style={{ color: C.onSurface }}>
        Suas solicitações
      </TitleMd>
      {rows.length === 0 ? (
        <div
          className="p-6 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <Icon name="inbox" style={{ fontSize: 36, color: C.onSurfaceVariant }} />
          <BodyMd className="mt-2">Nenhuma solicitação ainda.</BodyMd>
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
                <Chip tone="primary">{STATUS_LABEL[r.status] ?? r.status}</Chip>
              </div>
              <BodyMd className="mb-2">{r.description}</BodyMd>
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
