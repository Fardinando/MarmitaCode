import Link from 'next/link';
import { C, body } from '@/components/ui';

export const metadata = { title: 'Site suspenso — MarmitaCode' };

export default function Suspenso() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <section
        className="max-w-lg w-full rounded-[16px] p-8 text-center flex flex-col items-center gap-4"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <span
          className="px-3 py-1 rounded-full text-[12px] font-semibold"
          style={{ backgroundColor: C.errorContainer, color: C.onErrorContainer, ...body }}
        >
          Acesso negado (403)
        </span>
        <h1
          className="text-[24px] leading-[30px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Permissão necessária
        </h1>
        <p className="text-[14px]" style={{ color: C.onSurfaceVariant, ...body }}>
          Você não tem permissão para acessar esta área. Entre com uma conta autorizada ou volte ao início.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/login"
            className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Ir para o login
          </Link>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{
              backgroundColor: C.surfaceContainerLow,
              color: C.onSurface,
              border: `1px solid ${C.outlineVariant}`,
              ...body,
            }}
          >
            Voltar ao início
          </Link>
        </div>
      </section>
    </main>
  );
}
