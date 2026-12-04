import type { Metadata } from 'next';
import {
  C,
  PageShell,
  Section,
  Display,
  TitleMd,
  BodyLg,
  BodyMd,
  PrimaryBtn,
  GhostBtn,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Perguntas frequentes — MarmitaCode',
  description:
    'Respostas sobre contratação, renovação, verificação Pix, prazos e manutenção dos sites MarmitaCode.',
};

type QA = { q: string; a: string };

const FAQ: { group: string; items: QA[] }[] = [
  {
    group: 'Contratação e preços',
    items: [
      {
        q: 'Vocês cobram mensalidade logo no primeiro mês?',
        a: 'Não. Você paga apenas o valor inicial do plano escolhido (Feijão com Arroz, Prato Feito ou À la Carte). As renovações mensais posteriores são pré-pagas e custam R$ 47,90.',
      },
      {
        q: 'Posso cancelar quando quiser?',
        a: 'Sim. O serviço é pré-pago — se você não quiser renovar, basta não iniciar o próximo ciclo. Seu site fica ativo até o fim do período já pago.',
      },
      {
        q: 'Vocês fazem débito automático?',
        a: 'Não. A renovação é iniciada manualmente por você no Portal do Cliente. Não fazemos débito automático sem sua ação.',
      },
    ],
  },
  {
    group: 'Pagamento e renovação',
    items: [
      {
        q: 'Fiz o Pix e não confirmou, e agora?',
        a: 'Volte à tela de verificação no portal e clique em "Já fiz o pagamento" para solicitar a confirmação real junto ao gateway. Em geral leva poucos minutos.',
      },
      {
        q: 'O que acontece se eu atrasar a renovação?',
        a: 'Se a renovação vencer, seu site permanece ativo por 7 dias enquanto enviamos lembretes por WhatsApp, e-mail ou Instagram. Depois, o site é suspenso até a renovação.',
      },
      {
        q: 'Posso trocar de plano depois?',
        a: 'Pode. Entre em contato com a gente e ajustamos o escopo. Em geral o upgrade entra na próxima renovação.',
      },
    ],
  },
  {
    group: 'Produção e manutenção',
    items: [
      {
        q: 'Quanto tempo leva para o site ficar pronto?',
        a: 'Depende do plano e da sua rapidez em enviar os textos e imagens. Em média, 3 a 10 dias úteis após o briefing completo.',
      },
      {
        q: 'A manutenção está incluída?',
        a: 'Sim. Pequenos ajustes (texto, preço, foto, link) estão na mensalidade. Funcionalidades novas podem exigir orçamento à parte.',
      },
      {
        q: 'O domínio e a hospedagem estão incluídos?',
        a: 'A hospedagem básica está inclusa na mensalidade. Domínio próprio (.com.br, .com etc.) pode ser conectado — temos um tutorial dedicado em /tutorial/dominio-proprio.',
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl">
          <Display className="mb-6">Perguntas frequentes</Display>
          <BodyLg style={{ color: C.onSurfaceVariant }}>
            Respostas diretas sobre contratação inicial, renovação mensal pré-paga, verificação
            Pix e prazos.
          </BodyLg>
        </div>
      </Section>

      {FAQ.map((group) => (
        <Section key={group.group}>
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-4"
            style={{ color: C.primary }}
          >
            {group.group}
          </span>
          <div className="space-y-3">
            {group.items.map((item) => (
              <details
                key={item.q}
                className="group rounded-[14px] p-5 transition-colors"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <summary
                  className="cursor-pointer list-none flex items-center justify-between gap-4"
                  style={{ color: C.onSurface }}
                >
                  <TitleMd className="!text-[16px]" style={{ color: C.onSurface }}>
                    {item.q}
                  </TitleMd>
                  <span
                    className="material-symbols-outlined transition-transform group-open:rotate-180"
                    style={{ fontSize: 22, color: C.onSurfaceVariant }}
                  >
                    expand_more
                  </span>
                </summary>
                <BodyMd className="pt-3">{item.a}</BodyMd>
              </details>
            ))}
          </div>
        </Section>
      ))}

      <Section>
        <div
          className="p-8 md:p-10 rounded-[20px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
        >
          <div className="max-w-xl">
            <TitleMd style={{ color: C.onSurface }}>Ficou com alguma dúvida?</TitleMd>
            <BodyLg className="mt-1">Fala com a gente no WhatsApp ou pelo e-mail.</BodyLg>
          </div>
          <div className="flex gap-3 flex-wrap">
            <PrimaryBtn href="/contato" icon="chat">
              Falar com a gente
            </PrimaryBtn>
            <GhostBtn href="/planos">Ver planos</GhostBtn>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
