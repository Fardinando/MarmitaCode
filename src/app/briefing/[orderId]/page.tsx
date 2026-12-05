import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { BriefingForm } from '@/components/BriefingForm';
import {
  C,
  Display,
  BodyLg,
  BodyMd,
  PrimaryBtn,
  GhostBtn,
  Icon,
  body,
} from '@/components/ui';

export const metadata = { title: 'Briefing' };
export const dynamic = 'force-dynamic';

export default async function BriefingPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/briefing/${encodeURIComponent(orderId)}`);
  }

  const admin = createAdminClient();
  const { data: order } = await admin
    .from('orders')
    .select('id, client_id, status, template_slug, briefing, templates(name)')
    .eq('id', orderId)
    .single();

  if (!order) notFound();

  const shell = (children: React.ReactNode) => (
    <main
      className="min-h-screen px-6 py-16 md:py-20 flex items-center justify-center"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <div className="max-w-md w-full text-center">{children}</div>
    </main>
  );

  if (order.client_id !== user.id) {
    return shell(
      <>
        <div
          className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center"
          style={{ backgroundColor: C.errorContainer, color: C.onErrorContainer }}
        >
          <Icon name="block" style={{ fontSize: 30 }} />
        </div>
        <Display className="!text-[28px] !leading-[34px] md:!text-[32px] md:!leading-[38px] mb-3">
          Acesso negado
        </Display>
        <BodyLg className="mb-8">Este pedido não pertence à sua conta.</BodyLg>
        <PrimaryBtn href="/cliente/conta">Ir pra minha conta</PrimaryBtn>
      </>,
    );
  }

  if (order.status === 'aguardando_pagamento') {
    return shell(
      <>
        <div
          className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center"
          style={{ backgroundColor: C.pendingContainer, color: C.onPendingContainer }}
        >
          <Icon name="schedule" style={{ fontSize: 30 }} />
        </div>
        <Display className="!text-[28px] !leading-[34px] md:!text-[32px] md:!leading-[38px] mb-3">
          Pagamento em processamento
        </Display>
        <BodyLg className="mb-6">
          Assim que o Mercado Pago confirmar o pagamento (Pix pode levar até 5 min, cartão é
          instantâneo), esta página libera o briefing automaticamente.
        </BodyLg>
        <BodyMd className="mb-8">Pedido #{order.id.slice(0, 8)}</BodyMd>
        <div className="flex justify-center gap-3 flex-wrap">
          <GhostBtn href="/cliente/conta">Ver meus pedidos</GhostBtn>
          <Link
            href={`/briefing/${orderId}`}
            className="text-[13px] font-semibold"
            style={{ color: C.primary, ...body, textDecoration: 'underline' }}
          >
            Atualizar agora
          </Link>
        </div>
      </>,
    );
  }

  const briefingAlreadyFilled =
    order.briefing && typeof order.briefing === 'object' && 'confirmed_at' in order.briefing;

  if (briefingAlreadyFilled) {
    return shell(
      <>
        <div
          className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center"
          style={{ backgroundColor: C.successContainer, color: C.onSuccessContainer }}
        >
          <Icon name="check_circle" style={{ fontSize: 30 }} />
        </div>
        <Display className="!text-[28px] !leading-[34px] md:!text-[32px] md:!leading-[38px] mb-3">
          Briefing recebido
        </Display>
        <BodyLg className="mb-8">
          Já estamos cuidando do seu site. Em breve você recebe o cronograma pelo WhatsApp.
        </BodyLg>
        <PrimaryBtn href="/cliente/conta">Minha conta</PrimaryBtn>
      </>,
    );
  }

  const templateName =
    (Array.isArray(order.templates)
      ? order.templates[0]?.name
      : (order.templates as { name?: string } | null)?.name) ??
    order.template_slug ??
    'Projeto personalizado';

  return (
    <main
      className="min-h-screen px-6 py-12 md:py-20"
      style={{ backgroundColor: C.surface, color: C.onSurface }}
    >
      <BriefingForm
        orderId={orderId}
        templateName={templateName}
        initialData={(order.briefing as Record<string, unknown>) ?? {}}
      />
    </main>
  );
}
