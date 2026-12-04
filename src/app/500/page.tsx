import {
  C,
  PageShell,
  Section,
  Display,
  BodyLg,
  Icon,
  PrimaryBtn,
  GhostBtn,
} from '@/components/ui';

export const metadata = { title: 'Erro interno — MarmitaCode' };

export default function ErroInterno() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-2xl text-center mx-auto py-12">
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{ backgroundColor: C.errorContainer, color: C.error }}
          >
            <Icon name="error" style={{ fontSize: 44 }} />
          </div>
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
            style={{ color: C.error }}
          >
            Erro 500
          </span>
          <Display className="mb-4">Algo quebrou do nosso lado.</Display>
          <BodyLg className="mb-8">
            A equipe foi notificada. Tente novamente em alguns instantes — se o erro persistir,
            fale com a gente.
          </BodyLg>
          <div className="flex gap-3 flex-wrap justify-center">
            <PrimaryBtn href="/" icon="home">
              Voltar pro início
            </PrimaryBtn>
            <GhostBtn href="/contato">Reportar problema</GhostBtn>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
