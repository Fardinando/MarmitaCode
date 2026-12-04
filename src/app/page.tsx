import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { WhatsAppWidget } from '@/components/WhatsAppWidget';
import { MarmitaIllustration } from '@/components/MarmitaIllustration';
import {
  C,
  serif,
  sans,
  PageShell,
  Section,
  Emph,
  Lead,
  PrimaryBtn,
} from '@/components/ui';

const TIERS = [
  {
    nome: 'Feijão com Arroz',
    preco: '97',
    desc: 'Um dos templates prontos com cores, marca, textos e fotos trocados pelos seus. É o que a maioria pede.',
  },
  {
    nome: 'Prato Feito',
    preco: '197',
    desc: 'Template como base, mas mexendo no fluxo: seções novas, funcionalidade a mais, layout ajustado pra sua cara.',
    destaque: true,
  },
  {
    nome: 'À la Carte',
    preco: '397',
    desc: 'Nada de template. Você me manda o briefing e eu faço do zero, do jeito que precisa funcionar.',
  },
];

const FAQ = [
  {
    q: 'Isso funciona de verdade ou é só promessa?',
    a: 'Tenho dois sites meus no ar com gente usando: ApexEnem e AgoraMed. Pode entrar em qualquer um deles agora pra ver.',
  },
  {
    q: 'Meu negócio é pequeno demais pra ter site?',
    a: 'Não. Barbearia, clínica, restaurante, loja, prestador de serviço — quanto menor, mais faz diferença alguém te achar no Google antes do concorrente.',
  },
  {
    q: 'E se eu não gostar do resultado?',
    a: 'Dentro de 7 dias eu devolvo o que você pagou. Sem papelada, sem precisar justificar.',
  },
  {
    q: 'Por que eu, e não uma agência?',
    a: 'Porque quando você me manda uma mensagem é eu que respondo. Não é uma recepcionista virando pros devs no interno, não é uma plataforma cobrando mensalidade pra deixar você mexer no próprio site. Sou só eu, o Fernando.',
  },
];

