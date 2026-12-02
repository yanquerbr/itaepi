-- =============================================================
--  ITAEPI – banco de dados dos pedidos do site
--  Cole tudo no Supabase › SQL Editor › New query › Run
--  Pode rodar de novo sem problema.
-- =============================================================

-- 1) Quem pode ver os pedidos (troque o e-mail se for usar outro no login)
create table if not exists public.admins (
  email text primary key
);
insert into public.admins (email) values ('itaepi@hotmail.com')   -- >>> TROQUE AQUI se precisar <<<
on conflict do nothing;

-- 2) Pedidos que chegam pelo site
create table if not exists public.pedidos (
  id         bigint generated always as identity primary key,
  criado_em  timestamptz not null default now(),
  nome       text not null check (char_length(nome) between 1 and 120),
  empresa    text check (char_length(empresa) <= 160),
  cnpj       text check (char_length(cnpj) <= 20),
  cidade     text check (char_length(cidade) <= 80),
  uf         text check (char_length(uf) <= 2),
  receber    text check (char_length(receber) <= 30),
  obs        text check (char_length(obs) <= 1000),
  itens      jsonb not null check (jsonb_typeof(itens) = 'array' and jsonb_array_length(itens) between 1 and 200),
  mensagem   text check (char_length(mensagem) <= 12000),
  status     text not null default 'pendente' check (status in ('pendente','respondido','fechado','perdido')),
  anotacao   text check (char_length(anotacao) <= 2000)
);
create index if not exists pedidos_status_data on public.pedidos (status, criado_em desc);

-- 3) Regras de segurança
alter table public.pedidos enable row level security;
alter table public.admins  enable row level security;

create or replace function public.eh_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

drop policy if exists "site envia pedido" on public.pedidos;
drop policy if exists "admin ve pedidos" on public.pedidos;
drop policy if exists "admin altera pedidos" on public.pedidos;
drop policy if exists "admin apaga pedidos" on public.pedidos;
drop policy if exists "admin ve admins" on public.admins;

-- Qualquer visitante pode ENVIAR um pedido novo (só como pendente), mas não pode ver nenhum
create policy "site envia pedido" on public.pedidos
  for insert to anon, authenticated
  with check (status = 'pendente' and anotacao is null);

-- Só o e-mail da tabela admins vê, altera e apaga
create policy "admin ve pedidos"     on public.pedidos for select to authenticated using (public.eh_admin());
create policy "admin altera pedidos" on public.pedidos for update to authenticated using (public.eh_admin()) with check (public.eh_admin());
create policy "admin apaga pedidos"  on public.pedidos for delete to authenticated using (public.eh_admin());
create policy "admin ve admins"      on public.admins  for select to authenticated using (public.eh_admin());

grant insert on public.pedidos to anon;
grant select, insert, update, delete on public.pedidos to authenticated;
