import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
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
  title: 'Contato — MarmitaCode',
  description: 'Fale com a MarmitaCode via WhatsApp, e-mail ou formulário.',
};

const CHANNELS: {
  icon: string;
  title: string;
  value: string;
  href: string;
  target?: string;
}[] = [
  {
    icon: 'chat',
    title: 'WhatsApp',
    value: '+55 (83) 99653-2203',
    href: `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
      'Olá! Vim do site da MarmitaCode.',
    )}`,
    target: '_blank',
  },
  {
    icon: 'mail',
    title: 'E-mail',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: 'alternate_email',
    title: 'Instagram',
    value: '@marmitacode.dev',
    href: 'https://instagram.com/marmitacode.dev',
    target: '_blank',
  },
];

export default function ContatoPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl">
          <Display className="mb-6">Fale com a Marmita Code</Display>
          <BodyLg style={{ color: C.onSurfaceVariant }}>
            Dúvidas, orçamento, parceria ou suporte: escolha o canal que preferir. A gente responde
            em horário comercial, de segunda a sexta.
          </BodyLg>
        </div>
      </Section>

      <Section>
        <div className="grid md:grid-cols-3 gap-5">
          {CHANNELS.map((c) => (
            <Link
              key={c.title}
              href={c.href}
              target={c.target}
              rel={c.target ? 'noopener noreferrer' : undefined}
              className="p-6 rounded-[16px] transition-colors block"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div
                className="w-11 h-11 rounded-[12px] flex items-center justify-center mb-4"
                style={{ backgroundColor: C.primaryContainer, color: C.primary }}
              >
                <Icon name={c.icon} style={{ fontSize: 22 }} />
              </div>
              <TitleMd className="mb-1" style={{ color: C.onSurface }}>
                {c.title}
              </TitleMd>
              <BodyMd>{c.value}</BodyMd>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div
          className="p-8 md:p-10 rounded-[20px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <HeadlineMd className="mb-2" style={{ color: C.onSurface }}>
            Envie uma mensagem
          </HeadlineMd>
          <BodyLg className="mb-6">
            Prefere algo mais estruturado? Abra um pedido de orçamento com todos os detalhes.
          </BodyLg>
          <PrimaryBtn href="/orcamento" icon="arrow_forward">
            Pedir orçamento
          </PrimaryBtn>
        </div>
      </Section>
    </PageShell>
  );
}
