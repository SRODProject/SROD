create schema if not exists srod_identity;

create table srod_identity.trabalhador (
  id bigint generated always as identity primary key,
  nome text not null,
  identificacao text,
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz,
  revisao bigint not null default 0,
  constraint trabalhador_nome_nao_vazio check (btrim(nome) <> '')
);

create table srod_identity.conta (
  id bigint generated always as identity primary key,
  trabalhador_id bigint references srod_identity.trabalhador(id) on delete restrict,
  auth_id uuid not null,
  username text not null,
  habilitada boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz,
  revisao bigint not null default 0,
  constraint conta_auth_id_unica unique (auth_id),
  constraint conta_username_unico unique (username),
  constraint conta_username_nao_vazio check (btrim(username) <> '')
);

create table srod_identity.perfil (
  id bigint generated always as identity primary key,
  codigo text not null,
  dominio text not null,
  constraint perfil_codigo_unico unique (codigo),
  constraint perfil_codigo_valido check (codigo in ('COL', 'SUP', 'SER', 'CG', 'ADM')),
  constraint perfil_dominio_valido check (dominio in ('OPERACIONAL', 'ADMINISTRATIVO'))
);

create table srod_identity.conta_perfil (
  conta_id bigint not null references srod_identity.conta(id) on delete restrict,
  perfil_id bigint not null references srod_identity.perfil(id) on delete restrict,
  dominio text not null,
  constraint conta_perfil_unico unique (conta_id, perfil_id, dominio),
  constraint conta_perfil_dominio_valido check (dominio in ('OPERACIONAL', 'ADMINISTRATIVO'))
);

create table srod_identity.permissao (
  id bigint generated always as identity primary key,
  codigo text not null,
  dominio text not null,
  concedivel boolean not null default true,
  descricao text not null,
  criado_em timestamptz not null default now(),
  constraint permissao_codigo_unico unique (codigo),
  constraint permissao_codigo_valido check (codigo ~ '^PER-[0-9]{3}$'),
  constraint permissao_dominio_valido check (dominio in ('OPERACIONAL', 'ADMINISTRATIVO', 'TECNICO')),
  constraint permissao_descricao_nao_vazia check (btrim(descricao) <> '')
);

create table srod_identity.perfil_permissao (
  perfil_id bigint not null references srod_identity.perfil(id) on delete restrict,
  permissao_id bigint not null references srod_identity.permissao(id) on delete restrict,
  celula text not null,
  constraint perfil_permissao_unico unique (perfil_id, permissao_id),
  constraint perfil_permissao_celula_valida check (celula in ('P', 'I', 'N', 'NA'))
);

create table srod_identity.escopo_conta (
  id bigint generated always as identity primary key,
  conta_id bigint not null references srod_identity.conta(id) on delete restrict,
  dominio text not null,
  setor_id bigint,
  global boolean not null default false,
  constraint escopo_conta_dominio_valido check (dominio in ('OPERACIONAL', 'ADMINISTRATIVO')),
  constraint escopo_conta_global_setor_exclusivo check (
    (global and setor_id is null) or (not global and setor_id is not null)
  ),
  constraint escopo_conta_unico unique nulls not distinct (conta_id, dominio, setor_id, global)
);

create table srod_identity.etapa_autorizada (
  conta_id bigint not null references srod_identity.conta(id) on delete restrict,
  setor_id bigint not null,
  etapa_id bigint not null,
  constraint etapa_autorizada_unica unique (conta_id, setor_id, etapa_id)
);

create table srod_identity.ajuste_permissao (
  id bigint generated always as identity primary key,
  conta_id bigint not null references srod_identity.conta(id) on delete restrict,
  permissao_id bigint not null references srod_identity.permissao(id) on delete restrict,
  setor_id bigint,
  etapa_id bigint,
  efeito text not null,
  concedente_id bigint not null references srod_identity.conta(id) on delete restrict,
  motivo text not null,
  revogado_em timestamptz,
  criado_em timestamptz not null default now(),
  constraint ajuste_efeito_valido check (efeito in ('HERDAR', 'PERMITIR', 'NEGAR')),
  constraint ajuste_motivo_nao_vazio check (btrim(motivo) <> ''),
  constraint ajuste_unico_ativo unique nulls not distinct (
    conta_id, permissao_id, setor_id, etapa_id
  )
);

