import type { Metadata } from 'next';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
  GhostBtn,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Serviços — MarmitaCode',
  description:
    'Sites, landing pages, design responsivo, SEO e soluções mobile sob medida com acompanhamento pelo portal.',
};

const SERVICES: { icon: string; title: string; body: string }[] = [
  {
    icon: 'web',
    title: 'Desenvolvimento de sites',
    body:
      'Páginas institucionais, vitrines de serviços e landing pages estruturadas para converter visitantes em contatos.',
  },
  {
    icon: 'devices',
    title: 'Design responsivo',
    body:
      'Layouts adaptados intencionalmente para celular, tablet, notebook e desktop, sem cortes ou textos ilegíveis.',
  },
  {
    icon: 'search',
    title: 'Otimização SEO',
    body:
      'Boas práticas de estruturação semântica, títulos, metadados e desempenho para facilitar a indexação em buscadores.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile & sob medida',
    body:
      'Interfaces web mobile-first, fluxos de atendimento e soluções digitais personalizadas para necessidades específicas.',
  },
  {
    icon: 'support_agent',
    title: 'Manutenção contínua',
    body:
      'Pequenos ajustes, correções, atualização de textos e imagens, inclusos na mensalidade de R$ 47,90.',
  },
  {
    icon: 'bolt',
    title: 'Entrega rápida',
    body:
      'Do briefing ao site publicado em poucos dias. Você acompanha cada etapa no portal do cliente.',
  },
];

export default function ServicosPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl">
          <Display className="mb-6">
            Serviços de tecnologia feitos para o seu negócio vender mais.
          </Display>
          <BodyLg style={{ color: C.onSurfaceVariant }}>
            Desenvolvimento web sob medida, com clareza de escopo, acompanhamento pelo portal e
            manutenção acessível. Sem surpresas no fim do mês.
          </BodyLg>
          <div className="mt-8 flex gap-3 flex-wrap">
            <PrimaryBtn href="/planos" icon="arrow_forward">
              Ver planos
            </PrimaryBtn>
            <GhostBtn href="/contato">Falar com a gente</GhostBtn>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="p-6 rounded-[16px]"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div
                className="w-11 h-11 rounded-[12px] flex items-center justify-center mb-4"
                style={{ backgroundColor: C.primaryContainer, color: C.primary }}
              >
                <Icon name={s.icon} style={{ fontSize: 22 }} />
              </div>
              <HeadlineMd className="mb-2 !text-[20px]" style={{ color: C.onSurface }}>
                {s.title}
              </HeadlineMd>
              <BodyMd>{s.body}</BodyMd>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div
          className="p-8 md:p-10 rounded-[20px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
        >
          <div className="max-w-xl">
            <HeadlineMd className="mb-2" style={{ color: C.onSurface }}>
              Pronto pra começar?
            </HeadlineMd>
            <BodyLg>Monte seu site em dias, não meses. Setup único + mensalidade acessível.</BodyLg>
          </div>
          <PrimaryBtn href="/planos" icon="arrow_forward">
            Escolher plano
          </PrimaryBtn>
        </div>
      </Section>
    </PageShell>
  );
}
