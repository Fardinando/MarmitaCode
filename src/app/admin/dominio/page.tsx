import { createAdminClient } from '@/lib/supabase/admin';
import type { DomainPricing } from '@/lib/types';
import { saveDomainPricing, deleteDomainPricing } from '@/app/admin/actions';
import { C, HeadlineLg, TitleMd, BodyMd, body, mono } from '@/components/ui';

export const metadata = { title: '' };

export const dynamic = 'force-dynamic';

export default async function AdminDomainPage() {
  const admin = createAdminClient();
  const { data } = await admin.from('domain_pricing').select('*').order('sort_order', { ascending: true });
  const pricing = (data as DomainPricing[]) ?? [];

  const { data: setting } = await admin
    .from('settings')
    .select('value')
    .eq('key', 'domain_policy')
    .single();

  const inputStyle = {
    backgroundColor: C.surfaceContainerLowest,
    border: `1px solid ${C.outlineVariant}`,
    color: C.onSurface,
  };
  const cardStyle = {
    backgroundColor: C.surfaceContainerLowest,
    border: `1px solid ${C.outlineVariant}`,
  };

  return (
    <div>
      <HeadlineLg style={{ color: C.onSurface }} className="mb-3">
        Domínio
      </HeadlineLg>
      <BodyMd className="mb-10 max-w-[56ch]">
        Configure os preços do Registro.br por período. A taxa de mão de obra é única; a do
        Registro.br é anual.
      </BodyMd>

      <form action={saveDomainPricing} className="rounded-[16px] p-7 mb-12" style={cardStyle}>
        <span
          className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-5"
          style={{ color: C.primary, ...body }}
        >
          Nova faixa
        </span>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <Field name="years" label="Anos" type="number" required />
          <Field name="registry_price" label="Preço Registro.br (R$)" type="number" />
          <Field name="labor_fee" label="Mão de obra (R$)" type="number" />
          <Field name="sort_order" label="Ordem" type="number" />
        </div>
        <div className="flex items-center gap-6 mt-5">
          <label
            className="flex items-center gap-2 text-[13px] font-semibold"
            style={{ color: C.onSurface, ...body }}
          >
            <input
              type="checkbox"
              name="active"
              defaultChecked
              className="w-4 h-4"
              style={{ accentColor: C.primary }}
            />
            Ativo
          </label>
          <button
            className="px-6 py-3 rounded-[10px] text-[13px] font-semibold"
            style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
          >
            Adicionar
          </button>
        </div>
      </form>

      <div className="space-y-3 mb-14">
        {pricing.map((d) => (
          <div
            key={d.id}
            className="rounded-[14px] p-5 flex flex-wrap items-center justify-between gap-4"
            style={cardStyle}
          >
            <div>
              <TitleMd style={{ color: C.onSurface }}>
                {d.years} ano{d.years > 1 ? 's' : ''}
              </TitleMd>
              <BodyMd className="text-[13px]">
                Registro.br: R$ {Number(d.registry_price).toFixed(2)} · Mão de obra: R${' '}
                {Number(d.labor_fee).toFixed(2)} · Total: R${' '}
                {(Number(d.registry_price) + Number(d.labor_fee)).toFixed(2)}
              </BodyMd>
            </div>
            <form action={deleteDomainPricing}>
              <input type="hidden" name="id" value={d.id} />
              <button
                className="px-4 py-2 rounded-[10px] text-[13px] font-semibold"
                style={{
                  backgroundColor: C.errorContainer,
                  color: C.onErrorContainer,
                  border: `1px solid ${C.error}`,
                  ...body,
                }}
              >
                Excluir
              </button>
            </form>
          </div>
        ))}
      </div>

      <div
        className="rounded-[16px] p-7"
        style={{
          backgroundColor: C.primaryContainer,
          border: `1px solid ${C.primary}`,
        }}
      >
        <span
          className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-3"
          style={{ color: C.primary, ...body }}
        >
          Aviso legal ao cliente
        </span>
        <pre
          className="text-[13px] whitespace-pre-wrap"
          style={{ color: C.onPrimaryContainer, ...mono }}
        >
          {setting?.value
            ? JSON.stringify(setting.value, null, 2)
            : 'Configure o texto em settings.domain_policy'}
        </pre>
      </div>
    </div>
  );
}

function Field({ name, label, type, required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span
        className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <input
        name={name}
        type={type ?? 'text'}
        required={required}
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