create table srod_identity.sessao (
  id bigint generated always as identity primary key,
  conta_id bigint not null references srod_identity.conta(id) on delete restrict,
  identificador_auth uuid not null,
  inicio timestamptz not null default now(),
  expira_em timestamptz not null,
  revogado_em timestamptz,
  ultimo_acesso timestamptz not null default now(),
  constraint sessao_auth_unica unique (identificador_auth),
  constraint sessao_expiracao_valida check (expira_em > inicio)
);

create index conta_auth_idx on srod_identity.conta(auth_id);
create index conta_habilitada_idx on srod_identity.conta(habilitada);
create index conta_perfil_conta_idx on srod_identity.conta_perfil(conta_id);
create index perfil_permissao_perfil_idx on srod_identity.perfil_permissao(perfil_id);
create index ajuste_permissao_conta_idx on srod_identity.ajuste_permissao(conta_id, revogado_em);
create index sessao_conta_idx on srod_identity.sessao(conta_id, revogado_em);

insert into srod_identity.perfil(codigo, dominio) values
  ('COL', 'OPERACIONAL'),
  ('SUP', 'OPERACIONAL'),
  ('SER', 'OPERACIONAL'),
  ('CG', 'OPERACIONAL'),
  ('ADM', 'ADMINISTRATIVO');

insert into srod_identity.permissao(codigo, dominio, concedivel, descricao)
select
  'PER-' || lpad(n::text, 3, '0'),
  'OPERACIONAL',
  n <= 293,
  'Catálogo documental PER-' || lpad(n::text, 3, '0')
from generate_series(1, 293) n;

update srod_identity.permissao
set dominio = 'ADMINISTRATIVO'
where codigo ~ '^PER-(001|002|003|004|005|006|007|008|009|010|011|012|013|014|015|016|017|018|019|020|021|022|023|029|030|031|032|033|034|035|036|037|038|039|040|041|042|043|044|045|046|047|048|049|050|051|052|053|054|055|056|057|058|059|060|061|062|063|064|161|162|163|164|165|166|170|182|183|184|185|186|194|206|207|211|212|213|214|215|216|217|218|219|220|221|222|223|259|260|261|262|263|264|265|266|267|268|269|270|271|272|276|277|278|279|281|282|283|284|285|286|287|288|289|290|291|292|293)$';

insert into srod_identity.perfil_permissao(perfil_id, permissao_id, celula)
select p.id, pm.id, 'N'
from srod_identity.perfil p
cross join srod_identity.permissao pm;

update srod_identity.perfil_permissao pp
set celula = 'P'
from srod_identity.perfil p
where p.codigo = 'ADM'
  and pp.permissao_id in (
    select pm.id
    from srod_identity.permissao pm
    where pm.codigo in (
    'PER-001','PER-002','PER-003','PER-004','PER-005','PER-006','PER-007','PER-008',
    'PER-009','PER-010','PER-011','PER-012','PER-013','PER-014','PER-015','PER-016',
    'PER-017','PER-018','PER-019','PER-020','PER-021','PER-022','PER-023','PER-207',
    'PER-213','PER-214','PER-215','PER-216','PER-217','PER-218','PER-219','PER-280'
    )
  )
  and pp.perfil_id = p.id;

update srod_identity.perfil_permissao pp
set celula = 'P'
from srod_identity.perfil p
where p.codigo = 'COL'
  and pp.permissao_id in (
    select pm.id
    from srod_identity.permissao pm
    where pm.codigo in (
    'PER-175','PER-176','PER-177','PER-178','PER-179','PER-180','PER-181',
    'PER-198','PER-199','PER-200','PER-201','PER-280'
    )
  )
  and pp.perfil_id = p.id;

create or replace function srod_identity.current_account_id()
returns bigint
language sql
stable
security definer
set search_path = pg_catalog, srod_identity
as $$
  select c.id
  from srod_identity.conta c
  where c.auth_id = auth.uid()
    and c.habilitada
  limit 1;
$$;

create or replace function srod_identity.session_is_valid(p_account_id bigint)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, srod_identity
as $$
  select exists (
    select 1
    from srod_identity.sessao s
    where s.conta_id = p_account_id
      and s.revogado_em is null
      and s.expira_em > now()
      and s.ultimo_acesso + interval '60 minutes' > now()
  );
$$;

