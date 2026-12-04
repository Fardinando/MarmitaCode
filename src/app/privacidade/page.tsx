import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';
import { C, PageShell, Section, HeadlineLg, HeadlineMd, BodyLg, body } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description: `Política de privacidade e tratamento de dados da ${siteConfig.name} em conformidade com a LGPD.`,
};

export default function PrivacidadePage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-20">
          <HeadlineLg className="mb-4">Política de Privacidade</HeadlineLg>
          <BodyLg style={{ color: C.onSurfaceVariant }} className="mb-12">
            Última atualização: 24 de outubro de 2026 · Em conformidade com a LGPD (Lei nº 13.709/2018)
          </BodyLg>

          <Chunk title="1. Quem somos">
            <p>
              A {siteConfig.name} é a controladora dos dados pessoais coletados nesta plataforma.
              Qualquer dúvida sobre tratamento de dados pode ser enviada para{' '}
              <a href={`mailto:${siteConfig.email}`} style={{ color: C.primary }}>
                {siteConfig.email}
              </a>
              .
            </p>
          </Chunk>

          <Chunk title="2. Dados que coletamos">
            <ul className="list-disc pl-5 space-y-2">
              <li><b>Dados de contato:</b> nome, e-mail, telefone, empresa.</li>
              <li><b>Dados de pedido:</b> briefing do site, preferências de design, template escolhido.</li>
              <li><b>Dados técnicos:</b> endereço IP (para prevenção de abuso), navegador, dispositivo.</li>
              <li><b>Dados de autenticação:</b> ao criar conta, guardamos e-mail e senha criptografada.</li>
            </ul>
          </Chunk>

          <Chunk title="3. Finalidade do tratamento">
            <ul className="list-disc pl-5 space-y-2">
              <li>Executar o contrato de desenvolvimento do site.</li>
              <li>Comunicar atualizações do pedido via e-mail e WhatsApp.</li>
              <li>Emitir cobranças e documentos fiscais.</li>
              <li>Prevenir fraudes e abuso da plataforma.</li>
            </ul>
          </Chunk>

          <Chunk title="4. Base legal">
            <p>
              Tratamos seus dados com base em: <b>execução de contrato</b> (art. 7º, V da LGPD),{' '}
              <b>cumprimento de obrigação legal</b> (fiscal) e <b>legítimo interesse</b> (prevenção de fraude).
            </p>
          </Chunk>

          <Chunk title="5. Compartilhamento com terceiros">
            <p>Compartilhamos dados estritamente necessários com os seguintes operadores:</p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li><b>Supabase</b> — armazenamento do banco de dados.</li>
              <li><b>Vercel</b> — hospedagem da aplicação.</li>
              <li><b>Resend</b> — envio de e-mails transacionais.</li>
              <li><b>Google Sheets</b> — registro interno dos pedidos.</li>
              <li><b>Mercado Pago</b> — processamento de pagamentos (quando ativo).</li>
              <li><b>Registro.br</b> — registro de domínio (quando contratado).</li>
            </ul>
            <p className="mt-3">Nenhum dado é vendido ou cedido para fins publicitários de terceiros.</p>
          </Chunk>

          <Chunk title="6. Retenção dos dados">
            <p>
              Mantemos os dados pelo tempo da relação contratual e por mais 5 anos após o encerramento,
              para fins fiscais e de defesa em eventuais litígios, conforme exigido por lei.
            </p>
          </Chunk>

          <Chunk title="7. Seus direitos (LGPD)">
            <ul className="list-disc pl-5 space-y-2">
              <li>Confirmar a existência de tratamento dos seus dados.</li>
              <li>Acessar e corrigir seus dados.</li>
              <li>Solicitar anonimização, bloqueio ou eliminação.</li>
              <li>Solicitar a portabilidade dos dados.</li>
              <li>Revogar o consentimento a qualquer momento.</li>
            </ul>
            <p className="mt-3">
              Para exercer qualquer direito, envie um e-mail para{' '}
              <a href={`mailto:${siteConfig.email}`} style={{ color: C.primary }}>
                {siteConfig.email}
              </a>
              .
            </p>
          </Chunk>

          <Chunk title="8. Cookies">
            <p>
              Usamos apenas cookies estritamente necessários para o funcionamento do site (sessão de login).
              Não utilizamos cookies de rastreamento publicitário.
            </p>
          </Chunk>

          <Chunk title="9. Segurança">
            <p>
              Aplicamos medidas técnicas e organizacionais para proteger seus dados: criptografia em trânsito
              (HTTPS), senhas com hash, controle de acesso baseado em papéis (RLS no Supabase) e rate limiting.
            </p>
          </Chunk>

          <Chunk title="10. Alterações desta política">
            <p>
              Esta política pode ser atualizada periodicamente. Alterações relevantes serão comunicadas por
              e-mail aos clientes ativos.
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
