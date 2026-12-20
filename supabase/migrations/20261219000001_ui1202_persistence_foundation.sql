create schema if not exists srod_audit;
create schema if not exists srod_integration;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'srod_server') then
    create role srod_server nologin;
  end if;
end
$$;

create table srod_audit.evento (
  id bigint generated always as identity primary key,
  tipo text not null,
  agregado_tipo text not null,
  agregado_id bigint,
  setor_id bigint,
  ator_conta_id bigint,
  ocorrido_em timestamptz not null,
  registrado_em timestamptz not null default now(),
  correlacao uuid not null,
  dados jsonb not null default '{}'::jsonb,
  versao_payload integer not null default 1,
  constraint evento_tipo_nao_vazio check (btrim(tipo) <> ''),
  constraint evento_agregado_tipo_nao_vazio check (btrim(agregado_tipo) <> ''),
  constraint evento_versao_payload_valida check (versao_payload > 0),
  constraint evento_dados_objeto check (jsonb_typeof(dados) = 'object')
);

create table srod_audit.auditoria (
  id bigint generated always as identity primary key,
  evento_id bigint references srod_audit.evento(id) on delete restrict,
  ator_conta_id bigint,
  executor_trabalhador_id bigint,
  acao text not null,
  alvo_tipo text not null,
  alvo_id bigint,
  resultado text not null,
  anterior jsonb,
  posterior jsonb,
  motivo text,
  correlacao uuid not null,
  registrado_em timestamptz not null default now(),
  constraint auditoria_acao_nao_vazia check (btrim(acao) <> ''),
  constraint auditoria_alvo_tipo_nao_vazio check (btrim(alvo_tipo) <> ''),
  constraint auditoria_resultado_valido check (resultado in ('CONFIRMADO', 'REJEITADO', 'INCERTO'))
);

create table srod_integration.outbox (
  id bigint generated always as identity primary key,
  evento_id bigint not null references srod_audit.evento(id) on delete restrict,
  destino text not null,
  tentativas integer not null default 0,
  disponivel_em timestamptz not null,
  entregue_em timestamptz,
  lease_ate timestamptz,
  erro_codigo text,
  criado_em timestamptz not null default now(),
  constraint outbox_destino_nao_vazio check (btrim(destino) <> ''),
  constraint outbox_tentativas_nao_negativas check (tentativas >= 0),
  constraint outbox_unico_evento_destino unique (evento_id, destino)
);

create table srod_integration.consumo_evento (
  evento_id bigint not null references srod_audit.evento(id) on delete restrict,
  consumidor text not null,
  processado_em timestamptz not null default now(),
  constraint consumo_evento_consumidor_nao_vazio check (btrim(consumidor) <> ''),
  constraint consumo_evento_unico unique (evento_id, consumidor)
);

create table srod_integration.idempotencia (
  conta_id bigint,
  operacao text not null,
  chave uuid not null,
  hash_entrada text not null,
  resultado jsonb,
  confirmado_em timestamptz,
  criado_em timestamptz not null default now(),
  constraint idempotencia_operacao_nao_vazia check (btrim(operacao) <> ''),
  constraint idempotencia_hash_nao_vazio check (btrim(hash_entrada) <> ''),
  constraint idempotencia_resultado_objeto check (resultado is null or jsonb_typeof(resultado) = 'object'),
  constraint idempotencia_unica unique nulls not distinct (conta_id, operacao, chave)
);

create index evento_agregado_idx on srod_audit.evento (agregado_tipo, agregado_id, registrado_em desc);
create index evento_setor_idx on srod_audit.evento (setor_id, registrado_em desc);
create index auditoria_alvo_idx on srod_audit.auditoria (alvo_tipo, alvo_id, registrado_em desc);
create index outbox_disponivel_idx on srod_integration.outbox (disponivel_em) where entregue_em is null;
create index consumo_evento_consumidor_idx on srod_integration.consumo_evento (consumidor, processado_em desc);