create or replace function srod_identity.resolve_permission(
  p_permission_code text,
  p_sector_id bigint default null,
  p_etapa_id bigint default null
)
returns boolean
language plpgsql
volatile
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
  v_has_negation boolean;
  v_has_allow boolean;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null then
    return false;
  end if;
  if not srod_identity.session_is_valid(v_account_id) then
    return false;
  end if;

  update srod_identity.sessao
  set ultimo_acesso = now()
  where conta_id = v_account_id
    and revogado_em is null
    and expira_em > now();

  select exists (
    select 1
    from srod_identity.ajuste_permissao a
    join srod_identity.permissao pm on pm.id = a.permissao_id
    where a.conta_id = v_account_id
      and pm.codigo = p_permission_code
      and a.revogado_em is null
      and a.efeito = 'NEGAR'
      and (a.setor_id is null or a.setor_id = p_sector_id)
      and (a.etapa_id is null or a.etapa_id = p_etapa_id)
  ) into v_has_negation;
  if v_has_negation then
    return false;
  end if;

  select exists (
    select 1
    from srod_identity.ajuste_permissao a
    join srod_identity.permissao pm on pm.id = a.permissao_id
    where a.conta_id = v_account_id
      and pm.codigo = p_permission_code
      and a.revogado_em is null
      and a.efeito = 'PERMITIR'
      and (a.setor_id is null or a.setor_id = p_sector_id)
      and (a.etapa_id is null or a.etapa_id = p_etapa_id)
  ) into v_has_allow;
  if v_has_allow then
    return true;
  end if;

  select exists (
    select 1
    from srod_identity.conta_perfil cp
    join srod_identity.perfil_permissao pp on pp.perfil_id = cp.perfil_id
    join srod_identity.permissao pm on pm.id = pp.permissao_id
    where cp.conta_id = v_account_id
      and pm.codigo = p_permission_code
      and pp.celula = 'P'
  ) into v_has_allow;

  return coalesce(v_has_allow, false);
end;
$$;

create or replace function srod_identity.begin_session(p_auth_identifier uuid)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
  v_session_id bigint;
  v_session_identifier uuid;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null then
    raise exception 'SROD_ACCOUNT_DISABLED';
  end if;
  if p_auth_identifier <> auth.uid() then
    raise exception 'SROD_SESSION_IDENTITY_MISMATCH';
  end if;
  v_session_identifier := gen_random_uuid();

  insert into srod_identity.sessao(
    conta_id, identificador_auth, inicio, expira_em, ultimo_acesso
  ) values (
    v_account_id,
    v_session_identifier,
    now(),
    now() + interval '12 hours',
    now()
  )
  returning id into v_session_id;

  return jsonb_build_object(
    'kind', 'confirmed',
    'accountId', v_account_id::text,
    'sessionId', v_session_id::text,
    'sessionIdentifier', v_session_identifier::text,
    'expiresAt', (now() + interval '12 hours')
  );
end;
$$;

create or replace function srod_identity.get_session_state()
returns jsonb
language sql
stable
security definer
set search_path = pg_catalog, srod_identity
as $$
  select case
    when c.id is null then jsonb_build_object('kind', 'anonymous')
    else jsonb_build_object(
      'kind', 'authenticated',
      'accountId', c.id::text,
      'username', c.username,
      'enabled', c.habilitada,
      'validSession', srod_identity.session_is_valid(c.id)
    )
  end
  from srod_identity.conta c
  where c.auth_id = auth.uid()
  limit 1;
$$;

create or replace function srod_identity.revoke_session(p_session_identifier uuid)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
  v_revoked integer;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null then
    return false;
  end if;
  update srod_identity.sessao s
  set revogado_em = now()
  where s.conta_id = v_account_id
    and s.identificador_auth = p_session_identifier
    and s.revogado_em is null;
  get diagnostics v_revoked = row_count;
  return v_revoked = 1;
end;
$$;

create or replace function srod_identity.resolve_login_identifier(p_identifier text)
returns text
language sql
stable
security definer
set search_path = pg_catalog, srod_identity, auth
as $$
  select au.email
  from srod_identity.conta c
  join auth.users au on au.id = c.auth_id
  where c.habilitada
    and (
      lower(c.username) = lower(btrim(p_identifier))
      or lower(au.email) = lower(btrim(p_identifier))
    )
  limit 1;
