import Link from 'next/link';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineLg,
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

export const metadata = {
  title: 'Planos',
  description:
    'Feijão com Arroz, Prato Feito ou À la Carte. Escolha o nível de personalização do seu site MarmitaCode.',
};

const PLANS = [
  {
    key: 'basico',
    name: 'Feijão com Arroz',
    tagline: 'o básico bem feito',
    setup: '97',
    monthly: 'R$ 47,90/mês',
    desc:
      'Pegue um dos nossos templates prontos e troque o visual: cores, marca, fontes e textos. Simples, rápido e suficiente pra quem precisa estar no ar sem demora.',
    features: [
      'Template do catálogo MarmitaCode',
      'Troca de logomarca e cores',
      'Fontes e textos personalizados',
      'Publicação e domínio opcionais',
    ],
    highlight: false,
    cta: { label: 'Ver templates', href: '/templates' },
  },
  {
    key: 'intermediario',
    name: 'Prato Feito',
    tagline: 'a marmita turbinada',
    setup: '197',
    monthly: 'R$ 47,90/mês',
    desc:
      'Template com liberdade pra mudar o fluxo, adicionar ou tirar funcionalidades e ajustar seções. Ainda é marmita — só que com acompanhamento.',
    features: [
      'Tudo do Feijão com Arroz',
      'Mudanças no fluxo do site',
      'Adicionar ou remover funcionalidades',
      'Reordenação de seções',
      'Animações personalizadas',
    ],
    highlight: true,
    cta: { label: 'Começar com Prato Feito', href: '/cases' },
  },
  {
    key: 'premium',
    name: 'À la Carte',
    tagline: 'pedido do chef',
    setup: '397',
    monthly: 'a partir de R$ 47,90/mês*',
    desc:
      'Site 100% personalizado, desenvolvido do zero a partir do seu briefing. Nada de template — você descreve e a gente cozinha exclusivo.',
    features: [
      'Projeto do zero, sob medida',
      'Áreas pensadas pelo seu briefing',
      'Design exclusivo',
      'Lógica frontend sob medida',
      'Prioridade na entrega',
    ],
    highlight: false,
    cta: { label: 'Quero do zero', href: '/encomendar/personalizado?tier=personalizado' },
  },
];

export default function PlanosPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="flex justify-center mb-6">
            <Chip tone="primary">O cardápio · taxa inicial + mensalidade pré-paga</Chip>
          </div>
          <Display className="text-center mx-auto max-w-[22ch]">
            Escolha o nível de personalização do seu site.
          </Display>
          <BodyLg className="mt-6 text-center mx-auto max-w-[56ch]">
            Taxa de setup única + mensalidade fixa de manutenção. A mensalidade cobre o site no ar,
            backups e as pequenas edições do dia a dia.
          </BodyLg>
        </div>
      </Section>

      <Section tone="low">
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-16 md:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((p) => (
              <div
                key={p.key}
                className="flex flex-col rounded-[20px] p-8"
                style={{
                  backgroundColor: p.highlight ? C.brandCream : C.surfaceContainerLowest,
                  border: `${p.highlight ? '2px' : '1px'} solid ${p.highlight ? C.primary : C.outlineVariant}`,
                }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                    style={{ color: C.onSurfaceVariant, ...body }}
                  >
                    {p.tagline}
                  </span>
                  {p.highlight && <Chip tone="primary">Mais escolhido</Chip>}
                </div>

                <HeadlineMd className="mb-5" style={{ color: C.onSurface }}>
                  {p.name}
                </HeadlineMd>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="text-[14px] font-semibold"
                      style={{ color: C.onSurfaceVariant, ...body }}
                    >
                      R$
                    </span>
                    <span
                      className="text-[48px] leading-[1] font-semibold"
                      style={{
                        color: p.highlight ? C.primary : C.onSurface,
                        ...mono,
                      }}
                    >
                      {p.setup}
                    </span>
                  </div>
                  <div
                    className="text-[13px] mt-2"
                    style={{ color: C.onSurfaceVariant, ...body }}
                  >
                    setup único · {p.monthly}
                  </div>
                </div>

                <BodyMd className="mb-8 flex-1">{p.desc}</BodyMd>

                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-[14px]"
                      style={{ color: C.onSurface, ...body }}
                    >
                      <Icon
                        name="check"
                        style={{
                          fontSize: 16,
                          color: C.primary,
                          marginTop: 3,
                          flexShrink: 0,
                        }}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={p.cta.href}
                  className="w-full py-3.5 text-center text-[14px] font-semibold rounded-[10px] transition-colors"
                  style={{
                    backgroundColor: p.highlight ? C.primary : C.surfaceContainerHigh,
                    color: p.highlight ? C.onPrimary : C.onSurface,
                    ...body,
                  }}
                >
                  {p.cta.label}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div
          className="max-w-4xl mx-auto px-4 md:px-6 py-14 md:py-16"
        >
          <div
            className="rounded-[20px] p-8 md:p-10"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: C.infoContainer, color: C.onInfoContainer }}
              >
                <Icon name="info" style={{ fontSize: 20 }} />
              </div>
              <div>
                <HeadlineMd className="mb-4" style={{ color: C.onSurface }}>
                  O que está incluso na mensalidade
                </HeadlineMd>
                <BodyMd className="mb-4">
                  A mensalidade de <strong style={{ color: C.onSurface }}>R$ 47,90</strong> cobre a
                  mão de obra pra manter o site no ar: hospedagem básica, pequenos ajustes,
                  publicação de novas versões e manutenção corretiva.
                </BodyMd>
                <BodyMd className="mb-3">Funcionalidades extras aumentam o mensal, por exemplo:</BodyMd>
                <ul className="list-disc pl-5 space-y-1 text-[14px] leading-[22px]" style={{ color: C.onSurfaceVariant, ...body }}>
                  <li>Banco de dados (login, cadastro de usuários, pedidos)</li>
                  <li>Hospedagem de vídeos ou mídia pesada</li>
                  <li>Integrações com APIs pagas</li>
                  <li>Serviços adicionais sob demanda</li>
                </ul>
                <p className="text-[13px] mt-5 italic" style={{ color: C.onSurfaceVariant, ...body }}>
                  * No plano À la Carte, por ser personalizado, a mensalidade pode variar conforme
                  as funcionalidades contratadas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="invert">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <HeadlineLg style={{ color: C.inverseOnSurface }} className="mb-5">
            Pronto pra encomendar seu site?
          </HeadlineLg>
          <BodyLg style={{ color: '#C9CBD1' }} className="mx-auto max-w-[52ch] mb-10">
            A gente cuida de tudo: briefing, design, publicação e manutenção. Você acompanha pelo
            portal do cliente.
          </BodyLg>
          <div className="flex flex-wrap gap-3 justify-center">
            <PrimaryBtn href="/orcamento">Solicitar orçamento</PrimaryBtn>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] text-[14px] font-semibold transition-colors"
              style={{
                border: `1px solid rgba(245,246,248,0.24)`,
                color: C.inverseOnSurface,
                ...body,
              }}
            >
              Ver portfólio
            </Link>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
