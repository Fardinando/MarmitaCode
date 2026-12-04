import Link from 'next/link';
import type { ReactNode, CSSProperties } from 'react';

/* ──────────────────────────────────────────────────────────────
   Marmita Code — Design System WaaS
   Light-mode corporativo com toque editorial acolhedor.
   Cores oficiais da logomarca, Alata + Instrument Sans + Spline Mono.
   ────────────────────────────────────────────────────────────── */

export const C = {
  // Brand
  brandOrange: '#FF7A00',
  brandCream: '#FFF6E6',
  brandCharcoal: '#0B0C0E',
  brandCaramel: '#FFB800',
  brandGreen: '#3E6B48',

  // Primary
  primary: '#B84B00',
  onPrimary: '#FFFFFF',
  primaryContainer: '#FF7A00',
  onPrimaryContainer: '#0B0C0E',
  secondaryContainer: '#FFE6A6',
  onSecondaryContainer: '#2B1900',

  // Surfaces
  background: '#F8F9FA',
  onBackground: '#0B0C0E',
  surface: '#F8F9FA',
  surfaceBright: '#FFFFFF',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F3F4F6',
  surfaceContainer: '#ECEEF2',
  surfaceContainerHigh: '#E4E6EB',
  onSurface: '#0B0C0E',
  onSurfaceVariant: '#4A4D55',
  surfaceVariant: '#FFF6E6',
  outline: '#6E7380',
  outlineVariant: '#D5D9E0',

  // Inverse (hero escuro, footer)
  inverseSurface: '#0B0C0E',
  inverseOnSurface: '#F5F6F8',
  inversePrimary: '#FFB800',

  // Status
  success: '#2E5A36',
  successContainer: '#DCF8DC',
  onSuccessContainer: '#1E3523',
  warning: '#8A4B00',
  warningContainer: '#FFE6A6',
  onWarningContainer: '#2B1900',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',
  info: '#1D5B79',
  infoContainer: '#D8EEFA',
  onInfoContainer: '#0B3247',
  pending: '#7A5200',
  pendingContainer: '#FFF0CC',
  onPendingContainer: '#452D00',

  /* ── Aliases legados (paginas ainda nao migradas pro DS WaaS) ────
     Mantem compilacao e um visual coerente no light-mode enquanto
     cada pagina e refeita por completo. Ao migrar, use os tokens
     novos (primary, onSurface, outlineVariant, etc.) e, depois que
     todo arquivo estiver limpo, podemos remover este bloco. */
  bg: '#F8F9FA',
  bgElevated: '#FFFFFF',
  bgSoft: '#F3F4F6',
  text: '#0B0C0E',
  textMuted: '#4A4D55',
  textFaint: '#6E7380',
  accent: '#B84B00',
  accentInk: '#8A3800',
  accentSoft: 'rgba(184,75,0,0.08)',
  amber: '#FFB800',
  amberSoft: 'rgba(255,184,0,0.14)',
  border: '#D5D9E0',
  borderStrong: '#B7BCC6',
} as const;

export const display = {
  fontFamily: 'var(--font-alata), sans-serif',
  letterSpacing: '-0.25px',
} as const;

export const body = {
  fontFamily: 'var(--font-instrument-sans), system-ui, sans-serif',
} as const;

export const mono = {
  fontFamily: 'var(--font-spline-mono), ui-monospace, monospace',
  fontVariantNumeric: 'tabular-nums',
} as const;

/* Legacy aliases — a home antiga usava `serif` e `sans` como variaveis
   de style. Mantemos o nome para nao quebrar nada do que ainda usa. */
export const serif = display;
export const sans = body;

/* ──────────────────────────────────────────────────────────────
   PageShell — wrapper padrao de toda pagina
   ────────────────────────────────────────────────────────────── */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main
      className="relative min-h-screen"
      style={{ backgroundColor: C.surface, color: C.onSurface, ...body }}
    >
      {children}
    </main>
  );
}

/* ──────────────────────────────────────────────────────────────
   Section — espacamento vertical e largura padrao
   ────────────────────────────────────────────────────────────── */
