import { siteConfig } from '@/lib/site-config';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const WA_LINK = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  'Olá! Preciso de suporte com meu projeto.',
)}`;

export default function Suporte() {
  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Central de suporte
      </h1>

      {/* Canais */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Channel
          label="WhatsApp"
          value="+55 (83) 99653-2203"
          sub="Atendimento por mensagem em horário comercial"
          href={WA_LINK}
          external
        />
        <Channel
          label="E-mail"
          value={siteConfig.email}
          sub="Retorno organizado com histórico do chamado"
          href={`mailto:${siteConfig.email}`}
        />
        <Channel
          label="Instagram"
          value="@marmitacode.dev"
          sub="Mensagens diretas e atualizações da plataforma"
          href="https://instagram.com/marmitacode.dev"
          external
        />
      </section>

      {/* Chamados */}
      <section
        className="rounded-[12px] p-6 flex flex-col gap-4"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div className="flex items-center justify-between">
          <h2
            className="text-[20px] leading-[26px]"
            style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
          >
            Meus chamados
          </h2>
          <span
            className="px-3 py-1 rounded-full text-[11px] font-semibold"
            style={{
              backgroundColor: C.surfaceContainerLow,
              color: C.onSurfaceVariant,
              ...body,
            }}
          >
            0 ativos
          </span>
        </div>
        <p
          className="text-[13px]"
          style={{ color: C.onSurfaceVariant, ...body }}
        >
          Nenhum chamado em aberto. Abra uma solicitação pelo menu Solicitações ou pelos canais
          acima.
        </p>
      </section>
    </div>
  );
}

function Channel({
  label,
  value,
  sub,
  href,
  external,
}: {
  label: string;
  value: string;
  sub: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="rounded-[12px] p-5 flex flex-col gap-1 transition-colors"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <span
        className="text-[11px] font-semibold uppercase tracking-[0.2px]"
        style={{ color: C.primary, ...body }}
      >
        {label}
      </span>
      <strong
        className="text-[16px] font-semibold"
        style={{ color: C.onSurface, ...body }}
      >
        {value}
      </strong>
      <span
        className="text-[12px]"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {sub}
      </span>
    </a>
  );
}
