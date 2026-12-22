-- ============================================================
--  Carreaux : comptes élèves, suivi de classe et devoirs
--  À coller une seule fois dans Supabase : SQL Editor > New query > Run
--  Données minimales : prénom + initiale, classe, progression.
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- ---------- tables ----------
create table if not exists public.classes (
  id         uuid primary key default gen_random_uuid(),
  nom        text not null check (length(nom) between 1 and 40),
  niveau     text not null check (length(niveau) between 1 and 10),
  code       text not null unique check (code ~ '^[A-Z0-9-]{4,12}$'),
  created_at timestamptz not null default now()
);

create table if not exists public.eleves (
  id            uuid primary key default gen_random_uuid(),
  prenom        text not null check (length(prenom) between 1 and 30),
  pin_hash      text not null,
  token         text not null unique default encode(extensions.gen_random_bytes(24), 'hex'),
  etat          jsonb not null default '{}'::jsonb,
  xp            integer not null default 0,
  echecs        integer not null default 0,
  bloque_jusqua timestamptz,
  vu_le         timestamptz,
  created_at    timestamptz not null default now()
);

create table if not exists public.inscriptions (
  eleve_id  uuid not null references public.eleves(id) on delete cascade,
  classe_id uuid not null references public.classes(id) on delete cascade,
  primary key (eleve_id, classe_id)
);

create table if not exists public.devoirs (
  id         uuid primary key default gen_random_uuid(),
  classe_id  uuid not null references public.classes(id) on delete cascade,
  chap       text not null check (length(chap) between 3 and 40),
  etoiles    integer not null check (etoiles between 1 and 4),
  echeance   date,
  consigne   text check (length(consigne) <= 200),
  created_at timestamptz not null default now()
);

create index if not exists inscriptions_classe on public.inscriptions(classe_id);
create index if not exists devoirs_classe on public.devoirs(classe_id);

-- ---------- qui est le prof ? ----------
create or replace function public.est_prof() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'kilian.thyes.maths@gmail.com'
$$;

-- ---------- sécurité : seules les fonctions ci-dessous touchent aux données des élèves ----------
alter table public.classes      enable row level security;
alter table public.eleves       enable row level security;
alter table public.inscriptions enable row level security;
alter table public.devoirs      enable row level security;

revoke all on public.classes, public.eleves, public.inscriptions, public.devoirs from anon, authenticated;
grant select, insert, update, delete on public.classes, public.inscriptions, public.devoirs to authenticated;
grant select (id, prenom, etat, xp, vu_le, created_at, bloque_jusqua) on public.eleves to authenticated;
grant update (prenom) on public.eleves to authenticated;
grant delete on public.eleves to authenticated;

drop policy if exists prof_classes on public.classes;
drop policy if exists prof_eleves on public.eleves;
drop policy if exists prof_inscriptions on public.inscriptions;
drop policy if exists prof_devoirs on public.devoirs;
create policy prof_classes      on public.classes      for all to authenticated using (public.est_prof()) with check (public.est_prof());
create policy prof_eleves       on public.eleves       for all to authenticated using (public.est_prof()) with check (public.est_prof());
create policy prof_inscriptions on public.inscriptions for all to authenticated using (public.est_prof()) with check (public.est_prof());
create policy prof_devoirs      on public.devoirs      for all to authenticated using (public.est_prof()) with check (public.est_prof());

-- ---------- outils ----------
create or replace function public._norm_prenom(p text) returns text
language sql immutable as $$
  select left(regexp_replace(btrim(coalesce(p, '')), '\s+', ' ', 'g'), 30)
$$;

create or replace function public._eleve_json(e public.eleves) returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'token',   e.token,
    'prenom',  e.prenom,
    'etat',    e.etat,
    'classes', coalesce((select json_agg(json_build_object('nom', c.nom, 'niveau', c.niveau, 'code', c.code) order by c.created_at)
                         from public.inscriptions i join public.classes c on c.id = i.classe_id
                         where i.eleve_id = e.id), '[]'::json),
    'devoirs', coalesce((select json_agg(json_build_object('id', d.id, 'chap', d.chap, 'etoiles', d.etoiles,
                                                          'echeance', d.echeance, 'consigne', d.consigne, 'classe', c.nom)
                                         order by d.echeance nulls last, d.created_at)
                         from public.devoirs d join public.inscriptions i on i.classe_id = d.classe_id
                         join public.classes c on c.id = d.classe_id
                         where i.eleve_id = e.id and (d.echeance is null or d.echeance >= current_date - 14)), '[]'::json)
  )
$$;

create or replace function public._cle(p text) returns text
language sql immutable as $$
  select regexp_replace(translate(lower(coalesce(p, '')), 'àâäáãéèêëíìîïóòôöõúùûüçñÿ', 'aaaaaeeeeiiiiooooouuuucny'), '[^a-z0-9]', '', 'g')
$$;

-- ---------- élève : rejoindre sa classe ou se reconnecter ----------
create or replace function public.eleve_entrer(p_code text, p_prenom text, p_pin text) returns json
language plpgsql security definer set search_path = public as $$
declare
  c public.classes;
  e public.eleves;
  pr text := public._norm_prenom(p_prenom);
