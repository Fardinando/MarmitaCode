import Link from 'next/link';

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        header.fixed { display: none !important; }
        footer { display: none !important; }
        body > div[class*="pt-"] { padding-top: 0 !important; }
      `}</style>

      <div
        className="fixed top-0 inset-x-0 z-[100]"
        style={{ backgroundColor: '#B84B00', color: '#FFFFFF' }}
      >
        <div
          className="max-w-7xl mx-auto px-5 py-2 flex items-center justify-between gap-3 text-[12px] font-semibold"
          style={{ fontFamily: 'var(--font-instrument-sans), sans-serif' }}
        >
          <Link href="/cases" className="hover:underline shrink-0">
            ← Voltar ao portfólio MarmitaCode
          </Link>
          <span className="hidden md:block opacity-90">
            Demonstração — você pode encomendar com cores, textos e imagens personalizadas.
          </span>
        </div>
      </div>

      <div className="pt-9">{children}</div>
    </>
  );
}
