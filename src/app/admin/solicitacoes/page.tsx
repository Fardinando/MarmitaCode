import { requireAdmin } from '@/lib/auth';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminSolicitacoes() {
  await requireAdmin();

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Solicitações e suporte
      </HeadlineLg>
      <BodyLg className="mb-8">Pedidos de ajuste dos clientes.</BodyLg>

      <div
        className="p-10 rounded-[16px] text-center"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px dashed ${C.outlineVariant}`,
        }}
      >
        <Icon name="edit_note" style={{ fontSize: 40, color: C.onSurfaceVariant }} />
        <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
          Fila de solicitações
        </TitleMd>
        <BodyMd>
          Quando houver uma tabela <code>client_requests</code>, as solicitações aparecerão aqui.
        </BodyMd>
      </div>
    </div>
  );
}