export default function Home() {
  return (
    <PageShell>
      <WhatsAppWidget />

      {/* HERO */}
      <section className="relative px-6 pt-16 pb-24 md:pt-20 md:pb-28">
        <div className="relative max-w-6xl mx-auto">
          <div className="mb-12 md:mb-16">
            <Logo />
          </div>

          <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-8 items-center">
            <div>
              <h1
                className="text-[11vw] md:text-[5.5rem] lg:text-[6rem] leading-[0.95] tracking-[-0.025em]"
                style={{
                  ...serif,
                  fontWeight: 400,
                  color: C.text,
                  fontVariationSettings: '"opsz" 144, "SOFT" 50',
                }}
              >
                Oi, sou o Fernando.
                <br />
                <Emph>Faço sites.</Emph>
              </h1>

              <div className="mt-8 max-w-[52ch]">
                <Lead>
                  Sites pra pequeno negócio, em cerca de uma semana, a partir
                  de{' '}
                  <strong style={{ color: C.text, fontWeight: 600 }}>R$ 97</strong>.
                  Você me passa o briefing, eu te mando o site. Qualquer coisa
                  depois, me chama no WhatsApp.
                </Lead>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <PrimaryBtn href="/planos">
                  Quero um orçamento <ArrowRight size={16} />
                </PrimaryBtn>
                <Link
                  href="/templates"
                  className="text-base underline underline-offset-4"
                  style={{ color: C.textMuted, ...serif, fontStyle: 'italic' }}
                >
                  ou dá uma olhada nos templates
                </Link>
              </div>
            </div>

            <div className="relative order-first md:order-last">
              <MarmitaIllustration className="w-full h-auto max-w-[460px] mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]" />
            </div>
          </div>
        </div>
      </section>

      {/* COMO É */}
      <Section divider>
        <div className="max-w-3xl mx-auto">
          <p
            className="text-xl md:text-2xl leading-relaxed"
            style={{ ...serif, color: C.text }}
          >
            Agência cobra alguns milhares e some no meio do projeto. Freelancer
            de Fiverr é roleta russa. Plataforma drag-and-drop te prende numa
            mensalidade que só sobe.
          </p>
          <p
            className="mt-6 text-xl md:text-2xl leading-relaxed"
            style={{ ...serif, color: C.textMuted }}
          >
            Eu sou um dev solo, trabalho em casa, respondo direto. Uso o mesmo
            processo pra todos os sites — por isso consigo entregar em uma
            semana sem cobrar como agência. Hospedagem, SSL e suporte entram
            numa mensalidade de{' '}
            <strong style={{ color: C.text, fontWeight: 600 }}>R$ 47,90</strong>,
            depois do primeiro mês.
          </p>
        </div>
      </Section>

      {/* PLANOS */}
      <Section divider>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl md:text-5xl leading-tight"
            style={{ ...serif, fontWeight: 500, color: C.text }}
          >
            Três formas de pedir.
          </h2>
          <p
            className="mt-4 max-w-[52ch] text-[17px] leading-relaxed"
            style={{ ...serif, color: C.textMuted }}
          >
            Setup único, depois R$ 47,90/mês cobrindo hospedagem e as mudanças
            no WhatsApp. Sem fidelidade.
          </p>

          <div className="mt-12 space-y-4">
            {TIERS.map((t) => (
              <div
                key={t.nome}
                className="flex flex-wrap items-baseline gap-x-8 gap-y-3 py-6"
                style={{ borderTop: `1px solid ${C.border}` }}
              >
                <div className="w-48 shrink-0">
                  <h3
                    className="text-2xl"
                    style={{ ...serif, fontWeight: 500, color: C.text }}
                  >
                    {t.nome}
                    {t.destaque && (
                      <span
                        className="ml-3 text-xs italic"
                        style={{ ...serif, color: C.accent }}
                      >
                        o mais pedido
                      </span>
                    )}
                  </h3>
                  <div
                    className="mt-1 text-[15px]"
                    style={{ ...serif, color: C.textFaint }}
                  >
                    R$ {t.preco}
                  </div>
                </div>
                <p
                  className="flex-1 min-w-[260px] text-[16px] leading-relaxed"
                  style={{ ...serif, color: C.textMuted }}
                >
                  {t.desc}
                </p>
              </div>
            ))}
            <div style={{ borderTop: `1px solid ${C.border}` }} />
          </div>

          <div className="mt-10">
            <Link
              href="/planos"
              className="text-base underline underline-offset-4"
              style={{ ...serif, color: C.accent, fontStyle: 'italic' }}
            >
              detalhes de cada plano →
            </Link>
          </div>
        </div>
      </Section>

      {/* SITES NO AR */}
      <Section divider>
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-4xl md:text-5xl leading-tight"
            style={{ ...serif, fontWeight: 500, color: C.text }}
          >
            Dois sites meus, hoje no ar.
          </h2>
          <p
            className="mt-4 max-w-[54ch] text-[17px] leading-relaxed"
            style={{ ...serif, color: C.textMuted }}
          >
            Não tenho um portfólio recheado — comecei esse ano. Mas o que está
            aí, está funcionando com cliente pagando.
          </p>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <Link
              href="/cases#apexenem"
              className="block p-7 rounded-2xl transition-colors hover:bg-white/[0.02]"
              style={{ border: `1px solid ${C.border}` }}
            >
              <h3
                className="text-3xl leading-tight"
                style={{ ...serif, fontWeight: 500, color: C.text }}
              >
                ApexEnem
              </h3>
              <p
                className="mt-3 text-[15px] leading-relaxed"
                style={{ ...serif, color: C.textMuted }}
              >
                Plataforma pra quem está estudando pro ENEM. Correção de redação
                por IA e simulados.
              </p>
              <span
                className="mt-6 inline-block text-sm italic"
                style={{ ...serif, color: C.accent }}
              >
                ver no ar →
              </span>
            </Link>
            <Link
              href="/cases#agoramed"
              className="block p-7 rounded-2xl transition-colors hover:bg-white/[0.02]"
              style={{ border: `1px solid ${C.border}` }}
            >
              <h3
                className="text-3xl leading-tight"
                style={{ ...serif, fontWeight: 500, color: C.text }}
              >
                AgoraMed
              </h3>
              <p
                className="mt-3 text-[15px] leading-relaxed"
                style={{ ...serif, color: C.textMuted }}
              >
                Área de membros pra médico residente. Cursos, trilhas, e uma UX
                pensada pra celular em plantão.
              </p>
              <span
                className="mt-6 inline-block text-sm italic"
                style={{ ...serif, color: C.accent }}
              >
                ver no ar →
              </span>
            </Link>
          </div>
        </div>
      </Section>

      {/* GARANTIA */}
      <Section divider>
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-3xl md:text-4xl leading-tight"
            style={{ ...serif, fontWeight: 500, color: C.text }}
          >
            Se não gostar, eu devolvo.
          </h2>
          <p
            className="mt-4 text-[17px] leading-relaxed"
            style={{ ...serif, color: C.textMuted }}
          >
            Você tem 7 dias depois da entrega pra avaliar o site com calma. Se
            não quiser seguir, eu devolvo o que você pagou. É ruim pra mim
            trabalhar uma semana à toa, então eu me esforço pra isso não
            acontecer.
          </p>
        </div>
      </Section>

      {/* FAQ */}
      <Section divider>
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-3xl md:text-4xl leading-tight mb-10"
            style={{ ...serif, fontWeight: 500, color: C.text }}
          >
            O que me perguntam.
          </h2>
          <div>
            {FAQ.map((item, i) => (
              <details
                key={item.q}
                className="group"
                style={{
                  borderTop: i === 0 ? `1px solid ${C.border}` : 'none',
                  borderBottom: `1px solid ${C.border}`,
                }}
              >
                <summary
                  className="cursor-pointer list-none py-5 flex items-start justify-between gap-6"
                  style={{ ...serif, color: C.text }}
                >
                  <span className="text-lg">{item.q}</span>
                  <span
                    className="shrink-0 text-xl leading-none mt-1 transition-transform group-open:rotate-45"
                    style={{ color: C.accent, ...serif }}
                  >
                    +
                  </span>
                </summary>
                <div
                  className="pb-5 pr-10 text-[15px] leading-relaxed"
                  style={{ ...serif, color: C.textMuted }}
                >
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA FINAL */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2
            className="text-4xl md:text-5xl leading-tight"
            style={{ ...serif, fontWeight: 500, color: C.text }}
          >
            Me chama.
          </h2>
          <p
            className="mt-4 text-[17px] leading-relaxed"
            style={{ ...serif, color: C.textMuted }}
          >
            É melhor começar pela conversa, pra eu entender o que você precisa.
            Daí eu te digo em qual plano cabe e quando consigo entregar.
          </p>
          <div className="mt-8 flex items-center gap-5">
            <PrimaryBtn href="/planos">
              Quero começar <ArrowRight size={16} />
            </PrimaryBtn>
            <span
              className="text-sm italic"
              style={{ ...serif, color: C.textFaint }}
            >
              — Fernando
            </span>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
