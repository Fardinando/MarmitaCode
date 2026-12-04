import { requireAdmin } from '@/lib/auth';
import {
  C,
  HeadlineLg,
  BodyLg,
  BodyMd,
  Icon,
  TitleMd,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminAuditoria() {
  await requireAdmin();

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Histórico de atividades
      </HeadlineLg>
      <BodyLg className="mb-8">Trilha de auditoria de ações na plataforma.</BodyLg>

      <div
        className="p-10 rounded-[16px] text-center"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px dashed ${C.outlineVariant}`,
        }}
      >
        <Icon name="history" style={{ fontSize: 40, color: C.onSurfaceVariant }} />
        <TitleMd className="mt-3 mb-2" style={{ color: C.onSurface }}>
          Trilha de auditoria
        </TitleMd>
        <BodyMd>
          Ainda não há uma tabela <code>audit_log</code> ligada. Quando criarmos, os eventos
          aparecem aqui.
        </BodyMd>
      </div>
    </div>
  );
}
