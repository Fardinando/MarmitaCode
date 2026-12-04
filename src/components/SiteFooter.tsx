import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { C, body, Icon } from '@/components/ui';
import { siteConfig } from '@/lib/site-config';

const linkCls =
  'text-[14px] leading-[22px] transition-colors duration-[120ms]';

export function SiteFooter() {
  return (
    <footer
      style={{
        backgroundColor: C.inverseSurface,
        color: C.inverseOnSurface,
        borderTop: `1px solid ${C.outline}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p
              className="text-[14px] leading-[22px] max-w-[36ch]"
              style={{ ...body, color: '#C9CBD1' }}
            >
              Website as a Service para pequenos negócios: taxa inicial
              transparente, mensalidade pré-paga fixa e portal do cliente pra
              acompanhar cada etapa.
            </p>
          </div>

          <FooterCol
            title="Produto"
            items={[
              { href: '/planos', label: 'Planos' },
              { href: '/servicos', label: 'Serviços' },
              { href: '/cases', label: 'Portfólio' },
              { href: '/orcamento', label: 'Solicitar orçamento' },
            ]}
          />
          <FooterCol
            title="Empresa"
            items={[
              { href: '/sobre', label: 'Sobre' },
              { href: '/contato', label: 'Contato' },
              { href: '/fora-do-cardapio', label: 'Fora do cardápio' },
            ]}
          />
          <FooterCol
            title="Legal"
            items={[
              { href: '/termos', label: 'Termos de uso' },
              { href: '/privacidade', label: 'Privacidade' },
              { href: '/cookies', label: 'Cookies' },
            ]}
          />
        </div>

        <div
          className="mt-12 pt-6 flex flex-wrap items-center justify-between gap-4"
          style={{ borderTop: `1px solid rgba(245,246,248,0.12)` }}
        >
          <p className="text-[12px]" style={{ ...body, color: '#9A9DA5' }}>
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
              'Olá! Vim do site da Marmita Code.',
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-semibold"
            style={{ color: C.brandCaramel, ...body }}
          >
            <Icon name="chat" style={{ fontSize: 18 }} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { href: string; label: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h4
        className="text-[12px] font-semibold uppercase tracking-[0.2px]"
        style={{ ...body, color: '#9A9DA5' }}
      >
        {title}
      </h4>
      <ul className="flex flex-col gap-2">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              className={linkCls}
              style={{ ...body, color: '#DCDFE6' }}
            >
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
