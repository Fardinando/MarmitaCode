-- Colunas de aprovação e verificação em tabelas existentes

alter table public.site_projects
  add column if not exists client_approved_at timestamptz;

alter table public.orders
  add column if not exists last_verification_requested_at timestamptz;

-- Tabela de solicitações de ajuste do cliente

create table if not exists public.client_requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users (id) on delete cascade,
  project_id uuid references public.site_projects (id) on delete set null,
  title text not null,
  description text not null,
  status text not null default 'aberta' check (status in ('aberta', 'em_analise', 'em_execucao', 'concluida', 'recusada')),
  admin_response text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists client_requests_client_id_idx on public.client_requests (client_id);
create index if not exists client_requests_project_id_idx on public.client_requests (project_id);
create index if not exists client_requests_status_idx on public.client_requests (status);

alter table public.client_requests enable row level security;

drop policy if exists "client_requests_select_own" on public.client_requests;
create policy "client_requests_select_own"
  on public.client_requests
  for select
  using (auth.uid() = client_id);

drop policy if exists "client_requests_insert_own" on public.client_requests;
create policy "client_requests_insert_own"
  on public.client_requests
  for insert
  with check (auth.uid() = client_id);

drop policy if exists "client_requests_admin_all" on public.client_requests;
create policy "client_requests_admin_all"
  on public.client_requests
  for all
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );

-- Tabela de auditoria (opcional, usada em /admin/auditoria)

create table if not exists public.audit_log (
  id bigserial primary key,
  actor_id uuid references auth.users (id) on delete set null,
  action text not null,
  target_type text,
  target_id text,
  meta jsonb,
  created_at timestamptz not null default now()
);

create index if not exists audit_log_created_idx on public.audit_log (created_at desc);
create index if not exists audit_log_actor_idx on public.audit_log (actor_id);

alter table public.audit_log enable row level security;

drop policy if exists "audit_log_admin_read" on public.audit_log;
create policy "audit_log_admin_read"
  on public.audit_log
  for select
  using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role = 'admin'
    )
  );
