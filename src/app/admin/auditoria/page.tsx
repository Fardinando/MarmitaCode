import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

type AuditEntry = {
  id: number;
  actor_id: string | null;
  action: string;
  target_type: string | null;
  target_id: string | null;
  meta: Record<string, unknown> | null;
  created_at: string;
};

export default async function AdminAuditoria() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: entriesData }, { data: profilesData }] = await Promise.all([
    admin.from('audit_log').select('*').order('created_at', { ascending: false }).limit(100),
    admin.from('profiles').select('id, name, email'),
  ]);
  const entries = (entriesData ?? []) as AuditEntry[];
  const names = new Map<string, string>();
  for (const p of profilesData ?? []) {
    const r = p as { id: string; name?: string | null; email?: string | null };
    names.set(r.id, r.name ?? r.email?.split('@')[0] ?? 'Sistema');
  }

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Histórico de atividades
      </h1>

      <section
        className="rounded-[12px] p-6 flex flex-col gap-4"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        {entries.length === 0 ? (
          <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Sem registros ainda.
          </p>
        ) : (
          <ul className="flex flex-col">
            {entries.map((e, i) => (
              <li
                key={e.id}
                className="py-4 flex flex-wrap items-center justify-between gap-2"
                style={
                  i < entries.length - 1
                    ? { borderBottom: `1px solid ${C.outlineVariant}` }
                    : undefined
                }
              >
                <div className="min-w-0">
                  <strong
                    className="block text-[13px]"
                    style={{ color: C.onSurface, ...body, fontWeight: 600 }}
                  >
                    {e.action}
                  </strong>
                  <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                    {e.actor_id ? names.get(e.actor_id) ?? 'Admin' : 'Sistema'}
                    {e.target_type ? ` · ${e.target_type}` : ''}
                    {e.target_id ? ` ${String(e.target_id).slice(0, 8)}` : ''}
                  </span>
                </div>
                <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...mono }}>
                  {new Date(e.created_at).toLocaleString('pt-BR')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
