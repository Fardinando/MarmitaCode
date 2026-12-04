import Link from 'next/link';
import { siteConfig } from '@/lib/site-config';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
  GhostBtn,
  body,
} from '@/components/ui';

const WA_LINK = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  'Olá! Preciso de suporte com meu projeto.',
)}`;

export default function Suporte() {
  return (
    <div className="max-w-3xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Suporte
      </HeadlineLg>
      <BodyLg className="mb-8">
        Escolha o canal mais rápido pra sua situação.
      </BodyLg>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div
          className="p-6 rounded-[16px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <Icon name="chat" style={{ fontSize: 26, color: C.primary }} />
          <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
            WhatsApp (mais rápido)
          </TitleMd>
          <BodyMd className="mb-5">
            Resposta em horário comercial, segunda a sexta.
          </BodyMd>
          <PrimaryBtn href={WA_LINK} icon="arrow_forward">
            Abrir conversa
          </PrimaryBtn>
        </div>

        <div
          className="p-6 rounded-[16px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <Icon name="mail" style={{ fontSize: 26, color: C.primary }} />
          <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
            E-mail
          </TitleMd>
          <BodyMd className="mb-5">
            Pra assuntos mais longos ou com anexos.
          </BodyMd>
          <GhostBtn href={`mailto:${siteConfig.email}`}>Enviar e-mail</GhostBtn>
        </div>
      </div>

      <div
        className="p-6 rounded-[16px]"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-2" style={{ color: C.onSurface }}>
          Antes de pedir ajuda
        </TitleMd>
        <BodyMd className="mb-4">
          Veja se sua dúvida já está respondida nas perguntas frequentes.
        </BodyMd>
        <Link
          href="/faq"
          className="inline-flex items-center gap-1 text-[14px] font-semibold"
          style={{ color: C.primary, ...body }}
        >
          Ver FAQ <Icon name="arrow_forward" style={{ fontSize: 16 }} />
        </Link>
      </div>
    </div>
  );
}
