import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { Order, SiteProject } from '@/lib/types';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function VerificarPix({
  searchParams,
}: {
  searchParams: Promise<{ check?: string }>;
}) {
  const { check } = await searchParams;
  const user = await requireUser();
  const supabase = await createClient();
  const [{ data: pending }, { data: projects }] = await Promise.all([
    supabase
      .from('orders')
      .select('*')
      .eq('client_id', user.id)
      .eq('status', 'aguardando_pagamento')
      .order('created_at', { ascending: false })
      .limit(1),
    supabase
      .from('site_projects')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);
  const order = (pending?.[0] ?? null) as Order | null;
  const project = (projects?.[0] ?? null) as SiteProject | null;
  const reference = order
    ? `MP-${String(order.id).slice(0, 6).toUpperCase()}-PIX`
    : 'MP-SEM-PENDENTE';
  const projectCode = project
    ? `MC-${String(project.id).slice(0, 3).toUpperCase()}`
    : '—';
  const value = order ? Number(order.total_paid) : 47.9;

  return (
    <div className="flex flex-col gap-6">
      {/* Topbar local */}
      <div className="flex items-center gap-3">
        <Link
          href="/cliente/financeiro"
          aria-label="Voltar ao Financeiro"
          className="p-2 rounded-[8px]"
          style={{ backgroundColor: C.surfaceContainerLow, color: C.onSurface }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
            arrow_back
          </span>
        </Link>
        <h1
          className="text-[20px] leading-[26px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Verificação de pagamento Pix
        </h1>
      </div>

      <div className="max-w-3xl w-full mx-auto flex flex-col gap-6">
        {/* Aviso */}
        <section
          className="rounded-[10px] p-6 flex items-start gap-4"
          style={{
            backgroundColor: C.warningContainer,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <span
            className="material-symbols-outlined shrink-0"
            style={{ fontSize: 28, color: C.onWarningContainer }}
          >
            warning
          </span>
          <div className="flex flex-col gap-2">
            <h2
              className="text-[18px] leading-[24px]"
              style={{ color: C.onWarningContainer, fontFamily: '"Alata", sans-serif' }}
            >
              Pagou via Pix? Atenção!
            </h2>
            <p
              className="text-[13px]"
              style={{ color: C.onWarningContainer, ...body }}
            >
              Devido ao funcionamento da integração com o Mercado Pago, após realizar o pagamento,
              volte a esta página e clique em “Já fiz o pagamento” para solicitar a verificação da
              sua transação. A liberação ocorrerá após a confirmação do pagamento.
            </p>
          </div>
        </section>

        {/* Resumo */}
        <section
          className="rounded-[12px] p-6 flex flex-col gap-4"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-2 pb-4"
            style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
          >
            <div>
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Transação Mercado Pago
              </span>
              <span
                className="text-[14px]"
                style={{ color: C.onSurface, ...mono, fontWeight: 600 }}
              >
                {reference}
              </span>
            </div>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold"
              style={{
                backgroundColor:
                  check === 'requested' ? C.infoContainer : C.pendingContainer,
                color:
                  check === 'requested' ? C.onInfoContainer : C.onPendingContainer,
                ...body,
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 14 }}>
                {check === 'requested' ? 'sync' : 'hourglass_top'}
              </span>
              {check === 'requested'
                ? 'Verificação solicitada'
                : 'Aguardando verificação'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Serviço
              </span>
              <span
                className="text-[14px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Renovação mensal · {projectCode}
              </span>
            </div>
            <div>
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Valor
              </span>
              <span
                className="text-[18px] tabular-nums"
                style={{ color: C.onSurface, ...mono, fontWeight: 600 }}
              >
                R$ {value.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <div>
              <span
                className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Método
              </span>
              <span
                className="text-[14px] font-semibold"
                style={{ color: C.onSurface, ...body }}
              >
                Pix (Mercado Pago)
              </span>
            </div>
          </div>

          <div
            className="pt-4 flex flex-wrap items-center justify-between gap-3"
            style={{ borderTop: `1px solid ${C.outlineVariant}` }}
          >
            <form action="/api/billing/verify-pix" method="post">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px]"
                style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  fact_check
                </span>
                <span className="text-[14px] font-semibold">Já fiz o pagamento</span>
              </button>
            </form>
            <Link
              href="/cliente"
              className="text-[14px] font-semibold"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Voltar ao portal
            </Link>
          </div>
        </section>

        {/* Estados possíveis */}
        <section className="flex flex-col gap-3">
          <h3
            className="text-[14px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            Estados possíveis após solicitar verificação
          </h3>

          {check === 'requested' && (
            <div
              className="p-4 rounded-[10px] flex items-start gap-3"
              style={{
                backgroundColor: C.pendingContainer,
                color: C.onPendingContainer,
              }}
            >
              <span className="material-symbols-outlined shrink-0" style={{ fontSize: 20 }}>
                schedule
              </span>
              <div>
                <strong
                  className="text-[14px] font-semibold block"
                  style={{ ...body }}
                >
                  Ainda não confirmado pelo gateway
                </strong>
                <span className="text-[13px]" style={body}>
                  A solicitação de verificação foi enviada. Assim que o Mercado Pago confirmar o
                  recebimento, o serviço será liberado automaticamente.
                </span>
              </div>
            </div>
          )}

          <div
            className="p-4 rounded-[10px] flex items-start gap-3"
            style={{
              backgroundColor: C.successContainer,
              color: C.onSuccessContainer,
            }}
          >
            <span className="material-symbols-outlined shrink-0" style={{ fontSize: 20 }}>
              check_circle
            </span>
            <div>
              <strong
                className="text-[14px] font-semibold block"
                style={{ ...body }}
              >
                Exemplo de estado confirmado (só aparece depois do retorno do Mercado Pago)
              </strong>
              <span className="text-[13px]" style={body}>
                Pagamento confirmado. Seu período de serviço foi atualizado e o site permanece
                ativo.
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
