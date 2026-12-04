import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import type { SiteProject } from '@/lib/types';
import { RenewButton } from '@/components/RenewButton';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

function daysUntil(iso: string | null): number | null {
  if (!iso) return null;
  const due = new Date(iso + 'T00:00:00Z').getTime();
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return Math.round((due - today.getTime()) / 86400000);
}

export default async function Assinaturas() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('site_projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false });
  const projects = (data ?? []) as SiteProject[];

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Assinaturas e renovação
      </h1>

      {projects.length === 0 ? (
        <div
          className="p-10 rounded-[16px] text-center"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px dashed ${C.outlineVariant}`,
          }}
        >
          <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Você ainda não tem assinaturas.
          </p>
        </div>
      ) : (
        projects.map((p) => {
          const remaining = daysUntil(p.next_due_date);
          return (
            <article
              key={p.id}
              className="rounded-[12px] p-6 flex flex-col gap-5"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span
                    className="text-[12px]"
                    style={{ color: C.primary, ...mono }}
                  >
                    ASS-{String(p.id).slice(0, 3).toUpperCase()} · Projeto MC-{String(p.id).slice(0, 3).toUpperCase()}
                  </span>
                  <h2
                    className="text-[24px] leading-[30px]"
                    style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
                  >
                    Website do seu projeto
                  </h2>
                </div>
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor:
                      p.monthly_status === 'ativo'
                        ? C.successContainer
                        : C.pendingContainer,
                    color:
                      p.monthly_status === 'ativo'
                        ? C.onSuccessContainer
                        : C.onPendingContainer,
                    ...body,
                  }}
                >
                  {p.monthly_status === 'ativo' ? 'Ativa' : p.monthly_status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <InfoBox label="Mensalidade" value="R$ 47,90" />
                <InfoBox label="Próximo vencimento" value={p.next_due_date ?? '—'} />
                <InfoBox
                  label="Dias restantes"
                  value={remaining !== null ? `${Math.max(0, remaining)} dias` : '—'}
                  valueColor={C.success}
                />
                <InfoBox label="Modelo de cobrança" value="Pré-paga manual" />
              </div>

              <div
                className="p-4 rounded-[10px] flex flex-wrap items-center justify-between gap-4"
                style={{
                  backgroundColor: C.brandCream,
                  border: `1px solid ${C.outlineVariant}`,
                }}
              >
                <p
                  className="text-[13px] max-w-xl"
                  style={{ color: C.onSurface, ...body }}
                >
                  A renovação mensal é iniciada manualmente por você no portal, sem débito
                  automático. Após vencer, há 7 dias de tolerância com lembretes diários por
                  WhatsApp, e-mail ou Instagram.
                </p>
                <RenewButton projectId={p.id} />
              </div>
            </article>
          );
        })
      )}
    </div>
  );
}

function InfoBox({
  label,
  value,
  valueColor,
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div
      className="p-4 rounded-[10px]"
      style={{ backgroundColor: C.surfaceContainerLow }}
    >
      <span
        className="block text-[11px] font-semibold uppercase tracking-[0.2px]"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <span
        className="text-[16px]"
        style={{
          color: valueColor ?? C.onSurface,
          ...mono,
          fontWeight: 600,
        }}
      >
        {value}
      </span>
    </div>
  );
}
