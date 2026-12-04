import { createAdminClient } from '@/lib/supabase/admin';
import { LinkButton } from './LinkButton';
import { C, HeadlineLg, BodyMd, Chip, Icon, body, mono } from '@/components/ui';

export const metadata = { title: '' };
export const dynamic = 'force-dynamic';

interface OrphanOrder {
  id: string;
  contact_email: string | null;
  contact_name: string | null;
  status: string;
  total_paid: number;
  created_at: string;
  template_slug: string | null;
}

export default async function LinkOrphansPage() {
  const admin = createAdminClient();

  const { data: orphans } = await admin
    .from('orders')
    .select('id, contact_email, contact_name, status, total_paid, created_at, template_slug')
    .is('client_id', null)
    .order('created_at', { ascending: false });

  const list = (orphans as OrphanOrder[]) ?? [];

  const { data: usersPage } = await admin.auth.admin.listUsers({ perPage: 1000 });
  const emailSet = new Set(
    (usersPage?.users ?? [])
      .map((u) => u.email?.toLowerCase().trim())
      .filter((e): e is string => !!e),
  );

  const willMatch = list.filter(
    (o) => o.contact_email && emailSet.has(o.contact_email.toLowerCase().trim()),
  );
  const wontMatch = list.filter(
    (o) => !o.contact_email || !emailSet.has(o.contact_email.toLowerCase().trim()),
  );

  return (
    <div>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <HeadlineLg style={{ color: C.onSurface }}>Vincular pedidos órfãos</HeadlineLg>
          <BodyMd className="mt-2 max-w-[60ch]">
            Pedidos feitos sem conta vinculada. Normalmente, clientes que pagaram antes de criar
            conta — ao criar conta com o mesmo e-mail, o vínculo é feito automaticamente. Aqui você
            pode forçar.
          </BodyMd>
        </div>
        <div className="flex gap-3">
          <Stat label="Total órfãos" value={list.length} />
          <Stat label="Pode vincular" value={willMatch.length} highlight />
          <Stat label="Sem conta ainda" value={wontMatch.length} />
        </div>
      </div>

      {list.length === 0 ? (
        <div
          className="p-14 rounded-[16px] text-center"
          style={{
            backgroundColor: C.successContainer,
            border: `1px solid ${C.success}`,
            color: C.onSuccessContainer,
          }}
        >
          <div className="text-[18px] font-semibold" style={body}>
            ✓ Nenhum pedido órfão
          </div>
          <BodyMd className="mt-2" style={{ color: C.onSuccessContainer }}>
            Todos os pedidos estão vinculados a contas.
          </BodyMd>
        </div>
      ) : (
        <>
          {willMatch.length > 0 && (
            <section className="mb-10">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
                <span
                  className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                  style={{ color: C.primary, ...body }}
                >
                  Prontos pra vincular
                </span>
                <LinkButton count={willMatch.length} />
              </div>
              <div className="space-y-2">
                {willMatch.map((o) => (
                  <OrphanRow key={o.id} order={o} match />
                ))}
              </div>
            </section>
          )}

          {wontMatch.length > 0 && (
            <section>
              <span
                className="text-[12px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: C.warning, ...body }}
              >
                Sem conta criada ainda
              </span>
              <div
                className="mt-4 mb-4 p-4 rounded-[12px] text-[13px] flex items-start gap-2"
                style={{
                  backgroundColor: C.warningContainer,
                  color: C.onWarningContainer,
                  border: `1px solid ${C.warning}`,
                  ...body,
                }}
              >
                <Icon name="warning" style={{ fontSize: 16, color: C.warning, flexShrink: 0, marginTop: 1 }} />
                <div>
                  Esses clientes pagaram mas ainda não criaram conta. Envie o link{' '}
                  <code style={{ color: C.primary, ...mono }}>
                    /checkout/criar-conta?order=&lt;ID&gt;
                  </code>{' '}
                  pelo WhatsApp pra eles concluírem.
                </div>
              </div>
              <div className="space-y-2">
                {wontMatch.map((o) => (
                  <OrphanRow key={o.id} order={o} match={false} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

function OrphanRow({ order, match }: { order: OrphanOrder; match: boolean }) {
  return (
    <div
      className="p-4 rounded-[12px] flex flex-wrap items-center justify-between gap-4"
      style={{
        backgroundColor: match ? C.successContainer : C.surfaceContainerLowest,
        border: `1px solid ${match ? C.success : C.outlineVariant}`,
      }}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span
            className="text-[14px] font-semibold"
            style={{ color: match ? C.onSuccessContainer : C.onSurface, ...body }}
          >
            {order.contact_name ?? 'Sem nome'}
          </span>
          <span
            className="text-[12px] flex items-center gap-1"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            <Icon name="mail" style={{ fontSize: 14 }} /> {order.contact_email ?? '(sem email)'}
          </span>
        </div>
        <div
          className="text-[12px] mt-1 flex gap-2 flex-wrap"
          style={{ color: C.onSurfaceVariant, ...body }}
        >
          <span style={mono}>#{order.id.slice(0, 8)}</span>
          <span>·</span>
          <span>{order.template_slug ?? 'Personalizado'}</span>
          <span>·</span>
          <span>{order.status}</span>
          <span>·</span>
          <span style={mono}>R$ {Number(order.total_paid).toFixed(2).replace('.', ',')}</span>
          <span>·</span>
          <span>{new Date(order.created_at).toLocaleDateString('pt-BR')}</span>
        </div>
      </div>
      {match && <Chip tone="success">Conta encontrada</Chip>}
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div
      className="px-4 py-3 rounded-[12px]"
      style={{
        backgroundColor: highlight ? C.primaryContainer : C.surfaceContainerLowest,
        border: `1px solid ${highlight ? C.primary : C.outlineVariant}`,
      }}
    >
      <div
        className="text-[11px] font-semibold uppercase tracking-[0.2px] mb-1"
        style={{ color: highlight ? C.primary : C.onSurfaceVariant, ...body }}
      >
        {label}
      </div>
      <div
        className="text-[22px] font-semibold"
        style={{ color: highlight ? C.primary : C.onSurface, ...mono }}
      >
        {value}
      </div>
    </div>
  );
}
