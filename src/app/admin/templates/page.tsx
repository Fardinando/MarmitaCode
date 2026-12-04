import { createAdminClient } from '@/lib/supabase/admin';
import { TEMPLATE_CATEGORIES, type Template, type TemplateTier, type Tier } from '@/lib/types';
import { saveTemplate, deleteTemplate } from '@/app/admin/actions';
import { C, HeadlineLg, BodyMd, body } from '@/components/ui';

export const metadata = { title: '' };

export const dynamic = 'force-dynamic';

const cardStyle = {
  backgroundColor: C.surfaceContainerLowest,
  border: `1px solid ${C.outlineVariant}`,
};

const inputStyle = {
  backgroundColor: C.surfaceContainerLowest,
  border: `1px solid ${C.outlineVariant}`,
  color: C.onSurface,
};

export default async function AdminTemplatesPage() {
  const admin = createAdminClient();
  const { data } = await admin
    .from('templates')
    .select('*, tiers:template_tiers(*)')
    .order('sort_order', { ascending: true });

  const templates = (data as unknown as (Template & { tiers: TemplateTier[] })[]) ?? [];

  return (
    <div>
      <HeadlineLg style={{ color: C.onSurface }} className="mb-8">
        Templates
      </HeadlineLg>

      <details className="mb-10 rounded-[14px] p-6" style={cardStyle}>
        <summary
          className="cursor-pointer text-[13px] font-semibold"
          style={{ color: C.primary, ...body }}
        >
          + Novo template
        </summary>
        <TemplateForm />
      </details>

      <div className="space-y-4">
        {templates.length === 0 && <BodyMd>Nenhum template cadastrado.</BodyMd>}
        {templates.map((t) => (
          <details key={t.id} className="rounded-[14px] p-6" style={cardStyle}>
            <summary className="cursor-pointer flex items-center justify-between gap-4 flex-wrap">
              <span className="text-[15px] font-semibold" style={{ color: C.onSurface, ...body }}>
                {t.name}{' '}
                <span style={{ color: C.onSurfaceVariant }}>/{t.slug}</span>
              </span>
              <span className="text-[12px]" style={{ color: C.onSurfaceVariant, ...body }}>
                {t.category}
                {t.active ? '' : ' · inativo'}
                {t.featured ? ' · destaque' : ''}
              </span>
            </summary>
            <div className="mt-6">
              <TemplateForm template={t} />
              <form action={deleteTemplate} className="mt-5">
                <input type="hidden" name="id" value={t.id} />
                <button
                  className="px-4 py-2 rounded-[10px] text-[13px] font-semibold"
                  style={{
                    backgroundColor: C.errorContainer,
                    color: C.onErrorContainer,
                    border: `1px solid ${C.error}`,
                    ...body,
                  }}
                >
                  Excluir template
                </button>
              </form>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

function TemplateForm({ template }: { template?: Template & { tiers?: TemplateTier[] } }) {
  const tierRow = (tier: Tier) => template?.tiers?.find((x) => x.tier === tier);

  return (
    <form action={saveTemplate} className="space-y-4 mt-4">
      {template && <input type="hidden" name="id" value={template.id} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input name="name" label="Nome" defaultValue={template?.name} required />
        <Input name="slug" label="Slug (URL)" defaultValue={template?.slug} required />
        <Input name="category" label="Categoria" defaultValue={template?.category} list="cats" required />
        <datalist id="cats">
          {TEMPLATE_CATEGORIES.map((c) => (
            <option key={c} value={c} />
          ))}
        </datalist>
        <Input name="sort_order" label="Ordem" type="number" defaultValue={String(template?.sort_order ?? 0)} />
        <Input name="image_url" label="URL da imagem" defaultValue={template?.image_url ?? ''} />
        <Input name="demo_url" label="URL da demo" defaultValue={template?.demo_url ?? ''} />
      </div>

      <Input name="description" label="Descrição curta" defaultValue={template?.description ?? ''} />
      <Textarea name="long_description" label="Descrição longa" defaultValue={template?.long_description ?? ''} />
      <Textarea name="features" label="Features (uma por linha)" defaultValue={(template?.features ?? []).join('\n')} />

      <div className="flex gap-5">
        <Check name="featured" label="Destaque" defaultChecked={template?.featured} />
        <Check name="active" label="Ativo" defaultChecked={template?.active ?? true} />
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5"
        style={{ borderTop: `1px solid ${C.outlineVariant}` }}
      >
        {(['basico', 'intermediario', 'premium'] as Tier[]).map((tier) => (
          <div
            key={tier}
            className="space-y-3 p-4 rounded-[12px]"
            style={{
              backgroundColor: C.surfaceContainerLow,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <span
              className="text-[12px] font-semibold uppercase tracking-[0.2px]"
              style={{ color: C.primary, ...body }}
            >
              {tier}
            </span>
            <Input
              name={`setup_${tier}`}
              label="Setup (R$)"
              type="number"
              defaultValue={String(tierRow(tier)?.setup_price ?? '')}
            />
            <Input
              name={`monthly_${tier}`}
              label="Mensalidade (R$)"
              type="number"
              defaultValue={String(tierRow(tier)?.monthly_price ?? '')}
            />
            <Textarea
              name={`features_${tier}`}
              label="Ferramentas (1/linha)"
              defaultValue={(tierRow(tier)?.features ?? []).join('\n')}
            />
          </div>
        ))}
      </div>

      <button
        className="px-6 py-3 rounded-[10px] text-[13px] font-semibold"
        style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
      >
        {template ? 'Salvar alterações' : 'Criar template'}
      </button>
    </form>
  );
}

function Input({
  name,
  label,
  defaultValue,
  required,
  type,
  list,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
  type?: string;
  list?: string;
}) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        type={type ?? 'text'}
        defaultValue={defaultValue}
        required={required}
        list={list}
        className="w-full px-3 py-2.5 rounded-[10px] text-[14px] outline-none"
        style={inputStyle}
      />
    </label>
  );
}

function Textarea({ name, label, defaultValue }: { name: string; label: string; defaultValue?: string }) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <textarea
        name={name}
        defaultValue={defaultValue}
        rows={3}
        className="w-full px-3 py-2.5 rounded-[10px] text-[14px] outline-none resize-none"
        style={inputStyle}
      />
    </label>
  );
}

function Check({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label
      className="flex items-center gap-2 text-[13px] font-semibold"
      style={{ color: C.onSurface, ...body }}
    >
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="w-4 h-4"
        style={{ accentColor: C.primary }}
      />
      {label}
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
