import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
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
  title: 'Fora do Cardápio · Soluções sob medida | MarmitaCode',
  description:
    'Precisa de algo que não está no cardápio? Software desktop, app mobile, automação, bot, integração — a gente cozinha sob encomenda.',
};

const EXEMPLOS = [
  { icon: 'inventory_2', title: 'Sistema de estoque', desc: 'Desktop ou web interno pra controlar entrada, saída e inventário.' },
  { icon: 'smart_toy', title: 'Bot de WhatsApp', desc: 'Atendimento automatizado, FAQ, agendamento ou notificações.' },
  { icon: 'account_tree', title: 'Automação de processos', desc: 'Integrações entre planilhas, APIs, e-mail e sistemas que você já usa.' },
  { icon: 'phone_iphone', title: 'App mobile', desc: 'iOS ou Android a partir de uma base única (React Native).' },
  { icon: 'desktop_windows', title: 'Software desktop', desc: 'Windows/Mac/Linux pra uso interno ou produto de prateleira.' },
  { icon: 'dashboard', title: 'Painel administrativo', desc: 'Dashboard customizado conectado aos seus dados reais.' },
];

const FLUXO = [
  { n: 1, title: 'Conversa inicial', desc: 'Me conta no WhatsApp o que precisa. Em até 24h a gente marca uma call rápida.' },
  { n: 2, title: 'Escopo e orçamento', desc: 'Depois da call eu envio um documento com escopo claro, prazo e investimento.' },
  { n: 3, title: 'Aprovou? Começou', desc: 'Pagamento parcelado conforme entregas. Você acompanha cada etapa em primeira mão.' },
  { n: 4, title: 'Entrega e suporte', desc: 'Entrego funcionando, treino quem vai usar e deixo suporte pros primeiros meses.' },
];

function waLink(message: string) {
  const digits = siteConfig.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export default function ForaDoCardapioPage() {
  const defaultMsg = 'Oi Chef! Vim pela página Fora do Cardápio. Preciso de uma solução sob medida: ';

  return (
    <PageShell>
      <Section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="flex flex-col items-center text-center">
            <Chip tone="primary" className="mb-5">Fora do cardápio · sob encomenda</Chip>
            <Display className="max-w-[22ch]">
              Precisa de algo que não está no menu?
            </Display>
            <BodyLg className="mt-6 max-w-[56ch]">
              Site é só uma das coisas que a gente cozinha. Software desktop pra controle de estoque,
              bot de WhatsApp, automação, app mobile, dashboard — se dá pra programar, a gente faz.
            </BodyLg>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a
                href={waLink(defaultMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] text-[14px] font-semibold"
                style={{ backgroundColor: '#25D366', color: '#00140A', ...body }}
              >
                <Icon name="chat" style={{ fontSize: 18 }} /> Conversar com o Chef
              </a>
              <GhostBtn href="#exemplos">Ver o que já fizemos</GhostBtn>
            </div>
            <BodyMd className="mt-5">Resposta em até 24h · primeira conversa sem compromisso.</BodyMd>
          </div>
        </div>
      </Section>

      <Section id="exemplos" tone="low">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="text-center mb-10">
            <Chip className="mb-4">Alguns pratos possíveis</Chip>
            <HeadlineLg style={{ color: C.onSurface }}>
              Tudo que dá pra programar.
            </HeadlineLg>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXEMPLOS.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="p-7 rounded-[16px]"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-[10px] flex items-center justify-center mb-4"
                  style={{ backgroundColor: C.primaryContainer, color: C.primary }}
                >
                  <Icon name={icon} style={{ fontSize: 22 }} />
                </div>
                <TitleMd className="mb-2" style={{ color: C.onSurface }}>
                  {title}
                </TitleMd>
                <BodyMd>{desc}</BodyMd>
              </div>
            ))}
          </div>

          <p className="text-center mt-10 text-[15px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Não achou o seu caso? Melhor ainda —{' '}
            <a
              href={waLink(defaultMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
              style={{ color: C.primary }}
            >
              manda uma mensagem
            </a>{' '}
            e a gente conversa.
          </p>
        </div>
      </Section>

      <Section>
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <div className="text-center mb-10">
            <Chip className="mb-4">Como a cozinha funciona</Chip>
            <HeadlineLg style={{ color: C.onSurface }}>Simples e sem enrolação.</HeadlineLg>
          </div>
          <ol className="space-y-0">
            {FLUXO.map((f, i) => (
              <li
                key={f.n}
                className="grid md:grid-cols-[auto_1fr] gap-6 py-6"
                style={{
                  borderTop: i === 0 ? `1px solid ${C.outlineVariant}` : 'none',
                  borderBottom: `1px solid ${C.outlineVariant}`,
                }}
              >
                <span
                  className="text-[14px] font-semibold"
                  style={{ color: C.primary, ...mono }}
                >
                  ETAPA {String(f.n).padStart(2, '0')}
                </span>
                <div>
                  <HeadlineMd className="!text-[20px] !leading-[26px] md:!text-[22px] md:!leading-[28px]" style={{ color: C.onSurface }}>
                    {f.title}
                  </HeadlineMd>
                  <BodyMd className="mt-2 max-w-[52ch]">{f.desc}</BodyMd>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="cream">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-16">
          <div
            className="rounded-[20px] p-8 md:p-10"
            style={{
              backgroundColor: C.brandCream,
              border: `2px solid ${C.primary}`,
            }}
          >
            <Chip tone="primary" className="mb-5">Investimento</Chip>
            <HeadlineLg style={{ color: C.onSurface }}>
              Sob consulta.
            </HeadlineLg>
            <BodyLg className="mt-4 max-w-[56ch]">
              Cada projeto tem seu escopo e sua complexidade. A primeira conversa é pra entender o
              que você precisa, montar uma proposta clara e um orçamento justo — sem compromisso.
            </BodyLg>
          </div>
        </div>
      </Section>

      <Section tone="invert">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-20 text-center">
          <HeadlineLg style={{ color: C.inverseOnSurface }} className="mb-4">
            Me conta a ideia.
          </HeadlineLg>
          <BodyLg style={{ color: '#C9CBD1' }} className="mx-auto max-w-[48ch] mb-10">
            Resposta em até 24h. Call de 20 minutos sem compromisso.
          </BodyLg>
          <a
            href={waLink(defaultMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] text-[14px] font-semibold"
            style={{ backgroundColor: '#25D366', color: '#00140A', ...body }}
          >
            <Icon name="chat" style={{ fontSize: 18 }} /> Chamar o Chef no WhatsApp
          </a>
        </div>
      </Section>
    </PageShell>
  );
}
