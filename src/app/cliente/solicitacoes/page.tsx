import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

type Req = {
  id: string;
  project_id: string | null;
  title: string;
  description: string;
  status: string;
  created_at: string;
};

const STATUS_LABEL: Record<string, string> = {
  aberta: 'Aberta',
  em_analise: 'Em análise',
  em_execucao: 'Em andamento',
  concluida: 'Concluída',
  recusada: 'Recusada',
};

const STATUS_TONE: Record<string, { bg: string; fg: string }> = {
  aberta: { bg: C.pendingContainer, fg: C.onPendingContainer },
  em_analise: { bg: C.infoContainer, fg: C.onInfoContainer },
  em_execucao: { bg: C.pendingContainer, fg: C.onPendingContainer },
  concluida: { bg: C.successContainer, fg: C.onSuccessContainer },
  recusada: { bg: C.errorContainer, fg: C.onErrorContainer },
};

export default async function Solicitacoes({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; err?: string }>;
}) {
  const { created, err } = await searchParams;
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('client_requests')
    .select('id, project_id, title, description, status, created_at')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const rows = (data ?? []) as Req[];

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Solicitações e alterações
      </h1>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Histórico */}
        <article
          className="lg:col-span-7 rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Histórico de solicitações
          </h2>
          {rows.length === 0 ? (
            <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
              Nenhuma solicitação ainda.
            </p>
          ) : (
            <ul>
              {rows.map((r, i) => {
                const tone = STATUS_TONE[r.status] ?? {
                  bg: C.pendingContainer,
                  fg: C.onPendingContainer,
                };
                return (
                  <li
                    key={r.id}
                    className="py-4 flex items-center justify-between gap-3"
                    style={
                      i < rows.length - 1
                        ? { borderBottom: `1px solid ${C.outlineVariant}` }
                        : undefined
                    }
                  >
                    <div className="min-w-0">
                      <span
                        className="text-[11px]"
                        style={{ color: C.primary, ...mono }}
                      >
                        SOL-{String(r.id).slice(0, 3).toUpperCase()}
                        {r.project_id
                          ? ` · MC-${String(r.project_id).slice(0, 3).toUpperCase()}`
                          : ''}
                      </span>
                      <strong
                        className="text-[14px] font-semibold block"
                        style={{ color: C.onSurface, ...body }}
                      >
                        {r.title}
                      </strong>
                      <span
                        className="text-[12px]"
                        style={{ color: C.onSurfaceVariant, ...body }}
                      >
                        {new Date(r.created_at).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0"
                      style={{ backgroundColor: tone.bg, color: tone.fg, ...body }}
                    >
                      {STATUS_LABEL[r.status] ?? r.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </article>

        {/* Nova */}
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
            Nova solicitação
          </h2>
          {created && (
            <div
              className="p-3 rounded-[8px] text-[13px]"
              style={{
                backgroundColor: C.successContainer,
                color: C.onSuccessContainer,
                ...body,
              }}
            >
              Solicitação registrada com sucesso!
            </div>
          )}
          {err === 'missing' && (
            <div
              className="p-3 rounded-[8px] text-[13px]"
              style={{
                backgroundColor: C.errorContainer,
                color: C.onErrorContainer,
                ...body,
              }}
            >
              Preencha título e descrição.
            </div>
          )}
          <form
            action="/api/requests/create"
            method="post"
            className="flex flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5">
              <span
                className="text-[12px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Categoria
              </span>
              <select
                name="category"
                className="rounded-[8px] px-3 py-2.5 text-[13px] outline-none"
                style={{
                  backgroundColor: C.surfaceContainerLow,
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurface,
                  ...body,
                }}
              >
                <option>Alterações no site</option>
                <option>Suporte técnico</option>
                <option>Solicitação de novo site</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span
                className="text-[12px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Título
              </span>
              <input
                type="text"
                name="title"
                required
                placeholder="Ex.: trocar banner principal"
                className="rounded-[8px] px-3 py-2.5 text-[13px] outline-none"
                style={{
                  backgroundColor: C.surfaceContainerLow,
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurface,
                  ...body,
                }}
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span
                className="text-[12px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Descrição
              </span>
              <textarea
                name="description"
                rows={3}
                required
                placeholder="Explique o que precisa ser ajustado."
                className="rounded-[8px] px-3 py-2.5 text-[13px] outline-none resize-y"
                style={{
                  backgroundColor: C.surfaceContainerLow,
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurface,
                  ...body,
                }}
              />
            </label>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
              style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
            >
              Enviar solicitação
            </button>
          </form>
        </article>
      </section>
    </div>
  );
}
