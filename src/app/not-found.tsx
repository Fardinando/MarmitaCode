import Link from 'next/link';
import { C, body, mono } from '@/components/ui';

export const metadata = { title: 'Página não encontrada — MarmitaCode' };

export default function NotFound() {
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
          style={{ backgroundColor: C.brandCream, color: C.primary, ...mono }}
        >
          Erro 404
        </span>
        <h1
          className="text-[28px] md:text-[34px] leading-tight"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Página não encontrada
        </h1>
        <p className="text-[14px]" style={{ color: C.onSurfaceVariant, ...body }}>
          O endereço que você tentou acessar não existe ou foi movido.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Ir para o início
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
            Falar com suporte
          </Link>
        </div>
      </div>
    </main>
  );
}
