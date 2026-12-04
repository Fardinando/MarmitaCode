import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { C, HeadlineLg, TitleMd, BodyLg, BodyMd, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminClientes() {
  await requireAdmin();
  const admin = createAdminClient();
  const { data } = await admin
    .from('profiles')
    .select('id, email, role, created_at')
    .eq('role', 'client')
    .order('created_at', { ascending: false });
  const rows = data ?? [];

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Clientes
      </HeadlineLg>
      <BodyLg className="mb-8">{rows.length} contas de cliente.</BodyLg>

      <div
        className="rounded-[14px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        {rows.length === 0 ? (
          <BodyMd className="p-6 text-center">Nenhum cliente ainda.</BodyMd>
        ) : (
          rows.map((r, i) => (
            <div
              key={r.id}
              className="p-4 flex items-center justify-between gap-3 flex-wrap"
              style={
                i < rows.length - 1
                  ? { borderBottom: `1px solid ${C.outlineVariant}` }
                  : undefined
              }
            >
              <div>
                <TitleMd className="!text-[15px]" style={{ color: C.onSurface }}>
                  {r.email ?? '—'}
                </TitleMd>
                <div className="text-[12px] mt-1" style={{ color: C.onSurfaceVariant, ...mono }}>
                  {r.id}
                </div>
              </div>
              <div className="text-[12px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                {new Date(r.created_at).toLocaleDateString('pt-BR')}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
