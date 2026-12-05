import Link from 'next/link';
import {
  C,
  body,
  mono,
  display,
  PageShell,
  Section,
  Display,
  HeadlineLg,
  HeadlineMd,
  TitleMd,
  BodyLg,
  BodyMd,
  PrimaryBtn,
  SecondaryBtn,
  GhostBtn,
  Icon,
  Chip,
} from '@/components/ui';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';
import { Reveal, Stagger, StaggerItem, Float, HoverLift } from '@/components/Reveal';

const SERVICOS = [
  {
    icon: 'web',
    title: 'Desenvolvimento de sites',
    desc: 'Páginas institucionais, landing pages e vitrines digitais estruturadas para apresentar seus produtos e gerar contatos.',
  },
  {
    icon: 'search',
    title: 'Otimização SEO',
    desc: 'Estrutura semântica, carregamento rápido e boas práticas para ajudar seu site a ser encontrado nos buscadores.',
  },
  {
    icon: 'devices',
    title: 'Experiência mobile',
    desc: 'Interfaces planejadas para celulares, tablets e computadores, garantindo leitura confortável em qualquer tela.',
  },
  {
    icon: 'tune',
    title: 'Soluções sob medida',
    desc: 'Fluxos, formulários e integrações pensados conforme a rotina específica de cada empresa atendida.',
  },
];

const ETAPAS = [
  { n: 1, title: 'Escolha seu plano', desc: 'Selecione a opção ideal para o momento do seu negócio.' },
  { n: 2, title: 'Conte sobre seu negócio', desc: 'Envie informações, referências, logotipo e textos pelo portal.' },
  { n: 3, title: 'Acompanhe o desenvolvimento', desc: 'Veja o avanço em tempo real na linha do tempo do projeto.' },
  { n: 4, title: 'Revise e aprove', desc: 'Teste a prévia em desktop e celular e registre sua aprovação.' },
  { n: 5, title: 'Publique seu site', desc: 'Após a aprovação final, seu site entra no ar pronto para vender.' },
];

const PLANOS = [
  {
    nome: 'Feijão com Arroz',
    inicial: '97,00',
    bullets: ['Template do catálogo', 'Troca de marca, cores e textos', 'Integração WhatsApp'],
  },
  {
    nome: 'Prato Feito',
    inicial: '197,00',
    destaque: true,
    bullets: ['Tudo do Feijão com Arroz', 'Fluxos e seções personalizados', '1 mês de ajustes ilimitados'],
  },
  {
    nome: 'À la carte',
    inicial: '397,00',
    bullets: ['100% personalizado, do zero', 'Design exclusivo pelo seu prompt', '3 meses de ajustes ilimitados'],
  },
];

const DIFERENCIAIS = [
  {
    icon: 'visibility',
    title: 'Transparência em cada etapa',
    desc: 'Acompanhe o progresso, envie arquivos e aprove o site antes da publicação pelo portal.',
  },
  {
    icon: 'payments',
    title: 'Sem cobranças surpresa',
    desc: 'Renovação mensal manual e pré-paga via Mercado Pago, com controle total no seu painel.',
  },
  {
    icon: 'support_agent',
    title: 'Suporte organizado',
    desc: 'Solicitações de ajustes e chamados registrados com histórico claro de atendimento.',
  },
];

const PORTFOLIO = [
  {
    slug: 'apexenem',
    tag: 'Educação',
    nome: 'ApexEnem',
    desc: 'Plataforma para o ENEM com correção de redação por IA e simulados adaptativos.',
    accent: C.brandCaramel,
  },
  {
    slug: 'agoramed',
    tag: 'Saúde',
    nome: 'AgoraMed',
    desc: 'Área de membros para médico residente: trilhas, cursos e UX pensada pra plantão.',
    accent: C.brandGreen,
  },
  {
    slug: 'restaurante-exemplo',
    tag: 'Alimentação',
    nome: 'Restaurante Exemplo',
    desc: 'Site institucional com cardápio digital e canal direto para reservas.',
    accent: C.brandOrange,
  },
];

