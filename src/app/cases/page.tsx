import type { Metadata } from 'next';
import Link from 'next/link';
import { IframePreview } from './IframePreview';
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
  GhostBtn,
  body,
  mono,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Portfólio · Sites reais que a gente fez',
  description:
    'Portfólio de projetos reais da MarmitaCode — plataformas em produção com clientes pagantes.',
};

interface Case {
  slug: string;
  title: string;
  tagline: string;
  url: string;
  category: string;
  cliente: string;
  ano: string;
  about: string;
  problem: string;
  solution: string;
  result: string[];
  stack: string[];
  accent: string;
  features: { icon: string; label: string; desc: string }[];
  previewImage?: string;
}

const CASES: Case[] = [
  {
    slug: 'apexenem',
    title: 'ApexEnem',
    tagline: 'Plataforma inteligente para o ENEM',
    url: 'https://apexenem.com.br',
    category: 'EdTech · SaaS',
    cliente: 'Projeto próprio',
    ano: '2026',
    about:
      'Plataforma web com correção de redação por IA, simulados personalizados, questões no estilo ENEM e acompanhamento da evolução do aluno.',
    problem:
      'Alunos pré-vestibular pagam caro por correções lentas e simulados genéricos. Faltava uma ferramenta que combinasse feedback instantâneo com método adaptativo real.',
    solution:
      'Backend com IA treinada na matriz do ENEM, correção em segundos nas 5 competências, simulados que se adaptam aos erros do aluno e dashboard de evolução com gráficos.',
    result: [
      'Correção de redação em segundos vs 3-7 dias de concorrentes',
      'Plano gratuito completo para captação',
      'Demo sem cadastro na própria landing',
      'Deploy em produção com domínio próprio',
    ],
    stack: ['Next.js', 'IA custom', 'Supabase', 'Vercel', 'Tailwind'],
    accent: '#5B6CFF',
    previewImage: '/cases/apexenem.png',
    features: [
      { icon: 'target', label: 'Correção por IA', desc: 'Feedback nas 5 competências em segundos.' },
      { icon: 'bolt', label: 'Simulados adaptativos', desc: 'Prioriza seus pontos fracos.' },
      { icon: 'group', label: 'Acompanhamento', desc: 'Gráficos de evolução ao vivo.' },
      { icon: 'school', label: 'Questões inéditas', desc: 'Banco próprio no estilo ENEM.' },
    ],
  },
  {
    slug: 'agoramed',
    title: 'AgoraMed',
    tagline: 'Pronto para o plantão',
    url: 'https://andersongleryston.med.br',
    category: 'EdTech · Área de Membros',
    cliente: 'Instituição parceira',
    ano: '2026',
    about:
      'Plataforma de ensino para médicos residentes e plantonistas. Área do aluno com cursos, trilhas de aprendizagem, materiais e acompanhamento de progresso.',
    problem:
      'Médicos plantonistas precisam de atualização rápida e prática entre turnos. Plataformas genéricas não têm linguagem nem profundidade adequadas pra área médica.',
    solution:
      'Área de membros focada em UX pra uso rápido entre turnos, trilhas por especialidade, autenticação segura e identidade visual sóbria compatível com o ambiente hospitalar.',
    result: [
      'Interface limpa e séria, apropriada para profissionais',
      'Autenticação pronta pra escalar',
      'Design system coeso com acento esverdeado',
      'Deploy automático via Vercel',
    ],
    stack: ['Next.js', 'Supabase Auth', 'Tailwind', 'Vercel'],
    accent: '#2DD4BF',
    previewImage: '/cases/agoramed.webp',
    features: [
      { icon: 'medical_services', label: 'UX médica', desc: 'Pensada pro ambiente de plantão.' },
      { icon: 'group', label: 'Área do aluno', desc: 'Login seguro, cursos e progresso.' },
      { icon: 'target', label: 'Trilhas práticas', desc: 'Organizadas por especialidade.' },
      { icon: 'bolt', label: 'Acesso rápido', desc: 'Otimizado pra uso entre turnos.' },
    ],
  },
];

export default function CasesPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <div className="flex justify-center mb-6">
            <Chip tone="primary">Portfólio · sites nossos no ar</Chip>
          </div>
          <Display className="mx-auto max-w-[22ch]">
            Projetos em produção, com usuários reais.
          </Display>
          <BodyLg className="mt-6 mx-auto max-w-[56ch]">
            A gente não só desenvolve — a gente lança. São sites nossos no ar agora, com clientes
            pagantes.
          </BodyLg>
        </div>
      </Section>

      <Section tone="low">
        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-20 space-y-16">
          {CASES.map((c, i) => (
            <CaseBlock key={c.slug} caseItem={c} index={i + 1} />
          ))}
        </div>
      </Section>

      <Section tone="invert">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <HeadlineLg style={{ color: C.inverseOnSurface }} className="mb-5">
            Seu site pode ser o próximo.
          </HeadlineLg>
          <BodyLg style={{ color: '#C9CBD1' }} className="mx-auto max-w-[52ch] mb-10">
            Mesma qualidade, mesmo cuidado — do briefing ao ar.
          </BodyLg>
          <div className="flex flex-wrap gap-3 justify-center">
            <PrimaryBtn href="/planos">Ver planos</PrimaryBtn>
            <Link
              href="/encomendar/personalizado?tier=premium"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] text-[14px] font-semibold"
              style={{
                border: `1px solid rgba(245,246,248,0.24)`,
                color: C.inverseOnSurface,
                ...body,
              }}
            >
              Fazer do zero
            </Link>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

