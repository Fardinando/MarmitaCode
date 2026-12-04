'use client';

import React, { useState } from 'react';
import { signIn, signUp } from '@/app/login/actions';
import { cn } from '@/lib/utils';
import { C, body } from '@/components/ui';

export function LoginForm({
  defaultMode = 'signin',
  next = '/conta',
}: {
  defaultMode?: 'signin' | 'signup';
  next?: string;
}) {
  const [mode, setMode] = useState<'signin' | 'signup'>(defaultMode);

  return (
    <div>
      <div
        className="flex p-1 rounded-[12px] mb-6"
        style={{
          backgroundColor: C.surfaceContainerLow,
          border: `1px solid ${C.outlineVariant}`,
        }}
      >
        {(['signin', 'signup'] as const).map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={cn('flex-1 py-2.5 rounded-[10px] text-[13px] font-semibold transition-colors')}
              style={{
                backgroundColor: active ? C.primary : 'transparent',
                color: active ? C.onPrimary : C.onSurfaceVariant,
                ...body,
              }}
            >
              {m === 'signin' ? 'Entrar' : 'Criar conta'}
            </button>
          );
        })}
      </div>

      <form action={mode === 'signin' ? signIn : signUp} className="space-y-4">
        <input type="hidden" name="next" value={next} />

        {mode === 'signup' && (
          <Field name="name" label="Nome" type="text" placeholder="Seu nome" required />
        )}
        <Field name="email" label="E-mail" type="email" placeholder="voce@email.com" required />
        <Field name="password" label="Senha" type="password" placeholder="••••••••" required />

        <button
          type="submit"
          className="w-full py-4 mt-2 rounded-[12px] font-semibold text-[14px] transition-colors"
          style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
        >
          {mode === 'signin' ? 'Entrar' : 'Criar conta'}
        </button>
      </form>
    </div>
  );
}

function Field({
  name,
  label,
  type,
  placeholder,
  required,
}: {
  name: string;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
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
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 rounded-[10px] text-[14px] outline-none transition-colors"
        style={{
          backgroundColor: C.surfaceContainerLowest,
          border: `1px solid ${C.outlineVariant}`,
          color: C.onSurface,
        }}
      />
    </label>
  );
}
