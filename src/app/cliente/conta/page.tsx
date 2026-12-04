import { requireUser } from '@/lib/auth';
import { signOut } from '@/app/login/actions';
import {
  C,
  HeadlineLg,
  TitleMd,
  BodyLg,
  BodyMd,
  Icon,
  body,
} from '@/components/ui';

export const dynamic = 'force-dynamic';

export default async function MinhaConta() {
  const user = await requireUser();

  return (
    <div className="max-w-2xl">
      <HeadlineLg className="mb-2" style={{ color: C.onSurface }}>
        Minha conta
      </HeadlineLg>
      <BodyLg className="mb-8">Dados da sua conta na MarmitaCode.</BodyLg>

      <div
        className="p-6 rounded-[16px] mb-6"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-4" style={{ color: C.onSurface }}>
          Dados pessoais
        </TitleMd>
        <div className="space-y-3">
          <Row label="E-mail" value={user.email ?? '—'} />
          <Row label="ID" value={user.id} />
          <Row
            label="Cadastrado em"
            value={
              user.created_at
                ? new Date(user.created_at).toLocaleDateString('pt-BR')
                : '—'
            }
          />
        </div>
      </div>

      <div
        className="p-6 rounded-[16px]"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        <TitleMd className="mb-2" style={{ color: C.onSurface }}>
          Encerrar sessão
        </TitleMd>
        <BodyMd className="mb-5">Você precisará entrar novamente na próxima visita.</BodyMd>
        <form action={signOut}>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[8px]"
            style={{
              backgroundColor: C.errorContainer,
              color: C.onErrorContainer,
              border: `1px solid ${C.error}`,
              ...body,
              fontWeight: 600,
            }}
          >
            <Icon name="logout" style={{ fontSize: 18 }} />
            Sair
          </button>
        </form>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex items-center justify-between gap-3 py-2 flex-wrap"
      style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
    >
      <span className="text-[12px] font-semibold uppercase tracking-[0.2px]" style={{ color: C.onSurfaceVariant, ...body }}>
        {label}
      </span>
      <span style={{ color: C.onSurface, ...body, fontWeight: 600, wordBreak: 'break-all' }}>
        {value}
      </span>
    </div>
  );
}
