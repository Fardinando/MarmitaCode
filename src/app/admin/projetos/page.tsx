import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Order, Profile, SiteProject, Tier } from '@/lib/types';
import { STATUS_LABELS, TIER_LABELS } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

const STAGE_PCT: Record<string, number> = {
  aguardando_pagamento: 10,
  pago: 15,
  briefing_recebido: 30,
  em_producao: 60,
  aguardando_aprovacao: 75,
  publicado: 100,
  manutencao: 100,
  cancelado: 0,
};

function chipFor(status: string) {
  if (status === 'publicado' || status === 'manutencao')
    return { bg: C.successContainer, fg: C.onSuccessContainer, bar: C.success };
  if (status === 'aguardando_aprovacao')
    return { bg: C.pendingContainer, fg: C.onPendingContainer, bar: C.brandCaramel };
  if (status === 'em_producao' || status === 'briefing_recebido')
    return { bg: C.infoContainer, fg: C.onInfoContainer, bar: C.brandCaramel };
  return { bg: C.surfaceContainerLow, fg: C.onSurface, bar: C.primary };
}

export default async function AdminProjetos() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: projectsData }, { data: profilesData }, { data: ordersData }] = await Promise.all([
    admin.from('site_projects').select('*').order('created_at', { ascending: false }),
    admin.from('profiles').select('id, name, email'),
    admin.from('orders').select('id, tier'),
  ]);
  const projects = (projectsData ?? []) as SiteProject[];
  const tierByOrder = new Map<string, Tier>();
  for (const o of (ordersData ?? []) as Pick<Order, 'id' | 'tier'>[]) tierByOrder.set(o.id, o.tier);
  const names = new Map<string, string>();
  for (const p of profilesData ?? []) {
    const r = p as Partial<Profile> & { id: string | null };
    if (!r.id) continue;
    names.set(r.id, r.name ?? r.email?.split('@')[0] ?? '—');
  }

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Projetos em andamento
      </h1>

      {projects.length === 0 ? (
        <div
          className="p-10 rounded-[12px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <span style={{ color: C.onSurfaceVariant, ...body }}>
            Nenhum projeto ativo.
          </span>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => {
            const chip = chipFor(p.status);
            const pct = STAGE_PCT[p.status] ?? 0;
            return (
              <article
                key={p.id}
                className="rounded-[12px] p-6 flex flex-col gap-3"
                style={{
                  backgroundColor: C.surfaceContainerLowest,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
                    MC-{String(p.id).slice(0, 3).toUpperCase()}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: chip.bg, color: chip.fg, ...body }}
                  >
                    {STATUS_LABELS[p.status as never] ?? p.status}
                  </span>
                </div>
                <h2
                  className="text-[18px] leading-[24px]"
                  style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
                >
                  {names.get(p.client_id ?? '') ?? 'Cliente'}
                </h2>
                <p className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                  Plano {TIER_LABELS[tierByOrder.get(p.order_id) ?? 'basico']} · Progresso {pct}%
                </p>
                <div
                  className="w-full h-2 rounded-full overflow-hidden"
                  style={{ backgroundColor: C.surfaceContainer }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: chip.bar }}
                  />
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