export default function Home() {
  return (
    <PageShell>
      <WhatsAppWidget />

      {/* HERO */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundColor: C.inverseSurface,
          color: C.inverseOnSurface,
          borderBottom: `1px solid ${C.outline}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Stagger className="lg:col-span-6 flex flex-col gap-6" gap={0.12}>
            <StaggerItem
              className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full"
              style={{
                backgroundColor: C.surfaceContainerHigh,
                color: C.onSurface,
                boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: C.brandOrange }}
              />
              <span className="text-[12px] font-semibold tracking-[0.2px]" style={body}>
                Solução entregue quentinha. • Sites que vendem.
              </span>
            </StaggerItem>

            <StaggerItem>
              <Display className="text-pretty">
                <span style={{ color: C.inverseOnSurface }}>
                  Seu negócio merece um site profissional.
                </span>
              </Display>
            </StaggerItem>

            <StaggerItem>
              <p
                className="text-[16px] leading-[26px] max-w-prose text-pretty"
                style={{ ...body, color: '#C9CBD1' }}
              >
                Desenvolvemos sites modernos, personalizados e preparados para
                ajudar seu negócio a crescer — com contratação inicial transparente
                e manutenção mensal acessível.
              </p>
            </StaggerItem>

            <StaggerItem className="flex flex-wrap items-center gap-3 pt-1">
              <SecondaryBtn href="#planos" icon="arrow_forward">
                Conhecer nossos planos
              </SecondaryBtn>
              <GhostBtn href="/orcamento" invert>
                Solicitar orçamento
              </GhostBtn>
            </StaggerItem>
          </Stagger>

          <Reveal className="lg:col-span-6 relative" delay={0.2} y={32}>
            <Float amount={6} duration={5}>
              <div
                className="rounded-[16px] overflow-hidden"
                style={{
                  border: `1px solid ${C.outline}`,
                  backgroundColor: '#0E0F13',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                }}
              >
                <HeroMockup />
              </div>
            </Float>

            {/* Card flutuante — status */}
            <div
              className="hidden md:flex items-center gap-3 rounded-[12px] px-4 py-3 absolute -bottom-5 -left-4"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                color: C.onSurface,
                border: `1px solid ${C.outlineVariant}`,
                boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
              }}
            >
              <div
                className="w-9 h-9 rounded-[8px] flex items-center justify-center"
                style={{ backgroundColor: C.successContainer, color: C.onSuccessContainer }}
              >
                <Icon name="verified" style={{ fontSize: 20 }} />
              </div>
              <div>
                <span
                  className="block text-[14px] font-semibold"
                  style={{ ...body, color: C.onSurface }}
                >
                  MC-001 • Site publicado
                </span>
                <span
                  className="text-[12px]"
                  style={{ ...body, color: C.onSurfaceVariant }}
                >
                  Renovação mensal via Pix
                </span>
              </div>
            </div>

            {/* Card flutuante — preço */}
            <div
              className="hidden md:flex items-center gap-2.5 rounded-[12px] px-4 py-2.5 absolute -top-4 -right-3"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                color: C.onSurface,
                border: `1px solid ${C.outlineVariant}`,
                boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
              }}
            >
              <Icon name="bolt" style={{ fontSize: 20, color: C.primary }} />
              <span className="text-[12px] font-semibold tabular-nums" style={mono}>
                A partir de R$ 97,00
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEMA & SOLUÇÃO */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <article
            className="rounded-[12px] p-6 md:p-8 flex flex-col gap-3"
            style={{
              backgroundColor: C.surfaceContainerLow,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <Icon name="storefront" style={{ fontSize: 28, color: C.primary }} />
            <HeadlineMd>
              Por que sua empresa precisa estar bem posicionada online
            </HeadlineMd>
            <BodyMd className="text-pretty">
              Pequenos negócios perdem clientes todos os dias quando dependem
              apenas de redes sociais ou exibem páginas lentas e desatualizadas.
              Sem um endereço próprio e profissional, sua marca transmite menos
              confiança na hora da decisão.
            </BodyMd>
          </article>

          <article
            className="rounded-[12px] p-6 md:p-8 flex flex-col gap-3"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
              boxShadow: '0 1px 2px rgba(11,12,14,0.04)',
            }}
          >
            <Icon name="layers" style={{ fontSize: 28, color: C.brandGreen }} />
            <HeadlineMd>
              O modelo Website as a Service da Marmita Code
            </HeadlineMd>
            <BodyMd className="text-pretty">
              Você contrata seu site com uma taxa inicial única de implantação e
              mantém tudo ativo por uma mensalidade pré-paga fixa de{' '}
              <span
                className="font-semibold tabular-nums"
                style={{ ...mono, color: C.onSurface }}
              >
                R$ 47,90
              </span>{' '}
              — com acompanhamento transparente direto pelo portal do cliente.
            </BodyMd>
          </article>
        </div>
      </Section>

      {/* SERVIÇOS */}
      <Section id="servicos" tone="low" divider>
        <div className="flex flex-col gap-10">
          <Reveal className="max-w-2xl flex flex-col gap-2">
            <HeadlineLg>Serviços preparados para o seu negócio</HeadlineLg>
            <BodyLg>
              Tecnologia prática, design sob medida e foco em resultados reais.
            </BodyLg>
          </Reveal>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SERVICOS.map((s) => (
              <StaggerItem key={s.title}>
                <HoverLift
                  className="rounded-[12px] p-6 flex flex-col gap-3 h-full"
                  style={{
                    backgroundColor: C.surfaceContainerLowest,
                    border: `1px solid ${C.outlineVariant}`,
                  }}
                >
                  <Icon name={s.icon} style={{ fontSize: 28, color: C.primary }} />
                  <TitleMd>{s.title}</TitleMd>
                  <BodyMd>{s.desc}</BodyMd>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* COMO FUNCIONA */}
      <Section id="como-funciona">
        <div className="flex flex-col gap-10">
          <Reveal className="max-w-2xl flex flex-col gap-2">
            <HeadlineLg>Como funciona</HeadlineLg>
            <BodyLg>
              Do pedido à publicação, você acompanha cada etapa pelo portal.
            </BodyLg>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-5 gap-4" gap={0.06}>
            {ETAPAS.map((e) => (
              <StaggerItem
                key={e.n}
                className="rounded-[12px] p-4 flex flex-col gap-2"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <span
                  className="text-[12px] font-semibold"
                  style={{ ...mono, color: C.primary }}
                >
                  Etapa {e.n}
                </span>
                <h3
                  className="text-[14px] font-semibold"
                  style={{ ...body, color: C.onSurface }}
                >
                  {e.title}
                </h3>
                <p
                  className="text-[12px] leading-[18px] text-balance"
                  style={{ ...body, color: C.onSurfaceVariant }}
                >
                  {e.desc}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* PORTFÓLIO */}
      <Section id="portfolio" tone="low" divider>
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <HeadlineLg>Portfólio em destaque</HeadlineLg>
              <BodyLg>Projetos reais e demonstrações para ilustrar possibilidades.</BodyLg>
            </div>
            <Link
              href="/cases"
              className="text-[14px] font-semibold hover:underline"
              style={{ ...body, color: C.primary }}
            >
              Ver todos os projetos →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PORTFOLIO.map((p) => (
              <article
                key={p.slug}
                className="rounded-[12px] overflow-hidden flex flex-col"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <PortfolioThumb nome={p.nome} accent={p.accent} />
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <Chip>{p.tag} • Caso</Chip>
                    <h3
                      className="text-[18px] font-semibold"
                      style={{ ...body, color: C.onSurface }}
                    >
                      {p.nome}
                    </h3>
                    <BodyMd>{p.desc}</BodyMd>
                  </div>
                  <Link
                    href={`/cases#${p.slug}`}
                    className="text-[14px] font-semibold inline-flex items-center gap-1"
                    style={{ ...body, color: C.primary }}
                  >
                    Ver projeto
                    <Icon name="arrow_forward" style={{ fontSize: 16 }} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* PLANOS */}
      <Section id="planos">
        <div className="flex flex-col gap-10">
          <div className="max-w-2xl flex flex-col gap-2">
            <HeadlineLg>Planos transparentes</HeadlineLg>
            <BodyLg>
              Pagamento inicial único de contratação (não somado à primeira
              mensalidade). Renovações mensais pré-pagas de{' '}
              <span className="font-semibold tabular-nums" style={{ ...mono, color: C.onSurface }}>
                R$ 47,90
              </span>
              .
            </BodyLg>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PLANOS.map((p) => (
              <article
                key={p.nome}
                className="rounded-[12px] p-6 flex flex-col justify-between gap-6"
                style={{
                  backgroundColor: p.destaque ? C.brandCream : C.surfaceContainerLowest,
                  border: p.destaque
                    ? `2px solid ${C.primary}`
                    : `1px solid ${C.outlineVariant}`,
                  boxShadow: p.destaque ? '0 8px 24px rgba(184,75,0,0.1)' : undefined,
                }}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-2">
                    <HeadlineMd>{p.nome}</HeadlineMd>
                    {p.destaque && <Chip tone="primary">Mais escolhido</Chip>}
                  </div>
                  <div
                    className="flex flex-col gap-1 pt-3"
                    style={{ borderTop: `1px solid ${C.outlineVariant}` }}
                  >
                    <span
                      className="text-[12px] font-semibold"
                      style={{ ...body, color: C.onSurfaceVariant }}
                    >
                      Pagamento inicial
                    </span>
                    <span
                      className="text-[30px] leading-none tabular-nums"
                      style={{ ...mono, color: C.onSurface }}
                    >
                      R$ {p.inicial}
                    </span>
                    <span
                      className="text-[12px] leading-[18px] mt-1"
                      style={{ ...body, color: C.onSurfaceVariant }}
                    >
                      Renovação mensal:{' '}
                      <strong
                        className="font-semibold tabular-nums"
                        style={{ ...mono, color: C.onSurface }}
                      >
                        R$ 47,90
                      </strong>
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2 pt-2">
                    {p.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-[14px] leading-[22px]"
                        style={{ ...body, color: C.onSurface }}
                      >
                        <Icon
                          name="check"
                          style={{ fontSize: 18, color: C.brandGreen, marginTop: 2 }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {p.destaque ? (
                  <PrimaryBtn href="/planos">Selecionar plano</PrimaryBtn>
                ) : (
                  <GhostBtn href="/planos">Selecionar plano</GhostBtn>
                )}
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* DIFERENCIAIS */}
      <Section id="sobre" tone="low" divider>
        <div className="flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIFERENCIAIS.map((d) => (
              <div key={d.title} className="flex flex-col gap-2">
                <Icon name={d.icon} style={{ fontSize: 28, color: C.primary }} />
                <TitleMd>{d.title}</TitleMd>
                <BodyMd>{d.desc}</BodyMd>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA FINAL */}
      <Section>
        <div
          className="rounded-[16px] p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{
            backgroundColor: C.inverseSurface,
            color: C.inverseOnSurface,
          }}
        >
          <div className="flex flex-col gap-2 max-w-xl">
            <h2
              className="text-[24px] leading-[30px] md:text-[30px] md:leading-[36px]"
              style={{ ...display, color: C.inverseOnSurface }}
            >
              Pronto para colocar seu site no ar?
            </h2>
            <p className="text-[14px] leading-[22px]" style={{ ...body, color: '#C9CBD1' }}>
              Me conta sobre seu negócio e eu te retorno com um orçamento claro
              em até 1 dia útil.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SecondaryBtn href="/orcamento" icon="arrow_forward">
              Solicitar orçamento
            </SecondaryBtn>
            <GhostBtn href="/contato" invert>
              Falar primeiro
            </GhostBtn>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

/* ──────────────────────────────────────────────────────────────
   PortfolioThumb — SVG placeholder sem dependencia externa
   ────────────────────────────────────────────────────────────── */
function PortfolioThumb({ nome, accent }: { nome: string; accent: string }) {
  const iniciais = nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <svg
      viewBox="0 0 320 180"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-52"
      role="img"
      aria-label={`Prévia visual do projeto ${nome}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`g-${iniciais}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.22" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={C.brandCream} />
      <rect width="320" height="180" fill={`url(#g-${iniciais})`} />
      <rect x="20" y="20" width="60" height="8" rx="2" fill={C.outlineVariant} />
      <rect x="20" y="36" width="140" height="18" rx="4" fill={C.inverseSurface} />
      <rect x="20" y="72" width="280" height="4" rx="2" fill={C.outlineVariant} />
      <rect x="20" y="86" width="240" height="4" rx="2" fill={C.outlineVariant} />
      <rect x="20" y="100" width="180" height="4" rx="2" fill={C.outlineVariant} />
      <circle cx="270" cy="128" r="28" fill={accent} opacity="0.9" />
      <text
        x="270"
        y="134"
        textAnchor="middle"
        fill={C.inverseSurface}
        fontFamily="sans-serif"
        fontSize="20"
        fontWeight="700"
      >
        {iniciais}
      </text>
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────
   HERO MOCKUP — SVG "dashboard" simulado em vez de imagem externa
   ────────────────────────────────────────────────────────────── */
function HeroMockup() {
  return (
    <svg
      viewBox="0 0 640 400"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-72 md:h-96"
      role="img"
      aria-label="Dashboard de projeto Marmita Code"
    >
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#141620" />
          <stop offset="100%" stopColor="#0A0B10" />
        </linearGradient>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#bgGrad)" />

      {/* window chrome */}
      <circle cx="26" cy="22" r="5" fill="#FF5F57" />
      <circle cx="46" cy="22" r="5" fill="#FEBC2E" />
      <circle cx="66" cy="22" r="5" fill="#28C840" />
      <rect x="110" y="12" width="420" height="20" rx="10" fill="#20232D" />
      <text x="320" y="26" textAnchor="middle" fill="#9A9DA5" fontFamily="monospace" fontSize="10">
        marmitacode.dev.br/portal
      </text>

      {/* sidebar */}
      <rect x="0" y="48" width="140" height="352" fill="#11131A" />
      <rect x="16" y="68" width="108" height="10" rx="2" fill="#FF7A00" />
      <rect x="16" y="96" width="80" height="8" rx="2" fill="#2A2D38" />
      <rect x="16" y="116" width="92" height="8" rx="2" fill="#2A2D38" />
      <rect x="16" y="136" width="70" height="8" rx="2" fill="#2A2D38" />
      <rect x="16" y="156" width="88" height="8" rx="2" fill="#2A2D38" />

      {/* main cards */}
      <rect x="160" y="68" width="200" height="90" rx="10" fill="#1A1D28" stroke="#2A2D38" />
      <text x="176" y="94" fill="#9A9DA5" fontFamily="monospace" fontSize="10">MC-001</text>
      <text x="176" y="122" fill="#F5F6F8" fontFamily="sans-serif" fontSize="18" fontWeight="600">
        Barbearia do Zé
      </text>
      <rect x="176" y="134" width="60" height="16" rx="8" fill="#17331B" />
      <text x="206" y="146" textAnchor="middle" fill="#8BE89A" fontFamily="sans-serif" fontSize="10" fontWeight="600">
        Publicado
      </text>

      <rect x="380" y="68" width="240" height="90" rx="10" fill="#1A1D28" stroke="#2A2D38" />
      <text x="396" y="94" fill="#9A9DA5" fontFamily="monospace" fontSize="10">MENSALIDADE</text>
      <text x="396" y="124" fill="#F5F6F8" fontFamily="monospace" fontSize="22" fontWeight="600">
        R$ 47,90
      </text>
      <text x="396" y="146" fill="#9A9DA5" fontFamily="sans-serif" fontSize="11">vence em 12 dias</text>

      {/* chart card */}
      <rect x="160" y="178" width="460" height="200" rx="10" fill="#1A1D28" stroke="#2A2D38" />
      <text x="176" y="204" fill="#F5F6F8" fontFamily="sans-serif" fontSize="14" fontWeight="600">
        Visitas · últimos 30 dias
      </text>
      <text x="176" y="222" fill="#9A9DA5" fontFamily="sans-serif" fontSize="11">
        4.218 visitantes únicos
      </text>

      {/* chart area */}
      <path
        d="M 176 340 L 220 310 L 260 318 L 300 280 L 340 290 L 380 240 L 420 258 L 460 210 L 500 220 L 540 180 L 580 200 L 600 174 L 600 360 L 176 360 Z"
        fill="url(#chartGrad)"
      />
      <path
        d="M 176 340 L 220 310 L 260 318 L 300 280 L 340 290 L 380 240 L 420 258 L 460 210 L 500 220 L 540 180 L 580 200 L 600 174"
        fill="none"
        stroke="#FF7A00"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx="600" cy="174" r="4" fill="#FFB800" />
    </svg>
  );
}
