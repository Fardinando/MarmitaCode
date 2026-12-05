import { requireAdmin } from '@/lib/auth';
import { C, body, mono } from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminConfiguracoes() {
  await requireAdmin();

  return (
    <div className="flex flex-col gap-6">
      <h1
        className="text-[20px] leading-[26px]"
        style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
      >
        Configurações e planos
      </h1>

      <form
        action="/api/admin/settings"
        method="post"
        className="rounded-[12px] p-6 flex flex-col gap-5"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <h2
          className="text-[18px] leading-[24px]"
          style={{ color: C.onSurface, fontFamily: '"Alata", sans-serif' }}
        >
          Regras comerciais e cobrança
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Mensalidade padrão de renovação" name="monthly_price" defaultValue="R$ 47,90" />
          <Field label="Período de tolerância (dias)" name="tolerance_days" type="number" defaultValue="7" />
        </div>
        <p className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
          Canais habilitados para lembretes diários: WhatsApp, E-mail e Instagram (ligações telefônicas desativadas por padrão).
        </p>
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-[8px] text-[14px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Salvar configurações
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
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[12px] font-semibold" style={{ color: C.onSurface, ...body }}>
        {label}
      </span>
      <input
        type={type ?? 'text'}
        name={name}
        defaultValue={defaultValue}
        className="rounded-[8px] px-3.5 py-2.5 text-[14px] tabular-nums outline-none"
        style={{
          backgroundColor: C.surfaceContainerLow,
          border: `1px solid ${C.outlineVariant}`,
          color: C.onSurface,
          ...mono,
        }}
      />
    </label>
  );
}
