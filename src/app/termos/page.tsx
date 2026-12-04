import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { C, PageShell, Section, HeadlineLg, HeadlineMd, BodyLg, body } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description: `Termos de uso da plataforma ${siteConfig.name}.`,
};

export default function TermosPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <HeadlineLg className="mb-4">Termos de Uso</HeadlineLg>
          <BodyLg style={{ color: C.onSurfaceVariant }} className="mb-12">
            Última atualização: 24 de outubro de 2026
          </BodyLg>

          <Chunk title="1. Aceitação">
            <p>
              Ao contratar os serviços da {siteConfig.name} você concorda com estes Termos de Uso.
              Caso não concorde, por favor não utilize nossos serviços.
            </p>
          </Chunk>

          <Chunk title="2. Serviços oferecidos">
            <p>
              A {siteConfig.name} oferece desenvolvimento, personalização e hospedagem de sites a partir
              de templates pré-definidos, mediante taxa de setup única e, quando aplicável, mensalidade
              de manutenção/hospedagem. Também oferecemos, como serviço auxiliar, o registro de domínio
              no Registro.br em nome do cliente, cobrando apenas uma taxa de mão de obra.
            </p>
          </Chunk>

          <Chunk title="3. Pagamento">
            <p>
              A taxa de setup é cobrada no momento da contratação. A mensalidade, quando aplicável, é
              cobrada mensalmente pelo meio de pagamento informado. Em caso de inadimplência superior
              a 15 dias, o site poderá ser suspenso.
            </p>
          </Chunk>

          <Chunk title="4. Entrega e prazos">
            <p>
              O prazo de entrega varia conforme o plano contratado e o tempo de resposta do cliente ao
              briefing. Alterações extensas após a entrega podem ser cobradas separadamente.
            </p>
          </Chunk>

          <Chunk title="5. Propriedade intelectual">
            <p>
              Após a quitação integral do pedido, o cliente possui direito de uso irrestrito sobre o site
              entregue. A {siteConfig.name} mantém a propriedade dos códigos genéricos e componentes de
              template reutilizáveis.
            </p>
          </Chunk>

          <Chunk title="6. Domínio">
            <p>
              O domínio contratado pelo serviço de registro permanece em nome do cliente, com a{' '}
              {siteConfig.name} atuando como administradora técnica. O cliente é responsável pela renovação
              anual junto ao Registro.br.
            </p>
          </Chunk>

          <Chunk title="7. Cancelamento e reembolso">
            <p>
              O cliente pode solicitar o cancelamento a qualquer momento. Caso o cancelamento ocorra antes
              do início do desenvolvimento, 90% do valor é reembolsado. Após o início, não há reembolso do
              setup. A mensalidade pode ser cancelada a qualquer momento, sem multa, com desligamento do
              site ao final do ciclo pago.
            </p>
          </Chunk>

          <Chunk title="8. Limitação de responsabilidade">
            <p>
              A {siteConfig.name} não se responsabiliza por danos indiretos, lucros cessantes ou qualquer
              prejuízo decorrente de indisponibilidade temporária, ataques externos ou falhas de terceiros
              (provedores de hospedagem, registro de domínio etc.).
            </p>
          </Chunk>

          <Chunk title="9. Alterações nestes termos">
            <p>
              Estes termos podem ser atualizados a qualquer momento. A versão mais recente estará sempre
              disponível nesta página.
            </p>
          </Chunk>

          <Chunk title="10. Contato">
            <p>
              Dúvidas? Fale com a gente pelo WhatsApp ou pelo e-mail{' '}
              <a href={`mailto:${siteConfig.email}`} style={{ color: C.primary }}>
                {siteConfig.email}
              </a>
              .
            </p>
          </Chunk>
        </div>
      </Section>
    </PageShell>
  );
}

function Chunk({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <HeadlineMd className="mb-3">{title}</HeadlineMd>
      <div className="text-[15px] leading-[26px]" style={{ color: C.onSurfaceVariant, ...body }}>
        {children}
      </div>
    </section>
  );
}
