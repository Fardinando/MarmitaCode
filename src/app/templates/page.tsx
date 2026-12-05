import Link from 'next/link';
import { getTemplates } from '@/lib/data';
import { TemplateCard } from '@/components/TemplateCard';
import { DEMO_TEMPLATES } from '@/app/exemplo/[slug]/_templates/registry';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineMd,
  BodyLg,
  BodyMd,
  Chip,
  PrimaryBtn,
  Icon,
  body,
  mono,
} from '@/components/ui';

export const revalidate = 60;

export const metadata = {
  title: 'Templates | MarmitaCode',
  description: 'Escolha um template pronto ou encomende um site 100% personalizado.',
};

export default async function TemplatesPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const templates = await getTemplates();
  const categorias = Array.from(new Set(templates.map((t) => t.category))).sort();
  const filtered = cat ? templates.filter((t) => t.category === cat) : templates;

  return (
    <PageShell>
      <Section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <div className="flex justify-center mb-6">
            <Chip tone="primary">Catálogo · templates MarmitaCode</Chip>
          </div>
          <Display className="mx-auto max-w-[22ch]">
            Escolha como quer começar.
          </Display>
          <BodyLg className="mt-6 mx-auto max-w-[56ch]">
            Dois caminhos: um site do zero exatamente como você imagina, ou um dos nossos templates
            adaptado pra sua marca.
          </BodyLg>
        </div>
      </Section>

      <Section tone="low">
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-16">
          <div className="grid md:grid-cols-2 gap-6">
            <article
              className="p-8 rounded-[20px] flex flex-col"
              style={{ backgroundColor: C.brandCream, border: `2px solid ${C.primary}` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Icon name="auto_awesome" style={{ fontSize: 18, color: C.primary }} />
                <span
                  className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                  style={{ color: C.primary, ...body }}
                >
                  À la carte · 100% do zero
                </span>
              </div>
              <HeadlineMd className="mb-4" style={{ color: C.onSurface }}>
                Projeto totalmente personalizado.
              </HeadlineMd>
              <BodyMd className="mb-6 flex-1">
                Desenvolvido a partir do seu briefing — nada de template. Design, lógica e
                estrutura feitos sob medida.
              </BodyMd>
              <PrimaryBtn href="/encomendar/personalizado?tier=premium">
                Começar do zero
              </PrimaryBtn>
            </article>

            <article
              className="p-8 rounded-[20px] flex flex-col"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Icon name="restaurant_menu" style={{ fontSize: 18, color: C.brandGreen }} />
                <span
                  className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                  style={{ color: C.brandGreen, ...body }}
                >
                  Fora do cardápio · sob encomenda
                </span>
              </div>
              <HeadlineMd className="mb-4" style={{ color: C.onSurface }}>
                Não é um site?
              </HeadlineMd>
              <BodyMd className="mb-6 flex-1">
                Sistema de estoque, bot de WhatsApp, automação, app mobile, software desktop — a
                gente também cozinha o que não está no menu.
              </BodyMd>
              <Link
                href="/fora-do-cardapio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] text-[14px] font-semibold self-start transition-colors"
                style={{ backgroundColor: C.brandGreen, color: '#00140A', ...body }}
              >
                Conhecer
              </Link>
            </article>
          </div>
        </div>
      </Section>

      <Section>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <HeadlineMd className="mb-2" style={{ color: C.onSurface }}>
            Templates prontos
          </HeadlineMd>
          <BodyMd className="mb-8 max-w-[52ch]">
            Pontos de partida já validados. A gente troca cores, marca, textos e imagens pra ficar
            com a cara do seu negócio.
          </BodyMd>

          <div className="flex flex-wrap gap-2 mb-10">
            <FilterChip href="/templates" active={!cat}>Todos</FilterChip>
            {categorias.map((c) => (
              <FilterChip
                key={c}
                href={`/templates?cat=${encodeURIComponent(c)}`}
                active={cat === c}
              >
                {c}
              </FilterChip>
            ))}
          </div>

          {filtered.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
              {filtered.map((t) => (
                <TemplateCard key={t.id} template={t} />
              ))}
            </div>
          )}

          <div className="flex items-end justify-between flex-wrap gap-3 mb-8 pt-10" style={{ borderTop: `1px solid ${C.outlineVariant}` }}>
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.2px]" style={{ ...mono, color: C.primary }}>
                Templates antigos · catálogo clássico
              </span>
              <HeadlineMd className="mt-2" style={{ color: C.onSurface }}>
                Os 17 templates do nosso acervo
              </HeadlineMd>
              <BodyMd className="mt-2 max-w-[56ch]">
                Modelos navegáveis que já foram entregues a clientes anteriores. Clique em qualquer um pra abrir a demo interativa e veja ao vivo como ficaria com a sua marca.
              </BodyMd>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(DEMO_TEMPLATES).map((d) => (
              <Link
                key={d.slug}
                href={`/exemplo/${d.slug}`}
                className="group flex flex-col rounded-[20px] overflow-hidden transition-colors"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <div
                  className="relative aspect-[16/10] overflow-hidden flex items-center justify-center"
                  style={{ backgroundColor: C.surfaceContainerLow }}
                >
                  <span
                    className="text-[13px] font-semibold uppercase tracking-[0.2px]"
                    style={{ color: C.onSurfaceVariant, ...body }}
                  >
                    {d.category}
                  </span>
                  <span className="absolute top-3 left-3">
                    <Chip>Demo navegável</Chip>
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.2px]"
                    style={{ color: C.primary, ...body }}
                  >
                    {d.category}
                  </span>
                  <h3
                    className="text-[18px] font-semibold"
                    style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
                  >
                    {d.name}
                  </h3>
                  <p className="text-[13px] leading-[20px]" style={{ color: C.onSurfaceVariant, ...body }}>
                    {d.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold" style={{ color: C.primary, ...body }}>
                    Abrir demo <Icon name="arrow_forward" style={{ fontSize: 16 }} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div
            className="mt-14 text-center py-10 rounded-[20px]"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <BodyLg className="mb-5">Quer um site 100% do zero, não um dos templates?</BodyLg>
            <PrimaryBtn href="/encomendar/personalizado">
              Encomendar personalizado
            </PrimaryBtn>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="px-4 py-2 text-[13px] rounded-full font-semibold transition-colors"
      style={{
        backgroundColor: active ? C.primary : 'transparent',
        color: active ? C.onPrimary : C.onSurfaceVariant,
        border: `1px solid ${active ? C.primary : C.outlineVariant}`,
        ...body,
      }}
    >
      {children}
    </Link>
  );
}