export function Section({
  children,
  id,
  tone = 'default',
  divider = false,
  className = '',
}: {
  children: ReactNode;
  id?: string;
  tone?: 'default' | 'low' | 'invert' | 'cream';
  divider?: boolean;
  className?: string;
}) {
  const bg =
    tone === 'low'
      ? C.surfaceContainerLow
      : tone === 'invert'
        ? C.inverseSurface
        : tone === 'cream'
          ? C.brandCream
          : 'transparent';
  const color = tone === 'invert' ? C.inverseOnSurface : C.onSurface;
  const borderTop = divider ? `1px solid ${C.outlineVariant}` : undefined;
  return (
    <section
      id={id}
      className={`py-16 md:py-20 ${className}`}
      style={{ backgroundColor: bg, color, borderTop }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">{children}</div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────
   Tipografia
   ────────────────────────────────────────────────────────────── */
type TextProps = { children: ReactNode; className?: string; style?: CSSProperties; size?: 'md' | 'lg' | 'xl' };

export function Display({ children, className = '', style }: TextProps) {
  return (
    <h1
      className={`text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] text-balance ${className}`}
      style={{ ...display, color: 'inherit', ...style }}
    >
      {children}
    </h1>
  );
}

export function HeadlineLg({ children, className = '', style }: TextProps) {
  return (
    <h2
      className={`text-[24px] leading-[30px] md:text-[30px] md:leading-[36px] ${className}`}
      style={{ ...display, color: C.onSurface, ...style }}
    >
      {children}
    </h2>
  );
}

export function HeadlineMd({ children, className = '', style }: TextProps) {
  return (
    <h3
      className={`text-[20px] leading-[26px] md:text-[24px] md:leading-[30px] ${className}`}
      style={{ ...display, color: 'inherit', ...style }}
    >
      {children}
    </h3>
  );
}

export function TitleMd({ children, className = '', style }: TextProps) {
  return (
    <h4
      className={`text-[16px] leading-[22px] font-semibold ${className}`}
      style={{ ...body, color: 'inherit', ...style }}
    >
      {children}
    </h4>
  );
}

export function BodyLg({ children, className = '', style }: TextProps) {
  return (
    <p
      className={`text-[16px] leading-[26px] ${className}`}
      style={{ ...body, color: C.onSurfaceVariant, ...style }}
    >
      {children}
    </p>
  );
}

export function BodyMd({ children, className = '', style }: TextProps) {
  return (
    <p
      className={`text-[14px] leading-[22px] ${className}`}
      style={{ ...body, color: C.onSurfaceVariant, ...style }}
    >
      {children}
    </p>
  );
}

/* Legacy — a home antiga usa Lead e Emph */
export function Lead({ children }: { children: ReactNode }) {
  return (
    <p
      className="text-[16px] leading-[26px] md:text-[18px] md:leading-[28px]"
      style={{ ...body, color: C.onSurfaceVariant }}
    >
      {children}
    </p>
  );
}

export function Emph({ children }: { children: ReactNode }) {
  return <span style={{ color: C.primary }}>{children}</span>;
}

/* ──────────────────────────────────────────────────────────────
   Icone Material Symbols
   ────────────────────────────────────────────────────────────── */
export function Icon({
  name,
  className = '',
  style,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      aria-hidden="true"
      style={style}
    >
      {name}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────────
   Botoes
   ────────────────────────────────────────────────────────────── */
export function PrimaryBtn({
  href,
  children,
  icon,
  onClick,
  type,
  disabled,
  className = '',
}: {
  href?: string;
  children: ReactNode;
  icon?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span className="text-[14px] leading-[20px] font-semibold tracking-[0.1px]">
        {children}
      </span>
      {icon && <Icon name={icon} style={{ fontSize: 18 }} />}
    </>
  );
  const style: CSSProperties = {
    backgroundColor: C.primary,
    color: C.onPrimary,
    boxShadow: '0 1px 2px rgba(11,12,14,0.06)',
    opacity: disabled ? 0.5 : 1,
  };
  const cls = `inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] transition-colors duration-[120ms] hover:brightness-110 disabled:cursor-not-allowed ${className}`;
  if (href && !disabled) {
    return (
      <Link href={href} className={cls} style={style}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      type={type ?? 'button'}
      onClick={onClick}
      disabled={disabled}
      className={cls}
      style={style}
    >
      {inner}
    </button>
  );
}

export function SecondaryBtn({
  href,
  children,
  icon,
}: {
  href: string;
  children: ReactNode;
  icon?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] transition-colors duration-[120ms]"
      style={{
        backgroundColor: C.brandCaramel,
        color: C.onPrimaryContainer,
        boxShadow: '0 1px 2px rgba(11,12,14,0.08)',
      }}
    >
      <span className="text-[14px] leading-[20px] font-semibold tracking-[0.1px]">
        {children}
      </span>
      {icon && <Icon name={icon} style={{ fontSize: 18 }} />}
    </Link>
  );
}

export function GhostBtn({
  href,
  children,
  invert = false,
  onClick,
  disabled,
  className = '',
}: {
  href?: string;
  children: ReactNode;
  invert?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const cls = `inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] transition-colors duration-[120ms] ${className}`;
  const style: CSSProperties = {
    backgroundColor: invert ? 'rgba(245,246,248,0.08)' : C.surfaceContainerLowest,
    color: invert ? C.inverseOnSurface : C.onSurface,
    border: invert ? '1px solid rgba(245,246,248,0.14)' : `1px solid ${C.outlineVariant}`,
    opacity: disabled ? 0.5 : 1,
  };
  const inner = (
    <span className="text-[14px] leading-[20px] font-semibold tracking-[0.1px] inline-flex items-center gap-2">
      {children}
    </span>
  );
  if (href && !disabled && !onClick) {
    return (
      <Link href={href} className={cls} style={style}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={cls} style={style}>
      {inner}
    </button>
  );
}

/* ──────────────────────────────────────────────────────────────
   Card
   ────────────────────────────────────────────────────────────── */
export function Card({
  children,
  tone = 'lowest',
  className = '',
  accent = false,
}: {
  children: ReactNode;
  tone?: 'lowest' | 'low' | 'cream';
  className?: string;
  accent?: boolean;
}) {
  const bg =
    tone === 'low'
      ? C.surfaceContainerLow
      : tone === 'cream'
        ? C.brandCream
        : C.surfaceContainerLowest;
  return (
    <article
      className={`rounded-[12px] p-6 md:p-8 flex flex-col gap-3 ${className}`}
      style={{
        backgroundColor: bg,
        border: accent ? `2px solid ${C.primary}` : `1px solid ${C.outlineVariant}`,
        boxShadow: tone === 'lowest' ? '0 1px 2px rgba(11,12,14,0.04)' : undefined,
      }}
    >
      {children}
    </article>
  );
}

/* ──────────────────────────────────────────────────────────────
   Chip / Badge
   ────────────────────────────────────────────────────────────── */
export function Chip({
  children,
  tone = 'default',
  className = '',
}: {
  children: ReactNode;
  tone?: 'default' | 'success' | 'warning' | 'pending' | 'error' | 'info' | 'primary';
  className?: string;
}) {
  const toneMap = {
    default: [C.surfaceVariant, C.onSurfaceVariant],
    success: [C.successContainer, C.onSuccessContainer],
    warning: [C.warningContainer, C.onWarningContainer],
    pending: [C.pendingContainer, C.onPendingContainer],
    error: [C.errorContainer, C.onErrorContainer],
    info: [C.infoContainer, C.onInfoContainer],
    primary: [C.primary, C.onPrimary],
  } as const;
  const [bg, fg] = toneMap[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-[0.3px] ${className}`}
      style={{ backgroundColor: bg, color: fg }}
    >
      {children}
    </span>
  );
}

/* ──────────────────────────────────────────────────────────────
   Legacy helpers mantidos p/ nao quebrar paginas antigas
   ────────────────────────────────────────────────────────────── */
export function SectionHead({
  eyebrow,
  title,
  lead,
  size: _size = 'md',
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  size?: 'md' | 'lg';
}) {
  return (
    <div className="max-w-2xl flex flex-col gap-2">
      {eyebrow && (
        <span
          className="text-[12px] font-semibold tracking-[0.2px]"
          style={{ color: C.primary, ...body }}
        >
          {eyebrow}
        </span>
      )}
      <HeadlineLg>{title}</HeadlineLg>
      {lead && <BodyLg>{lead}</BodyLg>}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span
      className="text-[12px] font-semibold tracking-[0.2px]"
      style={{ color: C.primary, ...body }}
    >
      {children}
    </span>
  );
}

export function Numero({ n }: { n: number | string }) {
  return (
    <span
      className="text-[12px] font-semibold tracking-[0.1px]"
      style={{ ...mono, color: C.primary }}
    >
      {String(n).padStart(2, '0')}
    </span>
  );
}