$$;

create or replace function srod_identity.sync_auth_account()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_username text;
begin
  v_username := coalesce(
    nullif(lower(btrim(new.raw_user_meta_data->>'username')), ''),
    split_part(lower(coalesce(new.email, new.id::text)), '@', 1)
  );
  insert into srod_identity.conta(auth_id, username)
  values (new.id, v_username)
  on conflict (auth_id) do update
  set username = excluded.username,
      atualizado_em = now(),
      revisao = srod_identity.conta.revisao + 1;
  return new;
end;
$$;

drop trigger if exists auth_account_sync on auth.users;
create trigger auth_account_sync
after insert or update of email, raw_user_meta_data on auth.users
for each row execute function srod_identity.sync_auth_account();

alter table srod_identity.trabalhador enable row level security;
alter table srod_identity.conta enable row level security;
alter table srod_identity.perfil enable row level security;
alter table srod_identity.conta_perfil enable row level security;
alter table srod_identity.permissao enable row level security;
alter table srod_identity.perfil_permissao enable row level security;
alter table srod_identity.escopo_conta enable row level security;
alter table srod_identity.etapa_autorizada enable row level security;
alter table srod_identity.ajuste_permissao enable row level security;
alter table srod_identity.sessao enable row level security;

create policy conta_propria on srod_identity.conta
for select using (id = srod_identity.current_account_id());

create policy sessao_propria on srod_identity.sessao
for select using (conta_id = srod_identity.current_account_id());

create policy escopo_proprio on srod_identity.escopo_conta
for select using (conta_id = srod_identity.current_account_id());

create policy conta_perfil_proprio on srod_identity.conta_perfil
for select using (conta_id = srod_identity.current_account_id());

create or replace function srod_identity.admin_seed_synthetic(
  p_auth_id uuid,
  p_username text,
  p_profile_code text
)
returns bigint
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
  v_profile_id bigint;
begin
  if p_profile_code not in ('COL', 'SUP', 'SER', 'CG', 'ADM') then
    raise exception 'SROD_INVALID_PROFILE';
  end if;
  insert into srod_identity.conta(auth_id, username)
  values (p_auth_id, lower(btrim(p_username)))
  on conflict (auth_id) do update
  set username = excluded.username,
      habilitada = true,
      atualizado_em = now(),
      revisao = srod_identity.conta.revisao + 1
  returning id into v_account_id;

  select id into v_profile_id
  from srod_identity.perfil
  where codigo = p_profile_code;

  insert into srod_identity.conta_perfil(conta_id, perfil_id, dominio)
  values (
    v_account_id,
    v_profile_id,
    case when p_profile_code = 'ADM' then 'ADMINISTRATIVO' else 'OPERACIONAL' end
  )
  on conflict (conta_id, perfil_id, dominio) do nothing;

  return v_account_id;
end;
$$;

revoke all on schema srod_identity from public, anon, authenticated;
revoke all on all tables in schema srod_identity from public, anon, authenticated;
revoke all on all sequences in schema srod_identity from public, anon, authenticated;
revoke all on all functions in schema srod_identity from public, anon, authenticated;

grant usage on schema srod_identity to srod_server, service_role;
grant usage, select, update on all sequences in schema srod_identity to srod_server, service_role;

grant execute on function srod_identity.resolve_login_identifier(text) to srod_server, service_role;
grant execute on function srod_identity.admin_seed_synthetic(uuid, text, text) to srod_server, service_role;
grant execute on function srod_identity.resolve_permission(text, bigint, bigint) to authenticated, srod_server, service_role;
grant execute on function srod_identity.begin_session(uuid) to authenticated, srod_server, service_role;
grant execute on function srod_identity.get_session_state() to authenticated, srod_server, service_role;
grant execute on function srod_identity.revoke_session(uuid) to authenticated, srod_server, service_role;

create or replace function public.resolve_login_identifier(p_identifier text)
returns text
language sql
security definer
set search_path = pg_catalog, srod_identity
as $$
  select srod_identity.resolve_login_identifier(p_identifier);
$$;

create or replace function public.resolve_srod_permission(
  p_permission_code text,
  p_sector_id bigint default null,
  p_etapa_id bigint default null
)
returns boolean
language sql
security definer
set search_path = pg_catalog, srod_identity
as $$
  select srod_identity.resolve_permission(p_permission_code, p_sector_id, p_etapa_id);
