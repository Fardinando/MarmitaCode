import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { STATUS_LABELS } from '@/lib/types';
import { C, HeadlineLg, TitleMd, BodyLg, BodyMd, Chip, Icon, PrimaryBtn, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function MeusProjetos() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const projects = (data ?? []) as SiteProject[];

  return (
    <div className="max-w-5xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Meus projetos
      </HeadlineLg>
      <BodyLg className="mb-8">Acompanhe cada site da sua conta.</BodyLg>

      {projects.length === 0 ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <Icon name="folder_open" style={{ fontSize: 40, color: C.onSurfaceVariant }} />
          <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
            Nenhum projeto ainda
          </TitleMd>
          <BodyMd className="mb-5">Faça seu primeiro pedido pra começar.</BodyMd>
          <PrimaryBtn href="/planos" icon="arrow_forward">
            Ver planos
          </PrimaryBtn>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((p) => (
            <Link
              key={p.id}
              href={`/cliente/projetos/${p.id}`}
              className="block p-6 rounded-[16px] transition-colors"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <TitleMd style={{ color: C.onSurface }}>
                  MC-{String(p.id).slice(0, 8)}
                </TitleMd>
                <Chip tone="primary">{STATUS_LABELS[p.status as never] ?? p.status}</Chip>
              </div>
              {p.site_url && (
                <div
                  className="mt-2 inline-flex items-center gap-1 text-[13px] font-semibold"
                  style={{ color: C.primary, ...body }}
                >
                  <Icon name="link" style={{ fontSize: 16 }} />
                  {p.site_url}
                </div>
              )}
              {p.next_due_date && (
                <div
                  className="mt-2 text-[12px]"
                  style={{ color: C.onSurfaceVariant, ...mono }}
                >
                  Próx. renovação: {p.next_due_date}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
