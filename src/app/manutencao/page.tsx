import { C, body, mono } from '@/components/ui';

export const metadata = { title: 'Manutenção — MarmitaCode' };

export default function Manutencao() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: C.surface }}
    >
      <section
        className="max-w-xl w-full rounded-[16px] p-8 flex flex-col items-center text-center gap-4"
        style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface }}
      >
        <div
          className="w-14 h-14 rounded-[12px] flex items-center justify-center"
          style={{ backgroundColor: C.primary, color: C.onPrimary, ...mono, fontWeight: 700, fontSize: 18 }}
        >
          MC
        </div>
        <span
          className="px-3 py-1 rounded-full text-[12px] font-semibold"
          style={{ backgroundColor: C.brandCaramel, color: C.onPrimaryContainer, ...body }}
        >
          Manutenção programada
        </span>
        <h1
          className="text-[24px] leading-[30px]"
          style={{ fontFamily: '"Alata", sans-serif' }}
        >
          Estamos preparando melhorias
        </h1>
        <p className="text-[14px]" style={{ color: 'rgba(245,246,248,0.7)', ...body }}>
          A plataforma passa por uma atualização rápida e voltará ao ar em poucos minutos. Obrigado pela paciência.
        </p>
      </section>
    </main>
  );
}
