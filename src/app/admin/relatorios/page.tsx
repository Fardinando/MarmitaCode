import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { AdminMetrics } from '@/components/AdminMetrics';
import { C, HeadlineLg, BodyLg } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminRelatorios() {
  await requireAdmin();
  const admin = createAdminClient();
  const [
    { data: orders },
    { data: projects },
    { count: clientsCount },
    { count: templatesCount },
  ] = await Promise.all([
    admin.from('orders').select('id, status, total_paid, created_at, template_slug, tier'),
    admin.from('site_projects').select('id, status, monthly_status, created_at'),
    admin.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
    admin.from('templates').select('*', { count: 'exact', head: true }).eq('active', true),
  ]);

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Relatórios
      </HeadlineLg>
      <BodyLg className="mb-8">Receita, status, top templates.</BodyLg>

      <AdminMetrics
        orders={orders ?? []}
        projects={projects ?? []}
        clientsCount={clientsCount ?? 0}
        templatesCount={templatesCount ?? 0}
      />
    </div>
  );
}
