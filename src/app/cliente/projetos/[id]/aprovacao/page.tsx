import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function Aprovacao({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ approved?: string }>;
}) {
  const { id } = await params;
  const { approved } = await searchParams;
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

  const previewUrl = project.site_url ?? `https://previa.marmitacode.dev.br/mc-${String(project.id).slice(0, 8)}`;

  return (
    <div className="flex flex-col gap-6">
      {/* Topbar local */}
      <div
        className="flex items-center justify-between flex-wrap gap-3 p-4 rounded-[12px]"
        style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
      >
        <div className="flex items-center gap-3">
          <Link
            href={`/cliente/projetos/${project.id}`}
            aria-label="Voltar ao projeto"
            className="p-2 rounded-[8px]"
            style={{ backgroundColor: 'rgba(245,246,248,0.12)', color: C.inverseOnSurface }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
              arrow_back
            </span>
          </Link>
          <div>
            <h1
              className="text-[18px]"
              style={{ color: C.inverseOnSurface, fontFamily: '"Alata", sans-serif' }}
            >
              Aprovação da prévia · MC-{String(project.id).slice(0, 3).toUpperCase()}
            </h1>
            <span
              className="text-[12px]"
              style={{ color: 'rgba(245,246,248,0.6)', ...body }}
            >
              Website do seu projeto
            </span>
          </div>
        </div>
        <span
          className="px-3 py-1 rounded-full text-[11px] font-semibold"
          style={{
            backgroundColor: C.brandCaramel,
            color: C.onPrimaryContainer,
            ...body,
          }}
        >
          Etapa 4 de 5
        </span>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Prévia */}
        <article
          className="lg:col-span-8 rounded-[12px] overflow-hidden flex flex-col"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{
              backgroundColor: C.surfaceContainerLow,
              borderBottom: `1px solid ${C.outlineVariant}`,
            }}
          >
            <span
              className="text-[12px] truncate"
              style={{ color: C.onSurfaceVariant, ...mono }}
            >
              {previewUrl}
            </span>
            <span
              className="px-2.5 py-0.5 rounded text-[11px] font-semibold shrink-0"
              style={{ backgroundColor: C.brandCream, color: C.primary, ...body }}
            >
              Homologação
            </span>
          </div>
          <div
            className="h-96 flex items-center justify-center"
            style={{ backgroundColor: C.surfaceContainerLow }}
          >
            {project.site_url ? (
              <a
                href={project.site_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[14px] font-semibold"
                style={{ color: C.primary, ...body }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 22 }}>
                  open_in_new
                </span>
                Abrir prévia em nova aba
              </a>
            ) : (
              <span
                className="text-[13px]"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Prévia ainda não disponível.
              </span>
            )}
          </div>
        </article>

        {/* Decisão */}
        <aside
          className="lg:col-span-4 rounded-[12px] p-6 flex flex-col gap-5"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Sua decisão sobre a prévia
          </h2>
          <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Revise os textos, imagens, cardápio e botões de contato. Ao aprovar, publicaremos o
            site no seu domínio.
          </p>

          {approved && (
            <div
              className="p-4 rounded-[10px] text-[13px]"
              style={{
                backgroundColor: C.successContainer,
                color: C.onSuccessContainer,
                ...body,
              }}
            >
              Aprovação registrada! Nossa equipe iniciará a publicação final do projeto.
            </div>
          )}

          {project.status === 'publicado' ? (
            <div
              className="p-4 rounded-[10px] text-[13px]"
              style={{
                backgroundColor: C.successContainer,
                color: C.onSuccessContainer,
                ...body,
              }}
            >
              Projeto já está publicado.
            </div>
          ) : (
            <form action="/api/projects/approve" method="post">
              <input type="hidden" name="project_id" value={project.id} />
              <button
                type="submit"
                className="w-full px-5 py-3 rounded-[8px] text-[14px] font-semibold"
                style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
              >
                Aprovar e publicar site
              </button>
            </form>
          )}

          <form
            action="/api/requests/create"
            method="post"
            className="pt-4 flex flex-col gap-3"
            style={{ borderTop: `1px solid ${C.outlineVariant}` }}
          >
            <input type="hidden" name="project_id" value={project.id} />
            <input type="hidden" name="title" value="Solicitar ajustes na prévia" />
            <label className="flex flex-col gap-1.5">
              <span
                className="text-[12px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Precisa de ajustes? Descreva abaixo:
              </span>
              <textarea
                name="description"
                rows={3}
                required
                placeholder="Ex.: alterar horário de domingo no rodapé."
                className="rounded-[8px] px-3 py-2 text-[13px] outline-none resize-y"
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
              className="w-full px-4 py-2.5 rounded-[8px] text-[13px] font-semibold"
              style={{
                backgroundColor: C.surfaceContainerLow,
                color: C.onSurface,
                border: `1px solid ${C.outlineVariant}`,
                ...body,
              }}
            >
              Solicitar ajustes
            </button>
          </form>
        </aside>
      </section>
    </div>
  );
}