begin
  if p_pin is null or p_pin !~ '^[0-9]{4}$' then return json_build_object('erreur', 'pin_format'); end if;
  if length(public._cle(pr)) < 2 then return json_build_object('erreur', 'prenom'); end if;
  select * into c from public.classes where code = upper(btrim(p_code));
  if not found then return json_build_object('erreur', 'code'); end if;

  select el.* into e from public.eleves el join public.inscriptions i on i.eleve_id = el.id
   where i.classe_id = c.id and public._cle(el.prenom) = public._cle(pr) limit 1;

  if found then
    if e.bloque_jusqua is not null and e.bloque_jusqua > now() then
      return json_build_object('erreur', 'bloque');
    end if;
    if extensions.crypt(p_pin, e.pin_hash) <> e.pin_hash then
      update public.eleves set echecs = echecs + 1,
             bloque_jusqua = case when echecs + 1 >= 5 then now() + interval '15 minutes' else null end
       where id = e.id;
      return json_build_object('erreur', 'pin');
    end if;
    update public.eleves set echecs = 0, bloque_jusqua = null, vu_le = now() where id = e.id returning * into e;
    return json_build_object('nouveau', false, 'eleve', public._eleve_json(e));
  end if;

  if (select count(*) from public.inscriptions where classe_id = c.id) >= 60 then
    return json_build_object('erreur', 'complet');
  end if;
  insert into public.eleves (prenom, pin_hash, vu_le)
       values (pr, extensions.crypt(p_pin, extensions.gen_salt('bf', 8)), now()) returning * into e;
  insert into public.inscriptions (eleve_id, classe_id) values (e.id, c.id);
  return json_build_object('nouveau', true, 'eleve', public._eleve_json(e));
end $$;

-- ---------- élève : rejoindre un autre groupe (soutien…) ----------
create or replace function public.eleve_rejoindre(p_token text, p_code text) returns json
language plpgsql security definer set search_path = public as $$
declare c public.classes; e public.eleves;
begin
  select * into e from public.eleves where token = p_token;
  if not found then return json_build_object('erreur', 'session'); end if;
  select * into c from public.classes where code = upper(btrim(p_code));
  if not found then return json_build_object('erreur', 'code'); end if;
  if exists (select 1 from public.eleves el join public.inscriptions i on i.eleve_id = el.id
              where i.classe_id = c.id and public._cle(el.prenom) = public._cle(e.prenom) and el.id <> e.id) then
    return json_build_object('erreur', 'homonyme');
  end if;
  insert into public.inscriptions (eleve_id, classe_id) values (e.id, c.id) on conflict do nothing;
  return json_build_object('eleve', public._eleve_json(e));
end $$;

-- ---------- élève : lire et enregistrer sa progression ----------
create or replace function public.eleve_etat(p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare e public.eleves;
begin
  update public.eleves set vu_le = now() where token = p_token returning * into e;
  if not found then return json_build_object('erreur', 'session'); end if;
  return json_build_object('eleve', public._eleve_json(e));
end $$;

create or replace function public.eleve_sauver(p_token text, p_etat jsonb, p_xp integer) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if p_etat is null or jsonb_typeof(p_etat) <> 'object' or length(p_etat::text) > 200000 then return false; end if;
  update public.eleves set etat = p_etat, xp = greatest(0, least(coalesce(p_xp, 0), 10000000)), vu_le = now()
   where token = p_token;
  return found;
end $$;

-- ---------- prof : nouveau code à 4 chiffres pour un élève ----------
create or replace function public.prof_nouveau_pin(p_eleve uuid, p_pin text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not public.est_prof() then return false; end if;
  if p_pin !~ '^[0-9]{4}$' then return false; end if;
  update public.eleves set pin_hash = extensions.crypt(p_pin, extensions.gen_salt('bf', 8)),
         echecs = 0, bloque_jusqua = null where id = p_eleve;
  return found;
end $$;

-- ---------- prof : fusionner deux comptes (faute de frappe dans le prénom) ----------
create or replace function public.prof_fusionner(p_garder uuid, p_suppr uuid) returns boolean
language plpgsql security definer set search_path = public as $$
declare a jsonb; b jsonb;
begin
  if not public.est_prof() or p_garder = p_suppr then return false; end if;
  select etat into a from public.eleves where id = p_garder;
  select etat into b from public.eleves where id = p_suppr;
  if a is null or b is null then return false; end if;
  -- on garde l'état le plus avancé (le site refusionne au détail à la prochaine connexion)
  update public.eleves set etat = case when coalesce((b->>'xp')::int, 0) > coalesce((a->>'xp')::int, 0) then b else a end,
         xp = greatest(xp, coalesce((b->>'xp')::int, 0)) where id = p_garder;
  insert into public.inscriptions (eleve_id, classe_id)
       select p_garder, classe_id from public.inscriptions where eleve_id = p_suppr on conflict do nothing;
  delete from public.eleves where id = p_suppr;
  return true;
end $$;

revoke all on function public.eleve_entrer(text, text, text), public.eleve_rejoindre(text, text),
  public.eleve_etat(text), public.eleve_sauver(text, jsonb, integer),
  public.prof_nouveau_pin(uuid, text), public.prof_fusionner(uuid, uuid), public._eleve_json(public.eleves) from public;
grant execute on function public.eleve_entrer(text, text, text), public.eleve_rejoindre(text, text),
  public.eleve_etat(text), public.eleve_sauver(text, jsonb, integer) to anon, authenticated;
grant execute on function public.prof_nouveau_pin(uuid, text), public.prof_fusionner(uuid, uuid) to authenticated;

-- ---------- fin d'année : tout effacer (à lancer à la main en juillet) ----------
-- delete from public.classes; delete from public.eleves;
