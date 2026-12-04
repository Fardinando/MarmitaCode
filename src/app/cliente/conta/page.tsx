import { requireUser } from '@/lib/auth';
import { createClient } from '@/lib/supabase/server';
import { signOut } from '@/app/login/actions';
import type { Profile } from '@/lib/types';
import { C, body } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function MinhaConta() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();
  const profile = data as Profile | null;
  const email = profile?.email ?? user.email ?? '';
  const contactEmail = email;
  const displayName = profile?.name ?? contactEmail.split('@')[0] ?? 'Cliente';
  const initials = (displayName[0] ?? 'C').toUpperCase() + (displayName[1] ?? '').toUpperCase();
  const created = user.created_at
    ? new Date(user.created_at).toLocaleDateString('pt-BR')
    : '—';

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Minha conta e canais de contato
      </h1>

      <form
        action="/api/account/update"
        method="post"
        className="rounded-[12px] p-6 md:p-8 flex flex-col gap-6"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <div
          className="flex items-center gap-4 pb-4"
          style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
        >
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-[18px] font-semibold"
            style={{
              backgroundColor: C.primary,
              color: C.onPrimary,
              fontFamily: '"Alata", sans-serif',
            }}
          >
            {initials}
          </div>
          <div>
            <h2
              className="text-[20px] leading-[26px]"
              style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
            >
              {displayName}
            </h2>
            <span
              className="text-[12px]"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Cliente desde {created}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="E-mail (notificações)"
            name="contact_email"
            type="email"
            defaultValue={contactEmail}
          />
          <Field label="E-mail da conta" name="email" type="email" defaultValue={email} readOnly />
          <Field
            label="WhatsApp (lembretes)"
            name="whatsapp"
            type="tel"
            defaultValue=""
            placeholder="(83) 99999-9999"
          />
          <Field
            label="Instagram do negócio"
            name="instagram"
            defaultValue=""
            placeholder="@seuinstagram"
          />
          <div className="md:col-span-2">
            <Field
              label="Nome do negócio"
              name="business_name"
              defaultValue=""
              placeholder="Opcional"
            />
          </div>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px] text-[13px] font-semibold"
              style={{
                backgroundColor: C.errorContainer,
                color: C.onErrorContainer,
                border: `1px solid ${C.error}`,
                ...body,
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                logout
              </span>
              Sair da conta
            </button>
          </form>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Salvar alterações
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type,
  defaultValue,
  placeholder,
  readOnly,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  placeholder?: string;
  readOnly?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span
        className="text-[12px] font-semibold"
        style={{ color: C.onSurface, ...body }}
      >
        {label}
      </span>
      <input
        type={type ?? 'text'}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        readOnly={readOnly}
        className="rounded-[8px] px-3 py-2.5 text-[13px] outline-none"
        style={{
          backgroundColor: readOnly ? C.surfaceContainer : C.surfaceContainerLow,
          border: `1px solid ${C.outlineVariant}`,
          color: readOnly ? C.onSurfaceVariant : C.onSurface,
          ...body,
        }}
      />
    </label>
  );
}
