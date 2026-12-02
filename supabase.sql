-- Corre uma vez no Supabase: SQL Editor > New query > Run
create table if not exists public.faisca_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.faisca_state enable row level security;
create policy "faisca: ler o meu" on public.faisca_state for select using (auth.uid() = user_id);
create policy "faisca: criar o meu" on public.faisca_state for insert with check (auth.uid() = user_id);
create policy "faisca: atualizar o meu" on public.faisca_state for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "faisca: apagar o meu" on public.faisca_state for delete using (auth.uid() = user_id);

-- Conteúdo publicado (categorias + ideias) a partir do publicar.py
create table if not exists public.faisca_content (
  user_id uuid primary key references auth.users(id) on delete cascade,
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.faisca_content enable row level security;
create policy "faisca_content: ler o meu" on public.faisca_content for select using (auth.uid() = user_id);
create policy "faisca_content: criar o meu" on public.faisca_content for insert with check (auth.uid() = user_id);
create policy "faisca_content: atualizar o meu" on public.faisca_content for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
