import Link from 'next/link';
import { C, body, mono } from '@/components/ui';

export const metadata = { title: 'Erro interno — MarmitaCode' };

export default function Erro500() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <div
        className="max-w-lg w-full rounded-[16px] p-8 text-center flex flex-col items-center gap-5"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div
          className="w-16 h-16 rounded-[12px] flex items-center justify-center"
          style={{ backgroundColor: C.inverseSurface, color: C.brandCaramel, ...mono, fontWeight: 700, fontSize: 20 }}
        >
          MC
        </div>
        <span
          className="px-3 py-1 rounded-full text-[13px]"
          style={{ backgroundColor: C.errorContainer, color: C.onErrorContainer, ...mono }}
        >
          Erro 500
        </span>
        <h1
          className="text-[28px] md:text-[34px] leading-tight"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Algo não saiu como esperado
        </h1>
        <p className="text-[14px]" style={{ color: C.onSurfaceVariant, ...body }}>
          Tivemos uma instabilidade temporária ao processar sua solicitação. Tente novamente em alguns instantes.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Tentar novamente
          </Link>
          <Link
            href="/contato"
            className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{
              backgroundColor: C.surfaceContainerLow,
              color: C.onSurface,
              border: `1px solid ${C.outlineVariant}`,
              ...body,
            }}
          >
            Central de ajuda
          </Link>
        </div>
      </div>
    </main>
  );
}
