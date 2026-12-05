import Link from 'next/link';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { TutorialImageClient } from './TutorialImageClient';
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
  body,
  mono,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Tutorial: domínio próprio no Registro.br',
  description: 'Passo a passo pra registrar seu domínio e nos autorizar como contato técnico.',
};

const PASSOS = [
  {
    n: 1,
    title: 'Entre na sua conta',
    img: '/tutorial/passo1.png',
    bullets: [
      <>Acesse o site <ExtLink href="https://registro.br">registro.br</ExtLink>.</>,
      <>Clique no botão verde <b>&ldquo;Acessar Conta&rdquo;</b> no canto superior direito.</>,
      <>Digite seu <b>CPF, CNPJ ou o nome do seu site</b>, coloque a senha e clique em <b>&ldquo;Avançar&rdquo;</b>.</>,
    ],
  },
  {
    n: 2,
    title: 'Escolha o seu site',
    img: '/tutorial/passo2.png',
    bullets: [
      <>Entrando, você verá a lista com seus domínios.</>,
      <>Procure o nome do seu site na lista.</>,
      <>Na mesma linha do site, à direita, clique no <b>ícone do bonequinho com o lápis</b>.</>,
    ],
  },
  {
    n: 3,
    title: 'Altere o Contato Técnico',
    img: '/tutorial/passo3.png',
    bullets: [
      <>Role a página até achar o bloco <b>&ldquo;Contatos&rdquo;</b>.</>,
      <>Onde está <b>Contato técnico</b>, clique no <b>lápis</b> ao lado pra editar.</>,
    ],
  },
  {
    n: 4,
    title: 'Cole o nosso código e salve',
    img: '/tutorial/passo4.png',
    bullets: [
      <>No campo que vai abrir, <b>apague</b> o que estiver escrito.</>,
      <>Digite o código <CodeInline code="FAASO601" />.</>,
      <>Clique em <b>&ldquo;Salvar Alterações&rdquo;</b> lá embaixo.</>,
    ],
  },
];

const YT_ID = 'dbx1wI8OP6c';
const YT_END = 311;

