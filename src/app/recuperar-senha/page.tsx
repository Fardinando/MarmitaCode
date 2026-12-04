import type { Metadata } from 'next';
import Link from 'next/link';
import {
  C,
  PageShell,
  Section,
  HeadlineLg,
  BodyLg,
  BodyMd,
  PrimaryBtn,
} from '@/components/ui';

export const metadata: Metadata = {
  title: 'Recuperar senha — MarmitaCode',
};

export default function RecuperarSenhaPage() {
  return (
    <PageShell>
      <Section>
        <div
          className="max-w-md mx-auto p-8 rounded-[20px]"
          style={{
            backgroundColor: C.surfaceContainerLowest,
            border: `1px solid ${C.outlineVariant}`,
          }}
        >
          <HeadlineLg className="mb-3" style={{ color: C.onSurface }}>
            Recuperar senha
          </HeadlineLg>
          <BodyLg className="mb-6">
            Enviamos um link de redefinição de senha para o seu e-mail cadastrado.
          </BodyLg>

          <form className="space-y-4" action="/api/auth/reset-password" method="post">
            <label className="block">
              <span
                className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
                style={{ color: C.onSurfaceVariant }}
              >
                E-mail
              </span>
              <input
                type="email"
                name="email"
                required
                placeholder="voce@email.com"
                className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none"
                style={{
                  backgroundColor: C.surfaceContainerLow,
                  border: `1px solid ${C.outlineVariant}`,
                  color: C.onSurface,
                }}
              />
            </label>

            <PrimaryBtn type="submit" icon="arrow_forward" className="w-full justify-center">
              Enviar link de recuperação
            </PrimaryBtn>
          </form>

          <BodyMd className="mt-6 text-center">
            Lembrou a senha?{' '}
            <Link
              href="/login"
              className="underline"
              style={{ color: C.primary, fontWeight: 600 }}
            >
              Entrar
            </Link>
          </BodyMd>
        </div>
      </Section>
    </PageShell>
  );
}
