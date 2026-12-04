'use client';

import React, { useMemo, useState, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { isValidEmail, isValidPhoneBR, formatPhoneBR } from '@/lib/validation';
import { TIER_LABELS, type TemplateTier, type Tier } from '@/lib/types';
import { C, Icon, HeadlineMd, TitleMd, BodyLg, BodyMd, PrimaryBtn, GhostBtn, body, mono } from '@/components/ui';

interface WizardTemplate {
  slug: string;
  name: string;
  tiers: TemplateTier[];
}

interface DiscountResult {
  valid: boolean;
  code?: string;
  percent?: number;
  amount?: number;
  discountAmount?: number;
  total?: number;
  message?: string;
  error?: string;
}

const inputStyle: CSSProperties = {
  backgroundColor: C.surfaceContainerLowest,
  border: `1px solid ${C.outlineVariant}`,
  color: C.onSurface,
  ...body,
};

const cardStyle: CSSProperties = {
  backgroundColor: C.surfaceContainerLowest,
  border: `1px solid ${C.outlineVariant}`,
};

export function OrderWizard({
  template,
  isCustom = false,
  initialTier,
  paymentMode = 'mock',
  isLoggedIn = false,
}: {
  template: WizardTemplate;
  isCustom?: boolean;
  initialTier: Tier;
  paymentMode?: 'mock' | 'mercadopago';
  isLoggedIn?: boolean;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [tier, setTier] = useState<Tier>(initialTier);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');

  const [discountCode, setDiscountCode] = useState('');
  const [discountResult, setDiscountResult] = useState<DiscountResult | null>(null);
  const [checkingDiscount, setCheckingDiscount] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const selectedTierRow = useMemo(() => {
    const match = template.tiers.find((t) => t.tier === tier);
    if (match) return match;
    return template.tiers[0] ?? null;
  }, [template, tier]);

  const setupPrice = selectedTierRow ? Number(selectedTierRow.setup_price) : 0;
  const baseMonthly = selectedTierRow ? Number(selectedTierRow.monthly_price) : 0;
  const finalMonthly = baseMonthly;
  const discountValue = discountResult?.valid ? (discountResult.discountAmount ?? 0) : 0;
  const totalNow = Math.max(0, setupPrice - discountValue);

  const steps = ['Plano', 'Seus dados', 'Termos', 'Pagar'];

  const nameValid = name.trim().length >= 2;
  const emailValid = isValidEmail(email);
  const phoneValid = !phone || isValidPhoneBR(phone);

  const canAdvance = () => {
    if (step === 1) return nameValid && emailValid && phoneValid;
    if (step === 2) return acceptedTerms;
    return true;
  };

  const applyDiscount = async () => {
    const code = discountCode.trim().toUpperCase();
    if (!code) {
      setDiscountResult({ valid: false, error: 'Digite um código.' });
      return;
    }
    setCheckingDiscount(true);
    setDiscountResult(null);
    try {
      const res = await fetch('/api/discount/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, setup: setupPrice }),
      });
      const data = (await res.json()) as DiscountResult;
      setDiscountResult(data);
    } catch {
      setDiscountResult({ valid: false, error: 'Erro ao verificar cupom.' });
    } finally {
      setCheckingDiscount(false);
    }
  };

  const removeDiscount = () => {
    setDiscountResult(null);
    setDiscountCode('');
  };

  const submit = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateSlug: isCustom ? null : template.slug,
          tier,
          briefing: {},
          contact: { name, email, phone, company },
          wantsDomain: null,
          discountCode: discountCode || null,
          setupPrice,
          monthlyPrice: finalMonthly,
          extras: [],
          _hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Erro ao enviar pedido.');
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      router.push(data.postPayUrl || `/briefing/${data.order.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro inesperado.');
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-2 mb-10">
        {steps.map((s, i) => {
          const active = i === step;
          const done = i < step;
          const circleBg = done || active ? C.primary : C.surfaceContainerLow;
          const circleFg = done || active ? C.onPrimary : C.onSurfaceVariant;
          return (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[13px] shrink-0"
                  style={{ backgroundColor: circleBg, color: circleFg, ...mono, fontWeight: 600 }}
                >
                  {done ? <Icon name="check" style={{ fontSize: 16 }} /> : i + 1}
                </div>
                <span
                  className="text-[12px] font-semibold hidden md:block"
                  style={{ color: active ? C.onSurface : C.onSurfaceVariant, ...body }}
                >
                  {s}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="flex-1 h-[1px]" style={{ backgroundColor: C.outlineVariant }} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        className="mb-6 p-4 rounded-[14px] flex items-start gap-3"
        style={{ backgroundColor: C.infoContainer, border: `1px solid ${C.info}` }}
      >
        <Icon name="info" style={{ fontSize: 18, color: C.info, marginTop: 2 }} />
        <BodyMd style={{ color: C.onInfoContainer }}>
          <b style={{ color: C.onSurface }}>Como funciona:</b> você escolhe o plano, paga, cria
          sua conta, preenche o briefing completo e recebe seu site pronto.
        </BodyMd>
      </div>

      <div className="p-6 md:p-10 rounded-[20px]" style={cardStyle}>
        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          autoComplete="off"
          tabIndex={-1}
          className="absolute left-[-9999px]"
          aria-hidden="true"
        />

        {/* STEP 0: PLANO */}
        {step === 0 && (
          <div>
            <HeadlineMd className="mb-2" style={{ color: C.onSurface }}>
              Escolha o plano
            </HeadlineMd>
            <BodyMd className="mb-8">
              Setup único + mensalidade de R$ 47,90
            </BodyMd>
            <div className="space-y-3">
              {template.tiers.map((t) => {
                const selected = tier === t.tier;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTier(t.tier)}
                    className="w-full text-left p-5 rounded-[14px] transition-colors"
                    style={{
                      backgroundColor: selected ? C.primaryContainer : C.surfaceContainerLow,
                      border: `${selected ? 2 : 1}px solid ${selected ? C.primary : C.outlineVariant}`,
                    }}
                  >
                    <div className="flex justify-between items-center gap-3 flex-wrap">
                      <span
                        className="text-[15px] font-semibold"
                        style={{ color: C.onSurface, ...body }}
                      >
                        {TIER_LABELS[t.tier]}
                      </span>
                      <span className="text-[15px]" style={{ color: C.primary, ...mono, fontWeight: 600 }}>
                        R$ {Number(t.setup_price).toFixed(0)}{' '}
                        <span style={{ color: C.onSurfaceVariant, fontWeight: 400 }}>
                          + R$ {Number(t.monthly_price).toFixed(2).replace('.', ',')}/mês
                        </span>
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 1: DADOS */}
        {step === 1 && (
          <div className="space-y-5">
            <HeadlineMd className="mb-2 flex items-center gap-3" style={{ color: C.onSurface }}>
              <Icon name="person" style={{ fontSize: 26, color: C.primary }} /> Seus dados
            </HeadlineMd>
            {!isLoggedIn && (
              <div
                className="p-4 rounded-[14px] flex items-center gap-3"
                style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
              >
                <Icon name="login" style={{ fontSize: 18, color: C.primary }} />
                <BodyMd style={{ color: C.onSurface }}>
                  Já tem conta?{' '}
                  <Link
                    href={`/login?next=${encodeURIComponent('/encomendar/' + template.slug)}`}
                    className="underline"
                    style={{ color: C.primary, fontWeight: 600 }}
                  >
                    Faça login
                  </Link>{' '}
                  — se não, você cria depois do pagamento com esse mesmo e-mail.
                </BodyMd>
              </div>
            )}
            <Field
              label="Nome completo"
              value={name}
              onChange={setName}
              placeholder="Seu nome"
              error={name.length > 0 && !nameValid ? 'Informe um nome válido.' : undefined}
            />
            <Field
              label="E-mail"
              value={email}
              onChange={setEmail}
              type="email"
              placeholder="voce@email.com"
              error={email.length > 0 && !emailValid ? 'E-mail inválido.' : undefined}
            />
            <Field
              label="Telefone / WhatsApp"
              value={phone}
              onChange={(v) => setPhone(formatPhoneBR(v))}
              type="tel"
              placeholder="(83) 99999-9999"
              error={phone.length > 0 && !phoneValid ? 'Telefone inválido.' : undefined}
            />
            <Field label="Empresa" value={company} onChange={setCompany} placeholder="Opcional" />
          </div>
        )}

        {/* STEP 2: TERMOS */}
        {step === 2 && (
          <div>
            <HeadlineMd className="mb-6" style={{ color: C.onSurface }}>
              Antes de pagar
            </HeadlineMd>

            <div className="space-y-3 mb-6">
              <TermItem title="O que acontece agora">
                Você <b style={{ color: C.onSurface }}>paga</b> o setup e, logo após o pagamento
                confirmado, <b style={{ color: C.onSurface }}>cria sua conta</b> com uma senha.
                Em seguida vai pro <b style={{ color: C.onSurface }}>briefing completo</b> onde
                detalha tudo que seu site precisa ter — incluindo domínio próprio, funcionalidades
                extras, imagens, textos e visual.
              </TermItem>
              <TermItem title="Setup e mensalidade">
                O <b style={{ color: C.onSurface }}>setup</b> é cobrado agora, uma única vez. A{' '}
                <b style={{ color: C.onSurface }}>
                  mensalidade de R$ {finalMonthly.toFixed(2).replace('.', ',')}
                </b>{' '}
                começa 30 dias após a publicação do site e cobre a hospedagem básica, pequenos
                ajustes e manutenção. Funcionalidades extras aumentam o valor mensal e serão
                escolhidas no briefing.
              </TermItem>
            </div>

            <label
              className="flex items-start gap-3 p-4 rounded-[14px] cursor-pointer"
              style={{ backgroundColor: C.surfaceContainerLow, border: `1px solid ${C.outlineVariant}` }}
            >
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="w-5 h-5 mt-0.5 shrink-0"
                style={{ accentColor: C.primary }}
              />
              <BodyMd style={{ color: C.onSurface }}>
                Eu li e concordo com os termos acima, com os{' '}
                <Link
                  href="/termos"
                  target="_blank"
                  className="underline"
                  style={{ color: C.primary, fontWeight: 600 }}
                >
                  Termos de Uso
                </Link>{' '}
                e a{' '}
                <Link
                  href="/privacidade"
                  target="_blank"
                  className="underline"
                  style={{ color: C.primary, fontWeight: 600 }}
                >
                  Política de Privacidade
                </Link>
                .
              </BodyMd>
            </label>
          </div>
        )}

        {/* STEP 3: PAGAR */}
        {step === 3 && (
          <div>
            <HeadlineMd className="mb-6" style={{ color: C.onSurface }}>
              Revisão & pagamento
            </HeadlineMd>

            <div className="space-y-2 mb-5">
              <Row label="Template" value={template?.name ?? '100% Personalizado'} />
              <Row label="Plano" value={TIER_LABELS[tier]} />
            </div>

            <div
              className="p-5 rounded-[14px] mb-5 space-y-3"
              style={{ backgroundColor: C.surfaceContainerLow, border: `1px solid ${C.outlineVariant}` }}
            >
              <div className="flex justify-between items-baseline">
                <BodyMd style={{ color: C.onSurfaceVariant, fontWeight: 500 }}>
                  Setup (pago agora)
                </BodyMd>
                <span className="text-[18px]" style={{ color: C.onSurface, ...mono, fontWeight: 600 }}>
                  R$ {setupPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <div
                className="pt-3 flex justify-between items-baseline"
                style={{ borderTop: `1px solid ${C.outlineVariant}` }}
              >
                <TitleMd style={{ color: C.onSurface }}>Mensalidade</TitleMd>
                <span className="text-[22px]" style={{ color: C.primary, ...mono, fontWeight: 600 }}>
                  R$ {finalMonthly.toFixed(2).replace('.', ',')}
                  <span
                    className="text-[11px] ml-1"
                    style={{ color: C.onSurfaceVariant, fontWeight: 400, ...body }}
                  >
                    /mês (a partir de 30 dias)
                  </span>
                </span>
              </div>
            </div>

            {/* Cupom */}
            <div className="mb-5">
              <span
                className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
                style={{ color: C.onSurfaceVariant, ...body }}
              >
                Tem um cupom de desconto?
              </span>
              {discountResult?.valid ? (
                <div
                  className="p-4 rounded-[14px] flex items-center justify-between gap-3 flex-wrap"
                  style={{ backgroundColor: C.successContainer, border: `1px solid ${C.success}` }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: C.success, color: '#fff' }}
                    >
                      <Icon name="check" style={{ fontSize: 18 }} />
                    </div>
                    <div>
                      <div className="text-[14px]" style={{ color: C.onSurface, ...mono, fontWeight: 600 }}>
                        {discountResult.code}
                      </div>
                      <BodyMd style={{ color: C.onSuccessContainer }}>{discountResult.message}</BodyMd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeDiscount}
                    className="text-[12px] font-semibold underline"
                    style={{ color: C.onSuccessContainer, ...body }}
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      value={discountCode}
                      onChange={(e) => {
                        setDiscountCode(e.target.value.toUpperCase());
                        if (discountResult) setDiscountResult(null);
                      }}
                      placeholder="BLACKFRIDAY25"
                      maxLength={40}
                      autoComplete="off"
                      className="flex-1 px-4 py-3 rounded-[10px] text-[14px] outline-none uppercase"
                      style={{ ...inputStyle, ...mono, fontWeight: 600 }}
                    />
                    <button
                      type="button"
                      onClick={applyDiscount}
                      disabled={checkingDiscount || !discountCode.trim()}
                      className="shrink-0 px-5 rounded-[10px] text-[13px] font-semibold disabled:opacity-40 flex items-center gap-2"
                      style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
                    >
                      {checkingDiscount ? (
                        <Icon name="progress_activity" style={{ fontSize: 16 }} />
                      ) : null}
                      {checkingDiscount ? 'Checando…' : 'Aplicar'}
                    </button>
                  </div>
                  {discountResult && !discountResult.valid && discountResult.error && (
                    <div
                      className="mt-3 p-3 rounded-[10px]"
                      style={{ backgroundColor: C.errorContainer, border: `1px solid ${C.error}` }}
                    >
                      <BodyMd style={{ color: C.onErrorContainer, fontWeight: 500 }}>
                        {discountResult.error}
                      </BodyMd>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Total */}
            <div
              className="p-5 rounded-[14px] mb-4"
              style={{ backgroundColor: C.primaryContainer, border: `1px solid ${C.primary}` }}
            >
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <div>
                  <span
                    className="block text-[11px] font-semibold uppercase tracking-[0.2px] mb-1"
                    style={{ color: C.primary, ...body }}
                  >
                    A pagar agora{paymentMode === 'mock' ? ' (mock)' : ''}
                  </span>
                  <BodyMd>Setup único · depois: criar conta e briefing</BodyMd>
                  {discountResult?.valid && discountValue > 0 && (
                    <BodyMd style={{ color: C.success, fontWeight: 600, marginTop: 4 }}>
                      Desconto: − R$ {discountValue.toFixed(2).replace('.', ',')}
                    </BodyMd>
                  )}
                </div>
                <div className="text-right">
                  {discountResult?.valid && discountValue > 0 && (
                    <div
                      className="text-[13px] line-through"
                      style={{ color: C.onSurfaceVariant, ...mono }}
                    >
                      R$ {setupPrice.toFixed(2).replace('.', ',')}
                    </div>
                  )}
                  <span className="text-[34px]" style={{ color: C.primary, ...mono, fontWeight: 700 }}>
                    R$ {totalNow.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>
            </div>

            {error && (
              <div
                className="mb-5 p-4 rounded-[10px]"
                style={{ backgroundColor: C.errorContainer, border: `1px solid ${C.error}` }}
              >
                <BodyMd style={{ color: C.onErrorContainer, fontWeight: 600 }}>{error}</BodyMd>
              </div>
            )}

            <PrimaryBtn onClick={submit} disabled={saving} className="w-full justify-center">
              {saving ? (
                <Icon name="progress_activity" style={{ fontSize: 18 }} />
              ) : (
                <Icon name="check" style={{ fontSize: 18 }} />
              )}
              {saving
                ? 'Processando…'
                : paymentMode === 'mercadopago'
                  ? 'Pagar com Mercado Pago'
                  : 'Pagar (mock) e ir pra conta'}
            </PrimaryBtn>
          </div>
        )}

        <div className="flex justify-between mt-8 items-center">
          <GhostBtn
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className={step === 0 ? 'invisible' : ''}
          >
            <Icon name="chevron_left" style={{ fontSize: 18 }} /> Voltar
          </GhostBtn>
          {step < steps.length - 1 && (
            <PrimaryBtn
              onClick={() => canAdvance() && setStep((s) => s + 1)}
              disabled={!canAdvance()}
            >
              Continuar <Icon name="chevron_right" style={{ fontSize: 18 }} />
            </PrimaryBtn>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  error?: string;
}) {
  return (
    <label className="block">
      <span
        className="block text-[12px] font-semibold uppercase tracking-[0.2px] mb-2"
        style={{ color: C.onSurfaceVariant, ...body }}
      >
        {label}
      </span>
      <input
        type={type ?? 'text'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        maxLength={200}
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'off'}
        className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none"
        style={{
          ...inputStyle,
          borderColor: error ? C.error : C.outlineVariant,
        }}
      />
      {error && (
        <span
          className="block mt-2 text-[12px] font-semibold"
          style={{ color: C.error, ...body }}
        >
          {error}
        </span>
      )}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex justify-between gap-3 py-2"
      style={{ borderBottom: `1px solid ${C.outlineVariant}` }}
    >
      <BodyMd style={{ color: C.onSurfaceVariant, fontWeight: 500 }}>{label}</BodyMd>
      <BodyLg style={{ color: C.onSurface, fontWeight: 600, textAlign: 'right' }}>{value}</BodyLg>
    </div>
  );
}

function TermItem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="p-4 rounded-[14px]"
      style={{ backgroundColor: C.surfaceContainerLow, border: `1px solid ${C.outlineVariant}` }}
    >
      <TitleMd className="mb-2 !text-[15px]" style={{ color: C.onSurface }}>
        {title}
      </TitleMd>
      <BodyMd>{children}</BodyMd>
    </div>
  );
}
