import Link from 'next/link';
import { Logo } from '@/components/Logo';
import { LoginForm } from '@/components/LoginForm';
import { C, Display, BodyLg, body } from '@/components/ui';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string; mode?: string; next?: string }>;
}) {
  const { error, message, mode, next } = await searchParams;

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20"
      style={{ backgroundColor: C.surfaceContainerLow, color: C.onSurface }}
    >
      <Link href="/" className="mb-10" aria-label="Marmita Code — início">
        <Logo />
      </Link>

      <div
        className="w-full max-w-md rounded-[20px] p-8 md:p-10"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
          boxShadow: '0 12px 40px rgba(11,12,14,0.06)',
        }}
      >
        <Display className="!text-[28px] !leading-[34px] md:!text-[32px] md:!leading-[38px] mb-2">
          Acessar plataforma
        </Display>
        <BodyLg className="mb-6" style={{ color: C.onSurfaceVariant }}>
          Gerencie seus pedidos, sites e mensalidades.
        </BodyLg>

        {error && (
          <div
            className="mb-5 px-4 py-3 rounded-[10px] text-[13px]"
            style={{
              backgroundColor: C.errorContainer,
              color: C.onErrorContainer,
              border: `1px solid ${C.error}`,
              ...body,
            }}
          >
            {error}
          </div>
        )}
        {message && (
          <div
            className="mb-5 px-4 py-3 rounded-[10px] text-[13px]"
            style={{
              backgroundColor: C.successContainer,
              color: C.onSuccessContainer,
              border: `1px solid ${C.success}`,
              ...body,
            }}
          >
            {message}
          </div>
        )}

        <LoginForm defaultMode={mode === 'signup' ? 'signup' : 'signin'} next={next ?? '/conta'} />
      </div>

      <Link
        href="/"
        className="mt-8 text-[13px] font-semibold"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        ← Voltar ao site
      </Link>
    </main>
  );
}
