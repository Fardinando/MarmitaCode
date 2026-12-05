import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { getProfile } from '@/lib/auth';
import { signOut } from '@/app/login/actions';
import { C, body, Icon, PrimaryBtn } from '@/components/ui';

const NAV = [
  { href: '/', label: 'Início' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/cases', label: 'Portfólio' },
  { href: '/planos', label: 'Planos' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/contato', label: 'Contato' },
];

export async function SiteHeader() {
  const profile = await getProfile();

  return (
    <header
      className="fixed top-0 inset-x-0 z-50"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        borderBottom: `1px solid ${C.outlineVariant}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Marmita Code — início">
          <Logo />
        </Link>

        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Navegação principal"
          style={body}
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-semibold tracking-[0.1px] transition-colors duration-[120ms]"
              style={{ color: C.onSurfaceVariant }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          {profile ? (
            <>
              {profile.role === 'admin' && (
                <Link
                  href="/admin"
                  className="text-[14px] font-semibold px-3 py-2 rounded-[8px] transition-colors duration-[120ms]"
                  style={{ color: C.primary, ...body }}
                >
                  Painel admin
                </Link>
              )}
              <Link
                href="/cliente/conta"
                className="text-[14px] font-semibold px-3 py-2 rounded-[8px] transition-colors duration-[120ms]"
                style={{ color: C.onSurface, ...body }}
              >
                Minha conta
              </Link>
              <form action={signOut}>
                <button
                  className="text-[14px] font-semibold px-4 py-2 rounded-[8px] transition-colors duration-[120ms]"
                  style={{
                    color: C.onSurface,
                    border: `1px solid ${C.outlineVariant}`,
                    backgroundColor: C.surfaceContainerLow,
                    ...body,
                  }}
                >
                  Sair
                </button>
              </form>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[14px] font-semibold px-4 py-2 rounded-[8px] transition-colors duration-[120ms]"
                style={{ color: C.onSurface, ...body }}
              >
                Entrar
              </Link>
              <PrimaryBtn href="/orcamento">Solicitar orçamento</PrimaryBtn>
            </>
          )}
        </div>

        <details className="lg:hidden relative">
          <summary
            className="list-none inline-flex items-center justify-center w-10 h-10 rounded-[8px] cursor-pointer"
            style={{
              backgroundColor: C.surfaceContainerLow,
              color: C.onSurface,
            }}
            aria-label="Abrir menu"
          >
            <Icon name="menu" style={{ fontSize: 24 }} />
          </summary>
          <div
            className="absolute right-0 top-12 w-64 rounded-[12px] p-3 flex flex-col gap-1"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
              boxShadow: '0 12px 40px rgba(11,12,14,0.14)',
            }}
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-[8px] text-[14px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 pt-3 flex flex-col gap-2" style={{ borderTop: `1px solid ${C.outlineVariant}` }}>
              {profile ? (
                <Link
                  href="/cliente/conta"
                  className="px-3 py-2 rounded-[8px] text-[14px] font-semibold text-center"
                  style={{ color: C.onSurface, border: `1px solid ${C.outlineVariant}` }}
                >
                  Minha conta
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="px-3 py-2 rounded-[8px] text-[14px] font-semibold text-center"
                  style={{ color: C.onSurface, border: `1px solid ${C.outlineVariant}` }}
                >
                  Entrar
                </Link>
              )}
              <Link
                href="/orcamento"
                className="px-3 py-2 rounded-[8px] text-[14px] font-semibold text-center"
                style={{ backgroundColor: C.primary, color: C.onPrimary }}
              >
                Solicitar orçamento
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
