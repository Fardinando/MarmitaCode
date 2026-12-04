import { requireAdmin } from '@/lib/auth';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  GhostBtn,
  body,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function AdminConfiguracoes() {
  await requireAdmin();

  const sections = [
    {
      icon: 'tune',
      title: 'Preços e planos',
      body: 'Ajuste setup e mensalidade de cada plano.',
      href: '/admin/templates',
    },
    {
      icon: 'local_offer',
      title: 'Descontos',
      body: 'Cupons promocionais.',
      href: '/admin/descontos',
    },
    {
      icon: 'language',
      title: 'Domínios',
      body: 'Preços e políticas de domínio próprio.',
      href: '/admin/dominio',
    },
    {
      icon: 'group',
      title: 'Contratantes',
      body: 'Vínculos de contratantes e organizações.',
      href: '/admin/contratantes',
    },
  ];

  return (
    <div>
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Configurações e planos
      </HeadlineLg>
      <BodyLg className="mb-8">Preferências da plataforma.</BodyLg>

      <div className="grid md:grid-cols-2 gap-4">
        {sections.map((s) => (
          <div
            key={s.title}
            className="p-5 rounded-[14px]"
            style={{
              backgroundColor: C.surfaceContainerLowest,
              border: `1px solid ${C.outlineVariant}`,
            }}
          >
            <Icon name={s.icon} style={{ fontSize: 24, color: C.primary }} />
            <TitleMd className="mt-2 mb-1 !text-[16px]" style={{ color: C.onSurface }}>
              {s.title}
            </TitleMd>
            <BodyMd className="mb-4">{s.body}</BodyMd>
            <GhostBtn href={s.href}>Abrir</GhostBtn>
          </div>
        ))}
      </div>
    </div>
  );
}