export default function TutorialDominioPage() {
  return (
    <PageShell>
      <Section>
        <article className="max-w-3xl mx-auto px-4 md:px-6 py-10 md:py-16">
          <Link
            href="/cliente/conta"
            className="inline-flex items-center gap-1 text-[13px] font-semibold mb-8"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            <Icon name="arrow_back" style={{ fontSize: 16 }} /> Voltar à minha conta
          </Link>

          <Chip tone="primary" className="mb-5">
            <Icon name="language" style={{ fontSize: 14 }} /> Tutorial · domínio próprio
          </Chip>
          <Display className="mb-5">Seu domínio no Registro.br, do seu jeito.</Display>
          <BodyLg className="mb-14">
            Dois passos: você compra o domínio (vídeo abaixo), depois nos autoriza como contato
            técnico — assim a gente cuida da parte técnica (passo a passo com imagens).
          </BodyLg>

          <section className="mb-16">
            <div className="flex items-center gap-4 mb-5">
              <StepCircle n={1} />
              <div>
                <HeadlineMd style={{ color: C.onSurface }}>Compre o domínio</HeadlineMd>
                <BodyMd className="mt-1">
                  Tutorial do canal <b style={{ color: C.onSurface }}>Host2B</b>. Assista até{' '}
                  <b style={{ color: C.primary }}>5:11</b>.
                </BodyMd>
              </div>
            </div>

            <div
              className="relative aspect-video rounded-[16px] overflow-hidden"
              style={{ border: `1px solid ${C.outlineVariant}`, backgroundColor: C.surfaceContainerLow }}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${YT_ID}?end=${YT_END}&rel=0&modestbranding=1`}
                title="Como registrar domínio no Registro.br — Host2B"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            <div className="mt-2 text-right">
              <a
                href={`https://www.youtube.com/watch?v=${YT_ID}&t=0s`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-semibold"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Abrir no YouTube <Icon name="open_in_new" style={{ fontSize: 14 }} />
              </a>
            </div>

            <div
              className="mt-5 flex items-start gap-3 p-4 rounded-[12px] text-[14px]"
              style={{
                backgroundColor: C.primaryContainer,
                color: C.onPrimaryContainer,
                border: `1px solid ${C.primary}`,
              }}
            >
              <Icon name="schedule" style={{ fontSize: 18, flexShrink: 0, color: C.primary }} />
              <div style={body}>
                Assista <b>até 5:11</b> — já é o suficiente pra ter o domínio comprado. O resto do
                vídeo trata de serviços que você <b>não precisa fazer</b> — a gente cuida da
                configuração técnica no próximo passo.
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="flex items-center gap-4 mb-8">
              <StepCircle n={2} />
              <div>
                <HeadlineMd style={{ color: C.onSurface }}>Nos autorize no painel</HeadlineMd>
                <BodyMd className="mt-1">
                  Com o domínio comprado, siga 4 passos pra adicionar a MarmitaCode como contato
                  técnico.
                </BodyMd>
              </div>
            </div>

            <div className="space-y-10">
              {PASSOS.map((p) => (
                <div key={p.n}>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-semibold"
                      style={{
                        backgroundColor: C.surfaceContainerLowest,
                        border: `2px solid ${C.primary}`,
                        color: C.primary,
                        ...mono,
                      }}
                    >
                      {p.n}
                    </div>
                    <TitleMd className="!text-[18px] md:!text-[20px]" style={{ color: C.onSurface }}>
                      {p.title}
                    </TitleMd>
                  </div>

                  <ul
                    className="space-y-3 mb-5 pl-4"
                    style={{ borderLeft: `2px solid ${C.outlineVariant}` }}
                  >
                    {p.bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-[24px]" style={{ color: C.onSurface, ...body }}>
                        <span style={{ color: C.primary }}>•</span>
                        <div>{b}</div>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="rounded-[12px] overflow-hidden"
                    style={{
                      border: `1px solid ${C.outlineVariant}`,
                      backgroundColor: C.surfaceContainerLow,
                    }}
                  >
                    <TutorialImageClient src={p.img} alt={`Passo ${p.n}: ${p.title}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            className="p-7 md:p-9 rounded-[20px] mb-10"
            style={{
              backgroundColor: C.successContainer,
              border: `1px solid ${C.success}`,
            }}
          >
            <TitleMd className="mb-3 !text-[20px] md:!text-[22px]" style={{ color: C.onSuccessContainer }}>
              Pronto!
            </TitleMd>
            <BodyMd style={{ color: C.onSuccessContainer }} className="mb-6">
              Assim que você salvar, já teremos a autorização necessária pra cuidar da parte técnica.
              Qualquer dúvida, chama a gente.
            </BodyMd>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
                'Oi! Preciso de ajuda com o tutorial de domínio.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[14px] font-semibold"
              style={{ backgroundColor: '#25D366', color: '#00140A', ...body }}
            >
              <Icon name="chat" style={{ fontSize: 16 }} /> Chamar no WhatsApp
            </a>
          </section>
        </article>
      </Section>
    </PageShell>
  );
}

function StepCircle({ n }: { n: number }) {
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center text-[16px] font-semibold shrink-0"
      style={{ backgroundColor: C.primary, color: C.onPrimary, ...mono }}
    >
      {n}
    </div>
  );
}

function CodeInline({ code }: { code: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-[8px] text-[14px] font-semibold"
      style={{
        backgroundColor: C.primaryContainer,
        color: C.primary,
        border: `1px solid ${C.primary}`,
        ...mono,
      }}
    >
      {code}
      <Icon name="content_copy" style={{ fontSize: 12, opacity: 0.6 }} />
    </span>
  );
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ color: C.primary, textDecoration: 'underline', fontWeight: 600 }}
    >
      {children}
    </a>
  );
}
