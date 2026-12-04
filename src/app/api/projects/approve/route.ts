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
  const projectId = form?.get('project_id')?.toString();
  if (!projectId) {
    return NextResponse.json({ error: 'project_id obrigatorio' }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: project } = await admin
    .from('site_projects')
    .select('id, client_id, status')
    .eq('id', projectId)
    .single();

  if (!project || project.client_id !== user.id) {
    return NextResponse.json({ error: 'projeto nao encontrado' }, { status: 404 });
  }

  if (project.status === 'publicado') {
    return NextResponse.redirect(new URL(`/cliente/projetos/${projectId}`, req.url), {
      status: 303,
    });
  }

  await admin
    .from('site_projects')
    .update({
      status: 'publicado',
      client_approved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', projectId);

  return NextResponse.redirect(new URL(`/cliente/projetos/${projectId}?approved=1`, req.url), {
    status: 303,
  });
}