$$;

create or replace function public.begin_srod_session(p_auth_identifier uuid)
returns jsonb
language sql
security definer
set search_path = pg_catalog, srod_identity
as $$
  select srod_identity.begin_session(p_auth_identifier);
$$;

create or replace function public.get_srod_session_state()
returns jsonb
language sql
security definer
set search_path = pg_catalog, srod_identity
as $$
  select srod_identity.get_session_state();
$$;

create or replace function public.revoke_srod_session(p_session_identifier uuid)
returns boolean
language sql
security definer
set search_path = pg_catalog, srod_identity
as $$
  select srod_identity.revoke_session(p_session_identifier);
$$;

create or replace function public.admin_seed_synthetic(p_auth_id uuid, p_username text, p_profile_code text)
returns bigint
language sql
security definer
set search_path = pg_catalog, srod_identity
as $$
  select srod_identity.admin_seed_synthetic(p_auth_id, p_username, p_profile_code);
$$;

revoke all on function public.resolve_login_identifier(text) from public, anon, authenticated;
revoke all on function public.resolve_srod_permission(text, bigint, bigint) from public, anon;
revoke all on function public.begin_srod_session(uuid) from public, anon;
revoke all on function public.get_srod_session_state() from public, anon;
revoke all on function public.revoke_srod_session(uuid) from public, anon;
revoke all on function public.admin_seed_synthetic(uuid, text, text) from public, anon, authenticated;

grant execute on function public.resolve_login_identifier(text) to service_role;
grant execute on function public.resolve_srod_permission(text, bigint, bigint) to authenticated, service_role;
grant execute on function public.begin_srod_session(uuid) to authenticated, service_role;
grant execute on function public.get_srod_session_state() to authenticated, service_role;
grant execute on function public.revoke_srod_session(uuid) to authenticated, service_role;
grant execute on function public.admin_seed_synthetic(uuid, text, text) to service_role;

create or replace function public.record_confirmed_event(
  p_operacao text,
  p_operation_id uuid,
  p_hash_entrada text,
  p_correlacao uuid,
  p_evento_tipo text,
  p_agregado_tipo text,
  p_agregado_id bigint,
  p_setor_id bigint,
  p_payload jsonb,
  p_acao text,
  p_alvo_tipo text,
  p_alvo_id bigint,
  p_motivo text,
  p_destinos text[]
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, srod_identity, srod_integration
as $$
declare
  v_account_id bigint;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null then
    raise exception 'SROD_UNAUTHENTICATED' using errcode = 'P0001';
  end if;
  if not srod_identity.session_is_valid(v_account_id) then
    raise exception 'SROD_SESSION_INVALID' using errcode = 'P0001';
  end if;
  return srod_integration.record_confirmed_event(
    v_account_id,
    p_operacao,
    p_operation_id,
    p_hash_entrada,
    p_correlacao,
    p_evento_tipo,
    p_agregado_tipo,
    p_agregado_id,
    p_setor_id,
    p_payload,
    p_acao,
    p_alvo_tipo,
    p_alvo_id,
    p_motivo,
    p_destinos
  );
end;
$$;

create or replace function public.get_confirmed_result(
  p_operacao text,
  p_operation_id uuid,
  p_correlacao uuid
)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, srod_identity, srod_integration
as $$
declare
  v_account_id bigint;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null then
    raise exception 'SROD_UNAUTHENTICATED' using errcode = 'P0001';
  end if;
  if not srod_identity.session_is_valid(v_account_id) then
    raise exception 'SROD_SESSION_INVALID' using errcode = 'P0001';
  end if;
  return srod_integration.get_confirmed_result(
    v_account_id,
    p_operacao,
    p_operation_id,
    p_correlacao
  );
end;
$$;

revoke all on function public.record_confirmed_event(
  text, uuid, text, uuid, text, text, bigint, bigint, jsonb,
  text, text, bigint, text, text[]
) from public, anon;
revoke all on function public.get_confirmed_result(text, uuid, uuid) from public, anon;

grant execute on function public.record_confirmed_event(
  text, uuid, text, uuid, text, text, bigint, bigint, jsonb,
  text, text, bigint, text, text[]
) to authenticated, service_role;
grant execute on function public.get_confirmed_result(text, uuid, uuid) to authenticated, service_role;
