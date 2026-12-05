import { C, Display, BodyLg, PrimaryBtn, GhostBtn, Icon } from '@/components/ui';

export const metadata = { title: 'Pagamento pendente' };

export default function PendentePage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <div className="max-w-xl w-full text-center">
        <div
          className="w-20 h-20 mx-auto mb-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: C.pendingContainer, color: C.onPendingContainer }}
        >
          <Icon name="schedule" style={{ fontSize: 36 }} />
        </div>
        <Display className="mb-4">Pagamento pendente</Display>
        <BodyLg className="mb-10" style={{ color: C.onSurfaceVariant }}>
          Recebemos seu pedido mas o pagamento ainda não foi confirmado. Comum com Pix: assim que o
          Mercado Pago confirmar, você recebe um e-mail e o site entra em produção.
        </BodyLg>
        <div className="flex gap-3 justify-center flex-wrap">
          <GhostBtn href="/cliente/conta">Minha conta</GhostBtn>
          <PrimaryBtn href="/">Voltar ao início</PrimaryBtn>
        </div>
      </div>
    </main>
  );
}
