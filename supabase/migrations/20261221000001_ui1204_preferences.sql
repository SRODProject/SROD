create table srod_identity.preferencia (
  conta_id bigint not null references srod_identity.conta(id) on delete cascade,
  chave text not null,
  valor jsonb not null,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  revisao bigint not null default 0,
  constraint preferencia_chave_unica unique (conta_id, chave),
  constraint preferencia_chave_aprovada check (
    chave in (
      'theme',
      'density',
      'textScale',
      'motion',
      'appearance',
      'consultation',
      'pagination',
      'notifications',
      'menu',
      'dashboard'
    )
  )
);

create index preferencia_conta_idx
on srod_identity.preferencia(conta_id);

alter table srod_identity.preferencia enable row level security;

create policy preferencia_propria on srod_identity.preferencia
for all
using (conta_id = srod_identity.current_account_id())
with check (conta_id = srod_identity.current_account_id());

create or replace function public.get_srod_preferences()
returns jsonb
language plpgsql
stable
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null or not srod_identity.session_is_valid(v_account_id) then
    return '{}'::jsonb;
  end if;
  return coalesce(
    (select jsonb_object_agg(p.chave, p.valor)
     from srod_identity.preferencia p
     where p.conta_id = v_account_id),
    '{}'::jsonb
  );
end;
$$;

create or replace function public.set_srod_preference(p_key text, p_value jsonb)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
  v_allowed boolean;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null or not srod_identity.session_is_valid(v_account_id) then
    raise exception 'SROD_SESSION_INVALID';
  end if;
  select p_key in (
    'theme','density','textScale','motion','appearance','consultation',
    'pagination','notifications','menu','dashboard'
  ) into v_allowed;
  if not v_allowed then
    raise exception 'SROD_PREFERENCE_NOT_APPROVED';
  end if;

  insert into srod_identity.preferencia(conta_id, chave, valor)
  values (v_account_id, p_key, p_value)
  on conflict (conta_id, chave) do update
  set valor = excluded.valor,
      atualizado_em = now(),
      revisao = srod_identity.preferencia.revisao + 1;

  return p_value;
end;
$$;

create or replace function public.restore_srod_preferences(p_key text default null)
returns jsonb
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_account_id bigint;
begin
  v_account_id := srod_identity.current_account_id();
  if v_account_id is null or not srod_identity.session_is_valid(v_account_id) then
    raise exception 'SROD_SESSION_INVALID';
  end if;
  if p_key is null then
    delete from srod_identity.preferencia
    where conta_id = v_account_id;
  else
    delete from srod_identity.preferencia
    where conta_id = v_account_id
      and chave = p_key;
  end if;
  return '{}'::jsonb;
end;
$$;

revoke all on table srod_identity.preferencia from public, anon, authenticated;
revoke all on function public.get_srod_preferences() from public, anon;
revoke all on function public.set_srod_preference(text, jsonb) from public, anon;
revoke all on function public.restore_srod_preferences(text) from public, anon;

grant select on table srod_identity.preferencia to srod_server, service_role;
grant insert, update, delete on table srod_identity.preferencia to srod_server, service_role;
grant execute on function public.get_srod_preferences() to authenticated, srod_server, service_role;
grant execute on function public.set_srod_preference(text, jsonb) to authenticated, srod_server, service_role;
grant execute on function public.restore_srod_preferences(text) to authenticated, srod_server, service_role;

create or replace function public.disable_srod_account(p_account_id bigint)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_actor_id bigint;
  v_target_is_admin boolean;
  v_active_admin_count integer;
begin
  v_actor_id := srod_identity.current_account_id();
  if v_actor_id is null or v_actor_id = p_account_id then
    return false;
  end if;
  if not srod_identity.resolve_permission('PER-003') then
    return false;
  end if;

  select exists (
    select 1
    from srod_identity.conta_perfil cp
    join srod_identity.perfil p on p.id = cp.perfil_id
    where cp.conta_id = p_account_id
      and p.codigo = 'ADM'
  ) into v_target_is_admin;

  select count(*)::integer
  into v_active_admin_count
  from srod_identity.conta c
  where c.habilitada
    and exists (
      select 1
      from srod_identity.conta_perfil cp
      join srod_identity.perfil p on p.id = cp.perfil_id
      where cp.conta_id = c.id
        and p.codigo = 'ADM'
    );

  if v_target_is_admin and v_active_admin_count <= 1 then
    raise exception 'SROD_LAST_RECOVERY_ACCOUNT';
  end if;

  update srod_identity.conta
  set habilitada = false,
      atualizado_em = now(),
      revisao = revisao + 1
  where id = p_account_id;

  update srod_identity.sessao
  set revogado_em = now()
  where conta_id = p_account_id
    and revogado_em is null;

  return true;
end;
$$;

create or replace function public.revoke_srod_account_sessions(p_account_id bigint)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, srod_identity
as $$
declare
  v_actor_id bigint;
begin
  v_actor_id := srod_identity.current_account_id();
  if v_actor_id is null then
    return false;
  end if;
  if not srod_identity.resolve_permission('PER-011') then
    return false;
  end if;
  update srod_identity.sessao
  set revogado_em = now()
  where conta_id = p_account_id
    and revogado_em is null;
  return true;
end;
$$;

revoke all on function public.disable_srod_account(bigint) from public, anon;
revoke all on function public.revoke_srod_account_sessions(bigint) from public, anon;
grant execute on function public.disable_srod_account(bigint) to authenticated, srod_server, service_role;
grant execute on function public.revoke_srod_account_sessions(bigint) to authenticated, srod_server, service_role;
