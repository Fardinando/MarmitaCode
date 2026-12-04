import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTemplateBySlug } from '@/lib/data';
import { TIER_LABELS, type Tier } from '@/lib/types';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineMd,
  TitleMd,
  BodyLg,
  BodyMd,
  Chip,
  Icon,
  PrimaryBtn,
  body,
  mono,
} from '@/components/ui';

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = await getTemplateBySlug(slug);
  if (!template) notFound();

  const tiers = (['basico', 'intermediario', 'premium'] as Tier[])
    .map((t) => template.tiers.find((x) => x.tier === t))
    .filter(Boolean);

  const demoSrc = template.demo_url || `/exemplo/${template.slug}`;

  return (
    <PageShell>
      <Section>
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <Link
            href="/cases"
            className="text-[13px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            ← Todos os templates
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10 mb-20">
            <a
              href={demoSrc}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir demonstração de ${template.name}`}
              className="group relative aspect-[16/11] rounded-[20px] overflow-hidden block"
              style={{
                backgroundColor: C.surfaceContainerLow,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              {template.image_url ? (
                <Image
                  src={template.image_url}
                  alt={template.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center text-[14px] font-semibold uppercase tracking-[0.2px]"
                  style={{ color: C.onSurfaceVariant, ...body }}
                >
                  {template.category}
                </div>
              )}
              <div className="absolute inset-0 flex items-end p-5 pointer-events-none">
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-[13px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
                >
                  Abrir demo <Icon name="open_in_new" style={{ fontSize: 14 }} />
                </span>
              </div>
            </a>

            <div className="flex flex-col justify-center">
              <Chip tone="primary" className="self-start mb-5">
                {template.category}
              </Chip>
              <Display className="mb-5">{template.name}</Display>
              <BodyLg className="mb-8">
                {template.long_description || template.description}
              </BodyLg>

              {template.features?.length > 0 && (
                <ul className="space-y-2.5 mb-8">
                  {template.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-[14px]"
                      style={{ color: C.onSurface, ...body }}
                    >
                      <Icon name="check" style={{ fontSize: 18, color: C.primary }} /> {f}
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={demoSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-semibold w-fit"
                style={{ color: C.primary, ...body, textDecoration: 'underline' }}
              >
                Ver demonstração <Icon name="open_in_new" style={{ fontSize: 14 }} />
              </a>
            </div>
          </div>

          <HeadlineMd className="mb-3" style={{ color: C.onSurface }}>
            Escolha seu plano
          </HeadlineMd>
          <BodyLg className="mb-10 max-w-[56ch]">
            Do básico ao 100% sob medida. Todos os planos incluem a mensalidade de manutenção.
          </BodyLg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {tiers.map((tier) => {
              const highlight = tier!.tier === 'premium';
              return (
                <div
                  key={tier!.id}
                  className="flex flex-col p-7 rounded-[20px]"
                  style={{
                    backgroundColor: highlight ? C.brandCream : C.surfaceContainerLowest,
                    border: `${highlight ? '2px' : '1px'} solid ${
                      highlight ? C.primary : C.outlineVariant
                    }`,
                  }}
                >
                  <Chip tone={highlight ? 'primary' : 'default'} className="self-start mb-4">
                    {TIER_LABELS[tier!.tier]}
                  </Chip>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-[14px] font-semibold" style={{ color: C.onSurfaceVariant, ...body }}>
                      R$
                    </span>
                    <span
                      className="text-[40px] font-semibold tabular-nums"
                      style={{
                        color: highlight ? C.primary : C.onSurface,
                        ...mono,
                      }}
                    >
                      {Number(tier!.setup_price).toFixed(0)}
                    </span>
                  </div>
                  <span
                    className="text-[12px] font-semibold uppercase tracking-[0.2px] mb-5"
                    style={{ color: C.onSurfaceVariant, ...body }}
                  >
                    setup único
                  </span>

                  <div
                    className="p-3 rounded-[10px] mb-6"
                    style={{
                      backgroundColor: C.surfaceContainerLow,
                      border: `1px solid ${C.outlineVariant}`,
                    }}
                  >
                    <span
                      className="block text-[11px] font-semibold uppercase tracking-[0.2px] mb-1"
                      style={{ color: C.primary, ...body }}
                    >
                      Mensalidade
                    </span>
                    <span
                      className="text-[22px] font-semibold"
                      style={{ color: C.primary, ...mono }}
                    >
                      R${Number(tier!.monthly_price).toFixed(0)}
                      <span className="text-[13px] font-semibold ml-1" style={body}>
                        /mês
                      </span>
                    </span>
                  </div>

                  {tier!.features?.length > 0 && (
                    <ul className="space-y-2.5 mb-7 flex-1">
                      {tier!.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-[13px]"
                          style={{ color: C.onSurface, ...body }}
                        >
                          <Icon name="check" style={{ fontSize: 16, color: C.primary, marginTop: 2, flexShrink: 0 }} />{' '}
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={`/encomendar/${template.slug}?tier=${tier!.tier}`}
                    className="w-full py-3 text-center text-[14px] font-semibold rounded-[10px]"
                    style={{
                      backgroundColor: highlight ? C.primary : C.surfaceContainerHigh,
                      color: highlight ? C.onPrimary : C.onSurface,
                      ...body,
                    }}
                  >
                    Encomendar
                  </Link>
                </div>
              );
            })}
          </div>

          <div
            className="mt-14 p-8 md:p-10 rounded-[20px] text-center"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <TitleMd className="mb-3 !text-[20px] md:!text-[22px]" style={{ color: C.onSurface }}>
              Quer algo 100% do zero?
            </TitleMd>
            <BodyMd className="mb-6 mx-auto max-w-[52ch]">
              Podemos criar um site totalmente personalizado, do jeitinho que você pedir.
            </BodyMd>
            <PrimaryBtn href="/encomendar/personalizado?tier=personalizado">
              Encomendar personalizado
            </PrimaryBtn>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
