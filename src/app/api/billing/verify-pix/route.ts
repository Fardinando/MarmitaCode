import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.redirect(new URL('/login', req.url), { status: 303 });
  }

  const admin = createAdminClient();
  const { data: pending } = await admin
    .from('orders')
    .select('id, mp_preference_id, mp_payment_id, status')
    .eq('client_id', user.id)
    .eq('status', 'aguardando_pagamento')
    .order('created_at', { ascending: false })
    .limit(1);

  const order = pending?.[0];
  if (!order) {
    return NextResponse.redirect(
      new URL('/cliente/financeiro?check=no_pending', req.url),
      { status: 303 },
    );
  }

  await admin
    .from('orders')
    .update({ last_verification_requested_at: new Date().toISOString() })
    .eq('id', order.id);

  return NextResponse.redirect(
    new URL('/cliente/financeiro?check=requested', req.url),
    { status: 303 },
  );
}
