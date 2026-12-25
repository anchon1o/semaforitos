create table if not exists public.atas_ranking (
  dia int not null, uid uuid not null,
  nome text not null check (char_length(btrim(nome)) between 1 and 14),
  puntos int not null check (puntos between 0 and 6000),
  estrelas smallint not null default 0 check (estrelas between 0 and 3),
  creado timestamptz not null default now(),
  primary key (dia, uid));
create index if not exists atas_ranking_dia on public.atas_ranking (dia desc, puntos desc);
alter table public.atas_ranking enable row level security;
grant select, insert on public.atas_ranking to anon, authenticated;
create policy atas_ler on public.atas_ranking for select to anon, authenticated using (true);
create policy atas_enviar on public.atas_ranking for insert to anon, authenticated
  with check (abs(dia - ((now() at time zone 'Europe/Madrid')::date - date '2026-12-25' + 1)) <= 1);
