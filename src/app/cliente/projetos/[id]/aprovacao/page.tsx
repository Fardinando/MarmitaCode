import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
  GhostBtn,
  body,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function Aprovacao({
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

  return (
    <div className="max-w-3xl">
      <Link
        href={`/cliente/projetos/${project.id}`}
        className="inline-flex items-center gap-1 text-[13px] font-semibold mb-4"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        <Icon name="arrow_back" style={{ fontSize: 16 }} /> Voltar ao projeto
      </Link>

      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Aprovar entrega
      </HeadlineLg>
      <BodyLg className="mb-8">
        Confira o site abaixo. Se estiver tudo certo, aprove para publicar. Se quiser ajustes,
        descreva nas solicitações.
      </BodyLg>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-3" style={{ color: C.onSurface }}>
          Prévia do site
        </TitleMd>
        {project.site_url ? (
          <a
            href={project.site_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-semibold"
            style={{ color: C.primary, ...body }}
          >
            <Icon name="open_in_new" style={{ fontSize: 18 }} /> {project.site_url}
          </a>
        ) : (
          <BodyMd>Prévia ainda não disponível.</BodyMd>
        )}
      </div>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
      >
        <TitleMd className="mb-2" style={{ color: C.onSurface }}>
          Tudo certo?
        </TitleMd>
        <BodyMd className="mb-5">
          Ao aprovar, publicamos o site no domínio combinado e a mensalidade começa 30 dias após a
          publicação.
        </BodyMd>
        <div className="flex gap-3 flex-wrap">
          <form action="/api/projects/approve" method="post">
            <input type="hidden" name="project_id" value={project.id} />
            <PrimaryBtn type="submit" icon="check">
              Aprovar e publicar
            </PrimaryBtn>
          </form>
          <GhostBtn href="/cliente/solicitacoes">Pedir ajustes</GhostBtn>
        </div>
      </div>
    </div>
  );
}
