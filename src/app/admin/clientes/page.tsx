import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Order, Profile, SiteProject, Tier } from '@/lib/types';
import { TIER_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const STATUS_CHIP: Record<string, { bg: string; fg: string; label: string }> = {
  ativo: { bg: C.successContainer, fg: C.onSuccessContainer, label: 'Ativo' },
  pendente: { bg: C.pendingContainer, fg: C.onPendingContainer, label: 'Pendente' },
  atrasado: { bg: C.warningContainer, fg: C.onWarningContainer, label: 'Em tolerância' },
  cancelado: { bg: C.errorContainer, fg: C.onErrorContainer, label: 'Suspenso' },
};

export default async function AdminClientes() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: profilesData }, { data: projectsData }, { data: ordersData }] = await Promise.all([
    admin
      .from('profiles')
      .select('*')
      .eq('role', 'client')
      .order('created_at', { ascending: false }),
    admin.from('site_projects').select('*'),
    admin.from('orders').select('id, tier'),
  ]);
  const profiles = (profilesData ?? []) as Profile[];
  const projects = (projectsData ?? []) as SiteProject[];
  const tierByOrder = new Map<string, Tier>();
  for (const o of (ordersData ?? []) as Pick<Order, 'id' | 'tier'>[]) tierByOrder.set(o.id, o.tier);
  const byClient = new Map<string, SiteProject>();
  for (const p of projects) {
    if (!p.client_id || byClient.has(p.client_id)) continue;
    byClient.set(p.client_id, p);
  }
  const inGood = profiles.filter((u) => byClient.get(u.id ?? '')?.monthly_status === 'ativo').length;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Gestão de clientes
        </h1>
        <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
          {profiles.length} cliente{profiles.length === 1 ? '' : 's'} ativo{profiles.length === 1 ? '' : 's'}
        </span>
      </div>

      <section
        className="rounded-[12px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div
          className="p-5 flex flex-wrap items-center justify-between gap-4"
          style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
        >
          <input
            type="search"
            placeholder="Buscar por nome, negócio ou e-mail..."
            className="w-full sm:w-80 rounded-[8px] px-3.5 py-2 text-[13px] outline-none"
            style={{
              backgroundColor: C.surfaceContainerLow,
              border: `1px solid ${C.outlineVariant}`,
              color: C.onSurface,
              ...body,
            }}
          />
          <div className="flex gap-2">
            <span
              className="px-3 py-1.5 rounded-full text-[12px] font-semibold"
              style={{ backgroundColor: C.inverseSurface, color: C.inverseOnSurface, ...body }}
            >
              Todos ({profiles.length})
            </span>
            <span
              className="px-3 py-1.5 rounded-full text-[12px] font-semibold"
              style={{ backgroundColor: C.surfaceContainerLow, color: C.onSurface, ...body }}
            >
              Em dia ({inGood})
            </span>
          </div>
        </div>
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead style={{ backgroundColor: C.surfaceContainerLow }}>
              <tr>
                <Th>Cliente / Negócio</Th>
                <Th>Canais de contato</Th>
                <Th>Projeto</Th>
                <Th>Situação</Th>
              </tr>
            </thead>
            <tbody>
              {profiles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-6 text-center">
                    <span style={{ color: C.onSurfaceVariant, ...body }}>
                      Nenhum cliente cadastrado.
                    </span>
                  </td>
                </tr>
              ) : (
                profiles.map((p, i) => {
                  const proj = byClient.get(p.id);
                  const chip = STATUS_CHIP[proj?.monthly_status ?? 'pendente'] ?? STATUS_CHIP.pendente;
                  return (
                    <tr
                      key={p.id}
                      style={
                        i < profiles.length - 1
                          ? { borderBottom: `1px solid ${C.outlineVariant}` }
                          : undefined
                      }
                    >
                      <td className="px-5 py-4">
                        <strong
                          className="block text-[14px]"
                          style={{ color: C.onSurface, ...body, fontWeight: 600 }}
                        >
                          {p.name ?? p.email?.split('@')[0] ?? 'Cliente'}
                        </strong>
                        <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                          {p.email ?? '—'}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
                        {p.phone ? `WhatsApp ${p.phone}` : '—'}
                      </td>
                      <td className="px-5 py-4 text-[13px]" style={mono}>
                        {proj
                          ? `MC-${String(proj.id).slice(0, 3).toUpperCase()} · ${TIER_LABELS[tierByOrder.get(proj.order_id) ?? 'basico']}`
                          : 'Sem projeto'}
                      </td>
                      <td className="px-5 py-4">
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
      </section>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th
      className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2px]"
      style={{ color: C.onSurfaceVariant, ...body }}
    >
      {children}
    </th>
  );
}
