import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Profile, SiteProject } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

function daysBetween(from: Date, to: Date) {
  return Math.round((to.getTime() - from.getTime()) / 86400000);
}

export default async function AdminInadimplencia() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: projectsData }, { data: profilesData }] = await Promise.all([
    admin
      .from('site_projects')
      .select('*')
      .in('monthly_status', ['atrasado', 'pendente', 'cancelado'])
      .order('next_due_date', { ascending: true }),
    admin.from('profiles').select('id, name, email'),
  ]);
  const projects = ((projectsData ?? []) as SiteProject[]).filter((p) => p.client_id);
  const names = new Map<string, string>();
  for (const p of profilesData ?? []) {
    const r = p as Partial<Profile> & { id: string | null };
    if (!r.id) continue;
    names.set(r.id, r.name ?? r.email?.split('@')[0] ?? '—');
  }
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Inadimplência e tolerância
      </h1>

      <section className="flex flex-wrap items-center gap-2">
        <Chip bg={C.primary} fg={C.onPrimary}>Todos ({projects.length})</Chip>
        <Chip bg={C.warningContainer} fg={C.onWarningContainer}>Em tolerância</Chip>
        <Chip bg={C.pendingContainer} fg={C.onPendingContainer}>Suspensão pendente</Chip>
        <Chip bg={C.errorContainer} fg={C.onErrorContainer}>Suspenso</Chip>
        <Chip bg={C.infoContainer} fg={C.onInfoContainer}>Pagamento em verificação</Chip>
        <Chip bg={C.successContainer} fg={C.onSuccessContainer}>Regularizado</Chip>
      </section>

      <div
        className="w-full overflow-x-auto rounded-[12px]"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <table className="w-full text-left border-collapse">
          <thead style={{ backgroundColor: C.surfaceContainerLow }}>
            <tr>
              <Th>Cliente / Negócio</Th>
              <Th>Projeto</Th>
              <Th>Valor</Th>
              <Th>Vencimento / Atraso</Th>
              <Th>Status do site</Th>
            </tr>
          </thead>
          <tbody>
            {projects.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center">
                  <span style={{ color: C.onSurfaceVariant, ...body }}>
                    Nada em atraso. Tudo em dia.
                  </span>
                </td>
              </tr>
            ) : (
              projects.map((p, i) => {
                const due = p.next_due_date ? new Date(p.next_due_date + 'T00:00:00Z') : null;
                const delta = due ? daysBetween(today, due) : null;
                const late = delta !== null && delta < 0;
                const inTolerance = delta !== null && delta >= -7 && delta < 0;
                const chip = p.monthly_status === 'cancelado'
                  ? { bg: C.errorContainer, fg: C.onErrorContainer, label: 'Suspenso' }
                  : late && !inTolerance
                  ? { bg: C.pendingContainer, fg: C.onPendingContainer, label: 'Suspensão pendente' }
                  : inTolerance
                  ? { bg: C.warningContainer, fg: C.onWarningContainer, label: 'Em tolerância (Ativo)' }
                  : { bg: C.infoContainer, fg: C.onInfoContainer, label: 'Pagamento em verificação' };
                return (
                  <tr
                    key={p.id}
                    style={
                      i < projects.length - 1
                        ? { borderBottom: `1px solid ${C.outlineVariant}` }
                        : undefined
                    }
                  >
                    <td className="px-4 py-3.5">
                      <strong className="block text-[13px]" style={{ color: C.onSurface, ...body, fontWeight: 600 }}>
                        {names.get(p.client_id ?? '') ?? '—'}
                      </strong>
                    </td>
                    <td className="px-4 py-3.5 text-[12px]" style={mono}>
                      MC-{String(p.id).slice(0, 3).toUpperCase()}
                    </td>
                    <td className="px-4 py-3.5 text-[13px] tabular-nums" style={{ color: C.onSurface, ...mono }}>
                      R$ 47,90
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="block text-[12px]" style={mono}>
                        {due ? due.toLocaleDateString('pt-BR') : '—'}
                      </span>
                      <span
                        className="text-[12px]"
                        style={{
                          color: delta !== null && delta < -7 ? C.error : C.warning,
                          ...body,
                        }}
                      >
                        {delta === null ? '—' : delta < 0 ? `${Math.abs(delta)} dias em atraso` : `vence em ${delta} dias`}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                        style={{ backgroundColor: chip.bg, color: chip.fg, ...body }}
                      >
                        {chip.label}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Chip({ bg, fg, children }: { bg: string; fg: string; children: React.ReactNode }) {
  return (
    <span
      className="px-3 py-1.5 rounded-full text-[12px] font-semibold"
      style={{ backgroundColor: bg, color: fg, ...body }}
    >
      {children}
    </span>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th
      className="px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2px]"
      style={{ color: C.onSurfaceVariant, ...body }}
    >
      {children}
    </th>
  );
}