function CaseBlock({ caseItem: c, index }: { caseItem: Case; index: number }) {
  return (
    <article
      id={c.slug}
      className="relative scroll-mt-24 rounded-[20px] overflow-hidden"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <div className="p-8 md:p-10">
        <div className="flex items-start justify-between gap-6 flex-wrap mb-7">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: C.onSurfaceVariant, ...mono }}
              >
                MC-{String(index).padStart(3, '0')}
              </span>
              <span className="w-1 h-1 rounded-full" style={{ backgroundColor: C.outline }} />
              <span
                className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: c.accent, ...body }}
              >
                {c.category}
              </span>
            </div>
            <HeadlineLg style={{ color: C.onSurface }}>{c.title}</HeadlineLg>
            <BodyMd className="mt-2">{c.tagline}</BodyMd>
          </div>
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] text-[14px] font-semibold shrink-0 transition-colors"
            style={{ backgroundColor: c.accent, color: '#FFFFFF', ...body }}
          >
            Visitar site <Icon name="open_in_new" style={{ fontSize: 16 }} />
          </a>
        </div>

        <div
          className="relative rounded-[14px] overflow-hidden"
          style={{ border: `1px solid ${C.outlineVariant}`, backgroundColor: C.surfaceContainer }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2.5"
            style={{
              borderBottom: `1px solid ${C.outlineVariant}`,
              backgroundColor: C.surfaceContainerHigh,
            }}
          >
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#EF4444' }} />
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#F59E0B' }} />
            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#10B981' }} />
            <div className="flex-1 flex justify-center">
              <span
                className="px-3 py-1 rounded-full text-[12px]"
                style={{
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurfaceVariant,
                  backgroundColor: C.surfaceContainerLowest,
                  ...mono,
                }}
              >
                {c.url.replace(/^https?:\/\//, '')}
              </span>
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden" style={{ backgroundColor: C.surfaceContainerLow }}>
            {c.previewImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={c.previewImage}
                alt={`Preview ${c.title}`}
                className="absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
              />
            ) : (
              <IframePreview url={c.url} title={`Preview ${c.title}`} />
            )}
          </div>
        </div>
      </div>

      <div
        className="grid md:grid-cols-[1fr_1.3fr] gap-10 p-8 md:p-10"
        style={{ borderTop: `1px solid ${C.outlineVariant}`, backgroundColor: C.surfaceContainerLow }}
      >
        <div>
          <SmallLabel accent={c.accent}>Destaques</SmallLabel>
          <div className="mt-4 space-y-3">
            {c.features.map((f) => (
              <div
                key={f.label}
                className="flex items-start gap-3 p-4 rounded-[12px]"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <div
                  className="w-9 h-9 rounded-[10px] flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: `${c.accent}1F`,
                    color: c.accent,
                  }}
                >
                  <Icon name={f.icon} style={{ fontSize: 18 }} />
                </div>
                <div>
                  <TitleMd style={{ color: C.onSurface }}>{f.label}</TitleMd>
                  <BodyMd className="mt-1">{f.desc}</BodyMd>
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-7 pt-6 space-y-3 text-[14px]"
            style={{ borderTop: `1px solid ${C.outlineVariant}` }}
          >
            <MetaRow label="Cliente" value={c.cliente} />
            <MetaRow label="Ano" value={c.ano} mono />
            <div>
              <SmallLabel accent={C.onSurfaceVariant}>Stack</SmallLabel>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {c.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-full text-[12px]"
                    style={{
                      backgroundColor: C.surfaceContainerLowest,
                      border: `1px solid ${C.outlineVariant}`,
                      color: C.onSurface,
                      ...mono,
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <TextBlock label="Sobre o projeto" title="O que é" accent={c.accent}>
            {c.about}
          </TextBlock>
          <TextBlock label="O desafio" title="O problema" accent={c.accent}>
            {c.problem}
          </TextBlock>
          <TextBlock label="A proposta" title="A solução" accent={c.accent}>
            {c.solution}
          </TextBlock>
          <div>
            <SmallLabel accent={c.accent}>Resultados</SmallLabel>
            <ul className="mt-3 space-y-2">
              {c.result.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-3 text-[15px] leading-[24px]"
                  style={{ color: C.onSurface, ...body }}
                >
                  <Icon
                    name="check_circle"
                    style={{ fontSize: 18, color: c.accent, marginTop: 3, flexShrink: 0 }}
                  />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}

function TextBlock({
  label,
  title,
  children,
  accent,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
  accent: string;
}) {
  return (
    <div>
      <SmallLabel accent={accent}>{label}</SmallLabel>
      <TitleMd className="mt-2 mb-2" style={{ color: C.onSurface }}>
        {title}
      </TitleMd>
      <BodyMd>{children}</BodyMd>
    </div>
  );
}

function MetaRow({ label, value, mono: useMono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-3">
      <span
        className="text-[12px] font-semibold uppercase tracking-[0.2px]"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <span
        className="text-[14px] text-right"
        style={{ color: C.onSurface, ...(useMono ? mono : body) }}
      >
        {value}
      </span>
    </div>
  );
}

function SmallLabel({ accent, children }: { accent: string; children: React.ReactNode }) {
  return (
    <span
      className="text-[12px] font-semibold uppercase tracking-[0.2px]"
      style={{ color: accent, ...body }}
    >
      {children}
    </span>
  );
}
