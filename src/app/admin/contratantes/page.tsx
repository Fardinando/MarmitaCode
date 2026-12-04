import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Profile } from '@/lib/types';
import { updateClient } from '@/app/admin/actions';
import { C, HeadlineLg, BodyMd, body, mono } from '@/components/ui';

export const metadata = { title: '' };
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 25;

export default async function AdminClientsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { page: pageStr, q } = await searchParams;
  const page = Math.max(1, Number(pageStr) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const admin = createAdminClient();
  let query = admin
    .from('profiles')
    .select('id, role, name, email, phone, created_at', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (q && q.trim()) {
    const term = `%${q.trim()}%`;
    query = query.or(`name.ilike.${term},email.ilike.${term},phone.ilike.${term}`);
  }

  const { data, count } = await query.range(from, to);
  const profiles = (data as Profile[]) ?? [];
  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (overrides: Record<string, string | number | undefined>) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    for (const [k, v] of Object.entries(overrides)) {
      if (v === undefined || v === '') params.delete(k);
      else params.set(k, String(v));
    }
    const s = params.toString();
    return s ? `?${s}` : '';
  };

  const inputStyle = {
    backgroundColor: C.surfaceContainerLowest,
    border: `1px solid ${C.outlineVariant}`,
    color: C.onSurface,
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <HeadlineLg style={{ color: C.onSurface }}>Contratantes</HeadlineLg>
        <span
          className="text-[12px] font-semibold"
          style={{ color: C.onSurfaceVariant, ...mono }}
        >
          {total} · pág. {page}/{totalPages}
        </span>
      </div>

      <form action="/admin/contratantes" method="get" className="mb-7 flex flex-wrap gap-3">
        <input
          name="q"
          defaultValue={q ?? ''}
          placeholder="Buscar por nome, e-mail ou telefone..."
          className="flex-1 min-w-[220px] px-4 py-2.5 rounded-[10px] text-[14px] outline-none"
          style={inputStyle}
        />
        <button
          className="px-5 py-2.5 rounded-[10px] text-[13px] font-semibold"
          style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
        >
          Buscar
        </button>
        {q && (
          <Link
            href="/admin/contratantes"
            className="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
              color: C.onSurface,
              ...body,
            }}
          >
            Limpar
          </Link>
        )}
      </form>

      {profiles.length === 0 ? (
        <BodyMd>Nenhum usuário encontrado.</BodyMd>
      ) : (
        <div className="space-y-3">
          {profiles.map((p) => (
            <form
              key={p.id}
              action={updateClient}
              className="rounded-[14px] p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
              }}
            >
              <input type="hidden" name="id" value={p.id} />
              <div>
                <Label>E-mail</Label>
                <span className="text-[13px] break-all" style={{ color: C.onSurface, ...mono }}>
                  {p.email}
                </span>
              </div>
              <Field name="name" label="Nome" defaultValue={p.name ?? ''} />
              <Field name="phone" label="Telefone" defaultValue={p.phone ?? ''} />
              <div className="flex gap-2">
                <select
                  name="role"
                  defaultValue={p.role}
                  className="flex-1 px-3 py-2.5 rounded-[10px] text-[14px] outline-none"
                  style={inputStyle}
                >
                  <option value="client">Cliente</option>
                  <option value="admin">Admin</option>
                </select>
                <button
                  className="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold"
                  style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
                >
                  Salvar
                </button>
              </div>
            </form>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 mt-10">
          {page > 1 && (
            <Link
              href={`/admin/contratantes${qs({ page: page - 1 })}`}
              className="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
                ...body,
              }}
            >
              ← Anterior
            </Link>
          )}
          <span
            className="text-[13px] font-semibold"
            style={{ color: C.onSurfaceVariant, ...mono }}
          >
            {page} / {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/admin/contratantes${qs({ page: page + 1 })}`}
              className="px-4 py-2.5 rounded-[10px] text-[13px] font-semibold"
              style={{
                backgroundColor: C.surfaceContainerLowest,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
                ...body,
              }}
            >
              Próxima →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ name, label, defaultValue }: { name: string; label: string; defaultValue: string }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        defaultValue={defaultValue}
        className="w-full px-3 py-2.5 rounded-[10px] text-[14px] outline-none"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
          color: C.onSurface,
        }}
      />
    </label>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
      style={{ color: C.onSurfaceVariant, ...body }}
    >
      {children}
    </span>
  );
}
