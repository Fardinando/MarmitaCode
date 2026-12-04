import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { Order, SiteProject } from '@/lib/types';
import { STATUS_LABELS, MONTHLY_LABELS } from '@/lib/types';
import Link from 'next/link';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
  GhostBtn,
  Chip,
  body,
  mono,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function ClienteOverview() {
  const user = await requireUser();
  const supabase = await createClient();

  const [{ data: orders }, { data: projects }] = await Promise.all([
    supabase
      .from('orders')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('site_projects')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false }),
  ]);

  const oList = (orders ?? []) as Order[];
  const pList = (projects ?? []) as SiteProject[];
  const activeProjects = pList.filter((p) => p.status !== 'cancelado').length;
  const published = pList.filter((p) => p.status === 'publicado').length;

  return (
    <div className="max-w-5xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Olá, {user.email?.split('@')[0] ?? 'cliente'}
      </HeadlineLg>
      <BodyLg className="mb-8">Resumo da sua conta na MarmitaCode.</BodyLg>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        <Stat icon="folder" label="Projetos ativos" value={String(activeProjects)} />
        <Stat icon="public" label="Sites publicados" value={String(published)} />
        <Stat icon="receipt_long" label="Pedidos" value={String(oList.length)} />
        <Stat icon="payments" label="Mensalidade" value="R$ 47,90" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div
          className="p-6 rounded-[16px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <TitleMd className="mb-4" style={{ color: C.onSurface }}>
            Meus projetos
          </TitleMd>
          {pList.length === 0 ? (
            <BodyMd className="mb-4">Nenhum projeto ainda.</BodyMd>
          ) : (
            <div className="space-y-2 mb-4">
              {pList.slice(0, 3).map((p) => (
                <Link
                  key={p.id}
                  href={`/cliente/projetos/${p.id}`}
                  className="flex items-center justify-between p-3 rounded-[10px]"
                  style={{
                    backgroundColor: C.surfaceContainerLow,
                    border: `1px solid ${C.outlineVariant}`,
                  }}
                >
                  <span style={{ color: C.onSurface, ...body, fontWeight: 600 }}>
                    MC-{String(p.id).slice(0, 8)}
                  </span>
                  <Chip tone="primary">{STATUS_LABELS[p.status as never] ?? p.status}</Chip>
                </Link>
              ))}
            </div>
          )}
          <GhostBtn href="/cliente/projetos">Ver todos</GhostBtn>
        </div>

        <div
          className="p-6 rounded-[16px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <TitleMd className="mb-4" style={{ color: C.onSurface }}>
            Pedidos recentes
          </TitleMd>
          {oList.length === 0 ? (
            <BodyMd className="mb-4">Nenhum pedido ainda.</BodyMd>
          ) : (
            <div className="space-y-2 mb-4">
              {oList.slice(0, 3).map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between p-3 rounded-[10px]"
                  style={{
                    backgroundColor: C.surfaceContainerLow,
                    border: `1px solid ${C.outlineVariant}`,
                  }}
                >
                  <span style={{ color: C.onSurface, ...mono }}>
                    R$ {Number(o.total_paid).toFixed(2).replace('.', ',')}
                  </span>
                  <Chip tone="primary">{STATUS_LABELS[o.status as never] ?? o.status}</Chip>
                </div>
              ))}
            </div>
          )}
          <PrimaryBtn href="/planos" icon="arrow_forward">
            Novo pedido
          </PrimaryBtn>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div
      className="p-4 rounded-[14px]"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <Icon name={icon} style={{ fontSize: 20, color: C.primary }} />
      <div className="text-[22px] mt-2" style={{ color: C.onSurface, ...mono, fontWeight: 600 }}>
        {value}
      </div>
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.2px] mt-1"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </div>
    </div>
  );
}
