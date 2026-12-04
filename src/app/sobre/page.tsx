import type { Metadata } from 'next';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineMd,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Sobre — MarmitaCode',
  description: 'Quem somos, missão, visão e valores da MarmitaCode.',
};

const PILLARS: { label: string; title: string; body: string }[] = [
  {
    label: 'Missão',
    title: 'Democratizar o acesso à presença digital',
    body:
      'Levar sites profissionais pra pequenos negócios com preço justo, prazo curto e atendimento humano.',
  },
  {
    label: 'Visão',
    title: 'Ser a parceira digital de referência',
    body:
      'Ser a primeira escolha de quem precisa estar online com clareza, previsibilidade e suporte continuado.',
  },
  {
    label: 'Valores',
    title: 'Honestidade, cuidado e entrega',
    body:
      'Escopo claro, preço fixo, respeito ao tempo do cliente e um padrão de qualidade que não negociamos.',
  },
];

export default function SobrePage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl">
          <Display className="mb-6">
            Tecnologia preparada com cuidado para pequenos negócios.
          </Display>
          <BodyLg style={{ color: C.onSurfaceVariant }}>
            A MarmitaCode nasceu da ideia de que ter um site de qualidade não precisa ser caro,
            demorado nem confuso. Entregamos como quem entrega um prato feito: quentinho, na
            medida, no horário combinado.
          </BodyLg>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-3 gap-5">
          {PILLARS.map((p) => (
            <div
              key={p.label}
              className="p-6 rounded-[16px]"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <span
                className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
                style={{ color: C.primary }}
              >
                {p.label}
              </span>
              <TitleMd className="mb-3" style={{ color: C.onSurface }}>
                {p.title}
              </TitleMd>
              <BodyMd>{p.body}</BodyMd>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div
          className="p-8 md:p-12 rounded-[20px]"
          style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
        >
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2px] mb-4"
              style={{ color: C.brandCaramel }}
            >
              <Icon name="restaurant" style={{ fontSize: 16 }} /> Nossa filosofia
            </span>
            <HeadlineMd className="mb-4" style={{ color: C.inverseOnSurface }}>
              &ldquo;Solução entregue quentinha.&rdquo;
            </HeadlineMd>
            <BodyLg style={{ color: 'rgba(245,246,248,0.78)' }}>
              A gente trata cada projeto como uma marmita bem feita: ingredientes bons, porção
              certa, chega na hora e no estado em que deveria chegar. Não existe projeto pequeno
              demais pra receber atenção, nem grande demais pra fugir da nossa clareza.
            </BodyLg>
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="max-w-xl">
            <HeadlineMd className="mb-2" style={{ color: C.onSurface }}>
              Quer começar o seu?
            </HeadlineMd>
            <BodyLg>Escolha um plano, preencha o briefing e seu site entra na pauta.</BodyLg>
          </div>
          <PrimaryBtn href="/planos" icon="arrow_forward">
            Ver planos
          </PrimaryBtn>
        </div>
      </Section>
    </PageShell>
  );
}
