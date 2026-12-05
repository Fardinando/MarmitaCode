import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Order } from '@/lib/types';
import { STATUS_LABELS, TIER_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const PAID = ['pago', 'briefing_recebido', 'em_producao', 'publicado', 'manutencao'];

export default async function AdminPedidos() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: ordersData }, { data: profilesData }] = await Promise.all([
    admin.from('orders').select('*').order('created_at', { ascending: false }),
    admin.from('profiles').select('id, name, email'),
  ]);
  const orders = (ordersData ?? []) as Order[];
  const names = new Map<string, string>();
  for (const p of profilesData ?? []) {
    const row = p as { id: string | null; name?: string | null; email?: string | null };
    if (!row.id) continue;
    names.set(row.id, row.name ?? row.email?.split('@')[0] ?? '—');
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Pedidos e orçamentos
        </h1>
        <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
          {orders.length} entrada{orders.length === 1 ? '' : 's'}
        </span>
      </div>

      <section
        className="rounded-[12px] overflow-hidden"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead style={{ backgroundColor: C.surfaceContainerLow }}>
              <tr>
                <Th>Código</Th>
                <Th>Solicitante</Th>
                <Th>Tipo / Plano</Th>
                <Th>Taxa inicial</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-6 text-center">
                    <span style={{ color: C.onSurfaceVariant, ...body }}>
                      Nenhum pedido ainda.
                    </span>
                  </td>
                </tr>
              ) : (
                orders.map((o, i) => {
                  const isPaid = PAID.includes(o.status);
                  return (
                    <tr
                      key={o.id}
                      style={
                        i < orders.length - 1
                          ? { borderBottom: `1px solid ${C.outlineVariant}` }
                          : undefined
                      }
                    >
                      <td className="px-5 py-4 text-[12px]" style={mono}>
                        PED-{String(o.id).slice(0, 4).toUpperCase()}
                      </td>
                      <td className="px-5 py-4">
                        <strong
                          className="block text-[14px]"
                          style={{ color: C.onSurface, ...body, fontWeight: 600 }}
                        >
                          {names.get(o.client_id ?? '') ?? '—'}
                        </strong>
                        <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                          {new Date(o.created_at).toLocaleDateString('pt-BR')}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-[13px]" style={{ color: C.onSurface, ...body }}>
                        Contratação · {TIER_LABELS[o.tier]}
                      </td>
                      <td
                        className="px-5 py-4 text-[13px] tabular-nums"
                        style={{ color: C.onSurface, ...mono }}
                      >
                        R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                          style={{
                            backgroundColor: isPaid ? C.successContainer : C.infoContainer,
                            color: isPaid ? C.onSuccessContainer : C.onInfoContainer,
                            ...body,
                          }}
                        >
                          {isPaid ? 'Pago e convertido' : STATUS_LABELS[o.status as never] ?? o.status}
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
