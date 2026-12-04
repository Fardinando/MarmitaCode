'use client';

import { useState } from 'react';
import { C, body } from '@/components/ui';

export function RenewButton({ projectId }: { projectId: string }) {
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function go() {
    setLoading(true);
    setErr(null);
    try {
      const r = await fetch('/api/billing/renew', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ project_id: projectId }),
      });
      const j = await r.json();
      if (!r.ok) {
        setErr(j.error ?? 'erro');
        setLoading(false);
        return;
      }
      if (j.init_point) {
        window.location.href = j.init_point;
        return;
      }
      if (j.mock && j.new_due_date) {
        window.location.href = `/conta?renew=ok&newdue=${j.new_due_date}`;
        return;
      }
      setLoading(false);
    } catch {
      setErr('falha de conexao');
      setLoading(false);
    }
  }

  return (
    <div className="mt-3">
      <button
        type="button"
        disabled={loading}
        onClick={go}
        className="px-5 py-2.5 rounded-[10px] text-[13px] font-semibold disabled:opacity-50"
        style={{ backgroundColor: C.primary, color: C.onPrimary, ...body }}
      >
        {loading ? 'Abrindo pagamento…' : 'Antecipar mensalidade (+30 dias)'}
      </button>
      {err && (
        <p className="mt-2 text-[12px] font-semibold" style={{ color: C.error, ...body }}>
          {err}
        </p>
      )}
    </div>
  );
}
