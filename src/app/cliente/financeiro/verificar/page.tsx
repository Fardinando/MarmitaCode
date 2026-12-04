import Link from 'next/link';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  PrimaryBtn,
  GhostBtn,
  body,
} from '@/components/ui';

export default function VerificarPix() {
  return (
    <div className="max-w-2xl">
      <Link
        href="/cliente/financeiro"
        className="inline-flex items-center gap-1 text-[13px] font-semibold mb-4"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        <Icon name="arrow_back" style={{ fontSize: 16 }} /> Voltar ao financeiro
      </Link>

      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Verificar pagamento Pix
      </HeadlineLg>
      <BodyLg className="mb-8">
        Fez o Pix e o status ainda não mudou? Confirme a transação abaixo.
      </BodyLg>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
      >
        <TitleMd className="mb-2" style={{ color: C.onSurface }}>
          Já fiz o pagamento
        </TitleMd>
        <BodyMd className="mb-5">
          Clique abaixo para consultarmos o gateway e atualizar seu status. Costuma levar poucos
          minutos.
        </BodyMd>
        <form action="/api/billing/verify-pix" method="post">
          <PrimaryBtn type="submit" icon="refresh">
            Checar agora
          </PrimaryBtn>
        </form>
      </div>

      <div
        className="p-6 rounded-[16px]"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-2" style={{ color: C.onSurface }}>
          Ainda com problemas?
        </TitleMd>
        <BodyMd className="mb-5">
          Fale com a gente — a equipe verifica manualmente na hora.
        </BodyMd>
        <GhostBtn href="/cliente/suporte">Abrir chamado</GhostBtn>
      </div>
    </div>
  );
}
