import Link from 'next/link';
import { getTemplates } from '@/lib/data';
import { TemplateCard } from '@/components/TemplateCard';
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

          {filtered.length === 0 ? (
            <div
              className="text-center py-14 rounded-[20px]"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <BodyLg className="mb-6">Nenhum template nesta categoria ainda.</BodyLg>
              <PrimaryBtn href="/encomendar/personalizado">
                Encomendar personalizado
              </PrimaryBtn>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((t) => (
                <TemplateCard key={t.id} template={t} />
              ))}
            </div>
          )}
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
