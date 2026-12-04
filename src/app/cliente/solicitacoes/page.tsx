import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
  body,
} from '@/components/ui';

export default function Solicitacoes() {
  return (
    <div className="max-w-3xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Solicitações de ajuste
      </HeadlineLg>
      <BodyLg className="mb-8">
        Peça alterações no seu site (textos, imagens, cores, links). A gente responde em até 1 dia
        útil.
      </BodyLg>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-4" style={{ color: C.onSurface }}>
          Nova solicitação
        </TitleMd>
        <form action="/api/requests/create" method="post" className="space-y-4">
          <label className="block">
            <span
              className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Título
            </span>
            <input
              name="title"
              required
              placeholder="Ex.: trocar foto da home"
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none"
              style={{
                backgroundColor: C.surfaceContainerLow,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
          </label>
          <label className="block">
            <span
              className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
              style={{ color: C.onSurfaceVariant, ...body }}
            >
              Descrição
            </span>
            <textarea
              name="description"
              rows={5}
              required
              placeholder="Descreva o que precisa ser ajustado…"
              className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none resize-y"
              style={{
                backgroundColor: C.surfaceContainerLow,
                border: `1px solid ${C.outlineVariant}`,
                color: C.onSurface,
              }}
            />
          </label>
          <PrimaryBtn type="submit" icon="send">
            Enviar solicitação
          </PrimaryBtn>
        </form>
      </div>

      <div
        className="p-6 rounded-[16px] text-center"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px dashed ${C.outlineVariant}`,
        }}
      >
        <Icon name="inbox" style={{ fontSize: 36, color: C.onSurfaceVariant }} />
        <BodyMd className="mt-2">Suas solicitações anteriores aparecerão aqui.</BodyMd>
      </div>
    </div>
  );
}
