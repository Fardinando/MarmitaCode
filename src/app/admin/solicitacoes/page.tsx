import { requireAdmin } from '@/lib/auth';
import { createAdminClient } from '@/lib/supabase/admin';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

type ClientRequest = {
  id: string;
  client_id: string;
  project_id: string | null;
  title: string;
  description: string;
  status: 'aberta' | 'em_analise' | 'em_execucao' | 'concluida' | 'recusada';
  admin_response: string | null;
  created_at: string;
};

const STATUS_CHIP: Record<ClientRequest['status'], { bg: string; fg: string; label: string }> = {
  aberta: { bg: C.pendingContainer, fg: C.onPendingContainer, label: 'Em andamento' },
  em_analise: { bg: C.infoContainer, fg: C.onInfoContainer, label: 'Em análise' },
  em_execucao: { bg: C.pendingContainer, fg: C.onPendingContainer, label: 'Em execução' },
  concluida: { bg: C.successContainer, fg: C.onSuccessContainer, label: 'Respondido' },
  recusada: { bg: C.errorContainer, fg: C.onErrorContainer, label: 'Recusada' },
};

export default async function AdminSolicitacoes() {
  await requireAdmin();
  const admin = createAdminClient();
  const [{ data: requestsData }, { data: profilesData }] = await Promise.all([
    admin.from('client_requests').select('*').order('created_at', { ascending: false }),
    admin.from('profiles').select('id, name, email'),
  ]);
  const requests = (requestsData ?? []) as ClientRequest[];
  const names = new Map<string, string>();
  for (const p of profilesData ?? []) {
    const r = p as { id: string; name?: string | null; email?: string | null };
    names.set(r.id, r.name ?? r.email?.split('@')[0] ?? '—');
  }

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Solicitações e suporte
      </h1>

      <section
        className="rounded-[12px] p-6 flex flex-col gap-4"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <h2
          className="text-[18px] leading-[24px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Fila de atendimento
        </h2>
        {requests.length === 0 ? (
          <p className="text-[13px]" style={{ color: C.onSurfaceVariant, ...body }}>
            Nenhuma solicitação aberta.
          </p>
        ) : (
          <ul className="flex flex-col">
            {requests.map((r, i) => {
              const chip = STATUS_CHIP[r.status];
              return (
                <li
                  key={r.id}
                  className="py-4 flex flex-wrap items-center justify-between gap-4"
                  style={
                    i < requests.length - 1
                      ? { borderBottom: `1px solid ${C.outlineVariant}` }
                      : undefined
                  }
                >
                  <div>
                    <span className="text-[12px]" style={{ color: C.primary, ...mono }}>
                      SOL-{String(r.id).slice(0, 4).toUpperCase()} · {names.get(r.client_id) ?? '—'}
                      {r.project_id ? ` (MC-${String(r.project_id).slice(0, 3).toUpperCase()})` : ''}
                    </span>
                    <strong
                      className="block text-[15px]"
                      style={{ color: C.onSurface, ...body, fontWeight: 600 }}
                    >
                      {r.title}
                    </strong>
                    <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                      Recebido em {new Date(r.created_at).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: chip.bg, color: chip.fg, ...body }}
                  >
                    {chip.label}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
