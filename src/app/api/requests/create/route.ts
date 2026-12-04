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

  const form = await req.formData().catch(() => null);
  const title = form?.get('title')?.toString().trim();
  const description = form?.get('description')?.toString().trim();
  const projectId = form?.get('project_id')?.toString().trim() || null;

  if (!title || !description) {
    return NextResponse.redirect(
      new URL('/cliente/solicitacoes?err=missing', req.url),
      { status: 303 },
    );
  }

  const admin = createAdminClient();
  await admin.from('client_requests').insert({
    client_id: user.id,
    project_id: projectId,
    title: title.slice(0, 200),
    description: description.slice(0, 5000),
    status: 'aberta',
  });

  return NextResponse.redirect(
    new URL('/cliente/solicitacoes?created=1', req.url),
    { status: 303 },
  );
}