alter table srod_audit.evento enable row level security;
alter table srod_audit.auditoria enable row level security;
alter table srod_integration.outbox enable row level security;
alter table srod_integration.consumo_evento enable row level security;
alter table srod_integration.idempotencia enable row level security;

create or replace function srod_audit.negar_alteracao_historico()
returns trigger
language plpgsql
set search_path = pg_catalog
as $$
begin
  raise exception 'SROD_HISTORY_IMMUTABLE';
end;
$$;

create trigger evento_imutavel_update
before update on srod_audit.evento
for each row execute function srod_audit.negar_alteracao_historico();

create trigger evento_imutavel_delete
before delete on srod_audit.evento
for each row execute function srod_audit.negar_alteracao_historico();

create trigger auditoria_imutavel_update
before update on srod_audit.auditoria
for each row execute function srod_audit.negar_alteracao_historico();

create trigger auditoria_imutavel_delete
before delete on srod_audit.auditoria
for each row execute function srod_audit.negar_alteracao_historico();

create or replace function srod_integration.record_confirmed_event(
  p_conta_id bigint,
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
set search_path = pg_catalog, srod_audit, srod_integration
as $$
declare
  v_idempotencia srod_integration.idempotencia%rowtype;
  v_evento_id bigint;
  v_auditoria_id bigint;
  v_resultado jsonb;
  v_destino text;
  v_outbox_ids text[] := '{}';
begin
  if p_operation_id is null or p_correlacao is null then
    raise exception 'SROD_INVALID_OPERATION' using errcode = 'P0001';
  end if;
  if p_operacao is null or btrim(p_operacao) = '' then
    raise exception 'SROD_INVALID_OPERATION' using errcode = 'P0001';
  end if;
  if p_hash_entrada is null or btrim(p_hash_entrada) = '' then
    raise exception 'SROD_INVALID_OPERATION' using errcode = 'P0001';
  end if;
  if p_payload is null or jsonb_typeof(p_payload) <> 'object' then
    raise exception 'SROD_INVALID_PAYLOAD' using errcode = 'P0001';
  end if;

  select *
  into v_idempotencia
  from srod_integration.idempotencia i
  where i.conta_id is not distinct from p_conta_id
    and i.operacao = p_operacao
    and i.chave = p_operation_id
  for update;

  if found then
    if v_idempotencia.hash_entrada <> p_hash_entrada then
      raise exception 'SROD_IDEMPOTENCY_CONFLICT' using errcode = 'P0001';
    end if;
    if v_idempotencia.confirmado_em is not null and v_idempotencia.resultado is not null then
      return v_idempotencia.resultado;
    end if;
    return jsonb_build_object(
      'kind', 'unknown',
      'operationId', p_operation_id::text,
      'error', jsonb_build_object(
        'code', 'RESULT_UNKNOWN',
        'message', 'O resultado da operação ainda não foi confirmado.',
        'correlationId', p_correlacao::text
      )
    );
  end if;

  insert into srod_integration.idempotencia (
    conta_id, operacao, chave, hash_entrada
  ) values (
    p_conta_id, p_operacao, p_operation_id, p_hash_entrada
  );

  insert into srod_audit.evento (
    tipo, agregado_tipo, agregado_id, setor_id, ator_conta_id,
    ocorrido_em, registrado_em, correlacao, dados, versao_payload
  ) values (
    p_evento_tipo, p_agregado_tipo, p_agregado_id, p_setor_id, p_conta_id,
    now(), now(), p_correlacao, p_payload, 1
  )
  returning id into v_evento_id;

  insert into srod_audit.auditoria (
    evento_id, ator_conta_id, acao, alvo_tipo, alvo_id,
    resultado, anterior, posterior, motivo, correlacao
  ) values (
    v_evento_id, p_conta_id, p_acao, p_alvo_tipo, p_alvo_id,
    'CONFIRMADO', null, p_payload, p_motivo, p_correlacao
  )
  returning id into v_auditoria_id;

  if p_destinos is not null then
    foreach v_destino in array p_destinos
    loop
      if v_destino is null or btrim(v_destino) = '' then
        raise exception 'SROD_INVALID_DESTINATION' using errcode = 'P0001';
      end if;
      insert into srod_integration.outbox (
        evento_id, destino, tentativas, disponivel_em
      ) values (
        v_evento_id, btrim(v_destino), 0, now()
      )
      on conflict (evento_id, destino) do nothing;
      v_outbox_ids := array_append(v_outbox_ids, v_destino);
    end loop;
  end if;

  v_resultado := jsonb_build_object(
    'kind', 'confirmed',
    'operationId', p_operation_id::text,
    'data', jsonb_build_object(
      'eventId', v_evento_id::text,
      'auditId', v_auditoria_id::text,
      'outboxDestinations', to_jsonb(v_outbox_ids)
    ),
    'eventIds', jsonb_build_array(v_evento_id::text)
  );

  update srod_integration.idempotencia
  set resultado = v_resultado,
      confirmado_em = now()
  where conta_id is not distinct from p_conta_id
    and operacao = p_operacao
    and chave = p_operation_id;

  return v_resultado;
end;
$$;

create or replace function srod_integration.get_confirmed_result(
  p_conta_id bigint,
  p_operacao text,
  p_operation_id uuid,
  p_correlacao uuid
)
returns jsonb
language sql
security definer
set search_path = pg_catalog, srod_integration
as $$
  select coalesce(
    (
      select resultado
      from srod_integration.idempotencia
      where conta_id is not distinct from p_conta_id
        and operacao = p_operacao
        and chave = p_operation_id
        and confirmado_em is not null
        and resultado is not null
    ),
    jsonb_build_object(
      'kind', 'unknown',
      'operationId', p_operation_id::text,
      'error', jsonb_build_object(
        'code', 'RESULT_UNKNOWN',
        'message', 'O resultado da operação ainda não foi confirmado.',
        'correlationId', p_correlacao::text
      )
    )
  );
$$;

revoke all on schema srod_audit from public, anon, authenticated;
revoke all on schema srod_integration from public, anon, authenticated;
revoke all on all tables in schema srod_audit from public, anon, authenticated;
revoke all on all tables in schema srod_integration from public, anon, authenticated;
revoke all on all sequences in schema srod_audit from public, anon, authenticated;
revoke all on all sequences in schema srod_integration from public, anon, authenticated;
revoke all on all functions in schema srod_audit from public, anon, authenticated;
revoke all on all functions in schema srod_integration from public, anon, authenticated;

grant usage on schema srod_audit, srod_integration to srod_server, service_role;
grant usage, select, update on all sequences in schema srod_audit to srod_server, service_role;
grant usage, select, update on all sequences in schema srod_integration to srod_server, service_role;
grant execute on function srod_integration.record_confirmed_event(
  bigint, text, uuid, text, uuid, text, text, bigint, bigint,
  jsonb, text, text, bigint, text, text[]
) to srod_server, service_role;
grant execute on function srod_integration.get_confirmed_result(
  bigint, text, uuid, uuid
) to srod_server, service_role;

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
language sql
security definer
set search_path = pg_catalog, srod_integration
as $$
  select srod_integration.record_confirmed_event(
    null,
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
$$;

create or replace function public.get_confirmed_result(
  p_operacao text,
  p_operation_id uuid,
  p_correlacao uuid
)
returns jsonb
language sql
security definer
set search_path = pg_catalog, srod_integration
as $$
  select srod_integration.get_confirmed_result(
    null,
    p_operacao,
    p_operation_id,
    p_correlacao
  );
$$;

revoke all on function public.record_confirmed_event(
  text, uuid, text, uuid, text, text, bigint, bigint, jsonb,
  text, text, bigint, text, text[]
) from public, anon, authenticated;
revoke all on function public.get_confirmed_result(
  text, uuid, uuid
) from public, anon, authenticated;

grant execute on function public.record_confirmed_event(
  text, uuid, text, uuid, text, text, bigint, bigint, jsonb,
  text, text, bigint, text, text[]
) to service_role;
grant execute on function public.get_confirmed_result(
  text, uuid, uuid
) to service_role;
