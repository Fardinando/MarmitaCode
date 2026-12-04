import type { Metadata } from 'next';
import {
  C,
  PageShell,
  Section,
  Display,
  HeadlineMd,
  BodyLg,
  BodyMd,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Política de cookies — MarmitaCode',
};

export default function CookiesPage() {
  return (
    <PageShell>
      <Section>
        <div className="max-w-3xl">
          <Display className="mb-6">Política de cookies</Display>
          <BodyLg style={{ color: C.onSurfaceVariant }}>
            Esta página explica quais cookies usamos no site da MarmitaCode e para quê. Nosso
            objetivo é usar o mínimo necessário para o funcionamento do site e para medir o que
            podemos melhorar.
          </BodyLg>
        </div>
      </Section>

      <Section>
        <div className="space-y-6 max-w-3xl">
          <div>
            <HeadlineMd className="mb-3" style={{ color: C.onSurface }}>
              O que são cookies
            </HeadlineMd>
            <BodyMd>
              Cookies são pequenos arquivos que o navegador guarda no seu dispositivo quando você
              visita um site. Eles ajudam a manter sessões, lembrar preferências e medir uso.
            </BodyMd>
          </div>
          <div>
            <HeadlineMd className="mb-3" style={{ color: C.onSurface }}>
              Cookies essenciais
            </HeadlineMd>
            <BodyMd>
              Usamos cookies essenciais para manter sua sessão ao entrar na área do cliente, no
              checkout e no portal admin. Sem eles o site não funciona corretamente — por isso não
              podem ser desativados.
            </BodyMd>
          </div>
          <div>
            <HeadlineMd className="mb-3" style={{ color: C.onSurface }}>
              Cookies de análise
            </HeadlineMd>
            <BodyMd>
              Em alguns momentos usamos cookies de análise (ex.: para entender quais páginas são
              mais visitadas). Esses dados são agregados, não identificam você individualmente e
              nos ajudam a melhorar o site.
            </BodyMd>
          </div>
          <div>
            <HeadlineMd className="mb-3" style={{ color: C.onSurface }}>
              Como controlar
            </HeadlineMd>
            <BodyMd>
              Você pode bloquear ou apagar cookies pelas configurações do seu navegador. Isso pode
              afetar partes do site, como login e checkout. Para dúvidas, fale com a gente em{' '}
              <a
                href="/contato"
                className="underline"
                style={{ color: C.primary, fontWeight: 600 }}
              >
                /contato
              </a>
              .
            </BodyMd>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
