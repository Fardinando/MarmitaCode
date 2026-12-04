import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { signUpAndLinkOrder } from './actions';
import { C, Display, BodyLg, body, mono, Icon } from '@/components/ui';

export const metadata = { title: 'Criar conta — Pedido confirmado' };
export const dynamic = 'force-dynamic';

export default async function CriarContaPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; error?: string }>;
}) {
  const { order: orderId, error } = await searchParams;

  if (!orderId) notFound();

  const admin = createAdminClient();
  const { data: order } = await admin
    .from('orders')
    .select('id, client_id, status, contact_email, contact_name, template_slug, total_paid')
    .eq('id', orderId)
    .maybeSingle();

  if (!order) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    if (!order.client_id) {
      await admin.from('orders').update({ client_id: user.id }).eq('id', orderId);
      await admin.from('site_projects').update({ client_id: user.id }).eq('order_id', orderId);
    }
    redirect(`/briefing/${orderId}`);
  }

  if (order.client_id) {
    redirect(`/login?next=${encodeURIComponent(`/briefing/${orderId}`)}`);
  }

  const isPending = order.status === 'aguardando_pagamento';

  return (
    <main
      className="min-h-screen px-6 py-16 md:py-20"
      style={{ backgroundColor: C.surfaceContainerLow, color: C.onSurface }}
    >
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8">
          <div
            className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
            style={
              isPending
                ? { backgroundColor: C.pendingContainer, color: C.onPendingContainer }
                : { backgroundColor: C.successContainer, color: C.onSuccessContainer }
            }
          >
            <Icon name={isPending ? 'schedule' : 'check_circle'} style={{ fontSize: 28 }} />
          </div>
          <Display className="!text-[26px] !leading-[32px] md:!text-[30px] md:!leading-[36px] mb-3">
            {isPending ? 'Pagamento em processamento' : 'Pagamento confirmado'}
          </Display>
          <BodyLg style={{ color: C.onSurfaceVariant }} className="!text-[14px] !leading-[22px]">
            {isPending
              ? 'Enquanto o pagamento confirma, já pode criar sua conta. Assim que confirmar, vai direto pro briefing.'
              : 'Último passo: crie sua conta pra acessar o briefing e acompanhar o site.'}
          </BodyLg>
        </div>

        <div
          className="mb-6 p-5 rounded-[14px] text-[14px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <Row label="Pedido" value={`#${order.id.slice(0, 8)}`} useMono />
          <Row label="Template" value={order.template_slug ?? 'Personalizado'} />
          <Row
            label="Pago"
            value={`R$ ${Number(order.total_paid).toFixed(2).replace('.', ',')}`}
            useMono
            emph
          />
        </div>

        {error && (
          <div
            className="mb-5 px-4 py-3 rounded-[10px] text-[13px]"
            style={{
              backgroundColor: C.errorContainer,
              color: C.onErrorContainer,
              border: `1px solid ${C.error}`,
              ...body,
            }}
          >
            {error}
          </div>
        )}

        <form action={signUpAndLinkOrder} className="space-y-4">
          <input type="hidden" name="orderId" value={orderId} />
          <Field label="Seu e-mail (do pagamento)">
            <input
              type="email"
              value={order.contact_email ?? ''}
              disabled
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none opacity-60"
              style={{
                backgroundColor: C.surfaceContainerLow,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
            <Hint>Pra manter o vínculo com o pagamento, usamos o mesmo e-mail.</Hint>
          </Field>

          <Field label="Nome">
            <input
              name="name"
              type="text"
              defaultValue={order.contact_name ?? ''}
              placeholder="Seu nome"
              required
              maxLength={120}
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
          </Field>

          <Field label="Crie uma senha">
            <input
              name="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              required
              minLength={6}
              maxLength={200}
              autoComplete="new-password"
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
            <Hint>
              <Icon name="lock" style={{ fontSize: 14, verticalAlign: '-2px' }} /> Use pra entrar depois em /conta.
            </Hint>
          </Field>

          <button
            type="submit"
            className="w-full py-4 rounded-[12px] font-semibold text-[14px] transition-colors"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Criar conta e ir pro briefing →
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            href={`/login?next=${encodeURIComponent(`/briefing/${orderId}`)}`}
            className="text-[13px]"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Já tem conta com esse e-mail?{' '}
            <span style={{ color: C.primary, textDecoration: 'underline' }}>Faça login</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span
        className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      {children}
    </label>
  );
}

function Hint({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="block text-[12px] mt-2"
      style={{ color: C.onSurfaceVariant, ...body }}
    >
      {children}
    </span>
  );
}

function Row({ label, value, useMono, emph }: { label: string; value: string; useMono?: boolean; emph?: boolean }) {
  return (
    <div className="flex justify-between py-1.5">
      <span style={{ color: C.onSurfaceVariant, ...body }}>{label}</span>
      <span
        className="font-semibold"
        style={{
          color: emph ? C.primary : C.onSurface,
          ...(useMono ? mono : body),
        }}
      >
        {value}
      </span>
    </div>
  );
}
