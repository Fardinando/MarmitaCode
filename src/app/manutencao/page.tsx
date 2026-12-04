import {
  C,
  PageShell,
  Section,
  Display,
  BodyLg,
  Icon,
  PrimaryBtn,
} from '@/components/ui';

export const metadata = { title: 'Manutenção — MarmitaCode' };

export default function Manutencao() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-2xl text-center mx-auto py-12">
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{ backgroundColor: C.warningContainer, color: C.warning }}
          >
            <Icon name="construction" style={{ fontSize: 44 }} />
          </div>
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
            style={{ color: C.warning }}
          >
            Manutenção programada
          </span>
          <Display className="mb-4">Voltamos em instantes.</Display>
          <BodyLg className="mb-8">
            Estamos aplicando uma atualização rápida. Em poucos minutos tudo volta ao normal —
            obrigado pela paciência.
          </BodyLg>
          <PrimaryBtn href="/" icon="refresh">
            Tentar novamente
          </PrimaryBtn>
        </div>
      </Section>
    </PageShell>
  );
}
