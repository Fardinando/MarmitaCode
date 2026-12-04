import Link from 'next/link';
import Image from 'next/image';
import type { Template } from '@/lib/types';
import { C, TitleMd, BodyMd, Chip, Icon, body } from '@/components/ui';

export function TemplateCard({ template }: { template: Template }) {
  return (
    <Link
      href={`/templates/${template.slug}`}
      className="group relative flex flex-col rounded-[20px] overflow-hidden transition-colors"
      style={{
        backgroundColor: C.surfaceContainerLowest,
        border: `1px solid ${C.outlineVariant}`,
      }}
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{ backgroundColor: C.surfaceContainerLow }}
      >
        {template.image_url ? (
          <Image
            src={template.image_url}
            alt={template.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center text-[12px] font-semibold uppercase tracking-[0.2px]"
            style={{ color: C.onSurfaceVariant, ...body }}
          >
            {template.category}
          </div>
        )}
        {template.featured && (
          <span className="absolute top-3 left-3">
            <Chip tone="primary">Destaque</Chip>
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <span
          className="text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
          style={{ color: C.primary, ...body }}
        >
          {template.category}
        </span>
        <TitleMd className="mb-2 !text-[18px] md:!text-[20px]" style={{ color: C.onSurface }}>
          {template.name}
        </TitleMd>
        <BodyMd className="flex-1">{template.description}</BodyMd>
        <div
          className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold"
          style={{ color: C.onSurface, ...body }}
        >
          Ver detalhes <Icon name="arrow_forward" style={{ fontSize: 16 }} />
        </div>
      </div>
    </Link>
  );
}
