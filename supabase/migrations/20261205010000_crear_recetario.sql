create table public.categorias (
  id bigint generated always as identity primary key,
  slug text not null unique,
  nombre text not null,
  descripcion text not null
);

create table public.recetas (
  id bigint generated always as identity primary key,
  categoria_id bigint not null references public.categorias (id),
  slug text not null unique,
  titulo text not null,
  descripcion text not null,
  minutos int not null check (minutos > 0),
  porciones int not null check (porciones > 0),
  ingredientes text[] not null,
  pasos text[] not null
);
create index recetas_categoria_id_idx on public.recetas (categoria_id);

-- Cada visitante tiene un código secreto en una cookie. El sitio lo envía en la
-- cabecera x-visitante y aquí solo se guarda su hash, así que es seguro mostrarlo.
create schema privado;
grant usage on schema privado to anon;

create function privado.autor_actual() returns text
language sql stable set search_path = ''
as $$
  select encode(sha256(convert_to(nullif(current_setting('request.headers', true)::json ->> 'x-visitante', ''), 'UTF8')), 'hex')
$$;
revoke execute on function privado.autor_actual() from public;
grant execute on function privado.autor_actual() to anon;

create table public.resenas (
  id bigint generated always as identity primary key,
  receta_id bigint not null references public.recetas (id) on delete cascade,
  autor_hash text not null default privado.autor_actual(),
  nombre text not null check (char_length(trim(nombre)) between 1 and 60),
  estrellas smallint not null check (estrellas between 1 and 5),
  comentario text not null check (char_length(trim(comentario)) between 1 and 500),
  creada_en timestamptz not null default now(),
  unique (receta_id, autor_hash)
);

alter table public.categorias enable row level security;
alter table public.recetas enable row level security;
alter table public.resenas enable row level security;

revoke all on public.categorias, public.recetas, public.resenas from anon, authenticated;
grant select on public.categorias, public.recetas, public.resenas to anon;
grant insert (receta_id, nombre, estrellas, comentario) on public.resenas to anon;
grant update (nombre, estrellas, comentario) on public.resenas to anon;
grant delete on public.resenas to anon;

create policy "Cualquiera lee las categorías" on public.categorias for select to anon using (true);
create policy "Cualquiera lee las recetas" on public.recetas for select to anon using (true);
create policy "Cualquiera lee las reseñas" on public.resenas for select to anon using (true);

create policy "Cada visitante crea sus reseñas" on public.resenas for insert to anon
  with check (autor_hash = (select privado.autor_actual()));
create policy "Cada visitante edita sus reseñas" on public.resenas for update to anon
  using (autor_hash = (select privado.autor_actual()))
  with check (autor_hash = (select privado.autor_actual()));
create policy "Cada visitante borra sus reseñas" on public.resenas for delete to anon
  using (autor_hash = (select privado.autor_actual()));
