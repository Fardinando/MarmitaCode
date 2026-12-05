import Link from 'next/link';
import { C, Display, BodyLg, PrimaryBtn, GhostBtn, Icon } from '@/components/ui';

export const metadata = { title: 'Pagamento não aprovado' };

export default async function FalhaPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <div className="max-w-xl w-full text-center">
        <div
          className="w-20 h-20 mx-auto mb-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: C.errorContainer, color: C.onErrorContainer }}
        >
          <Icon name="error" style={{ fontSize: 36 }} />
        </div>
        <Display className="mb-4">Pagamento não aprovado</Display>
        <BodyLg className="mb-10" style={{ color: C.onSurfaceVariant }}>
          Não conseguimos processar seu pagamento. Pode ser limite, dados incorretos ou recusa do banco.
          Seu pedido continua salvo — você pode tentar de novo quando quiser.
        </BodyLg>
        <div className="flex gap-3 justify-center flex-wrap">
          {order && <PrimaryBtn href="/cliente/conta">Tentar de novo</PrimaryBtn>}
          <GhostBtn href="/">Voltar ao início</GhostBtn>
        </div>
      </div>
    </main>
  );
}
