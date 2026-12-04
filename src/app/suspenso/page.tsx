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

export const metadata = { title: 'Site suspenso — MarmitaCode' };

export default function Suspenso() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-2xl text-center mx-auto py-12">
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center"
            style={{ backgroundColor: C.errorContainer, color: C.error }}
          >
            <Icon name="pause_circle" style={{ fontSize: 44 }} />
          </div>
          <span
            className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
            style={{ color: C.error }}
          >
            Site suspenso
          </span>
          <Display className="mb-4">Mensalidade em atraso.</Display>
          <BodyLg className="mb-8">
            Este site está temporariamente suspenso porque a renovação mensal venceu. Renove no
            Portal do Cliente e ele volta ao ar em minutos.
          </BodyLg>
          <div className="flex gap-3 flex-wrap justify-center">
            <PrimaryBtn href="/cliente/financeiro" icon="payments">
              Renovar agora
            </PrimaryBtn>
            <GhostBtn href="/cliente/suporte">Falar com suporte</GhostBtn>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
