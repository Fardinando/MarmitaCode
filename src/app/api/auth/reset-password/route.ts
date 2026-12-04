import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { siteConfig } from '@/lib/site-config';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const email = form?.get('email')?.toString().trim().toLowerCase();

  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.redirect(
      new URL('/recuperar-senha?err=invalid', req.url),
      { status: 303 },
    );
  }

  const supabase = await createClient();
  await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteConfig.url}/login?mode=reset`,
  });

  return NextResponse.redirect(
    new URL('/recuperar-senha?sent=1', req.url),
    { status: 303 },
  );
}
