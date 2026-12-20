begin;

select plan(9);

create temp table ui1202_result (
  first_result jsonb,
  replay_result jsonb
);

with first as (
  select srod_integration.record_confirmed_event(
    null,
    'persistence:test',
    '4f9a2d4f-7fb1-4e09-bb2a-8e7a6a06d3a1',
    'f4d9a0c6',
    'b8c8b28c-c8c4-4ef4-b3cf-fb0b8f5a7e19',
    'TEST_EVENT',
    'TEST_AGGREGATE',
    null,
    null,
    '{"status":"confirmed"}'::jsonb,
    'TEST_ACTION',
    'TEST_TARGET',
    null,
    null,
    array['technical:test']
  ) as result
),
replay as (
  select srod_integration.record_confirmed_event(
    null,
    'persistence:test',
    '4f9a2d4f-7fb1-4e09-bb2a-8e7a6a06d3a1',
    'f4d9a0c6',
    'b8c8b28c-c8c4-4ef4-b3cf-fb0b8f5a7e19',
    'TEST_EVENT',
    'TEST_AGGREGATE',
    null,
    null,
    '{"status":"confirmed"}'::jsonb,
    'TEST_ACTION',
    'TEST_TARGET',
    null,
    null,
    array['technical:test']
  ) as result
)
insert into ui1202_result (first_result, replay_result)
select (select result from first), (select result from replay);

select is(
  (select first_result->>'kind' from ui1202_result),
  'confirmed',
  'primeiro comando é confirmado'
);

select is(
  (select replay_result from ui1202_result),
  (select first_result from ui1202_result),
  'replay retorna o mesmo resultado'
);

select is(
  (select count(*)::integer from srod_audit.evento),
  1,
  'replay não duplica evento'
);

select is(
  (select count(*)::integer from srod_audit.auditoria),
  1,
  'replay não duplica auditoria'
);

select is(
  (select count(*)::integer from srod_integration.outbox),
  1,
  'replay não duplica outbox'
);

do $$
declare
  v_conflict_rejected boolean := false;
begin
  begin
    perform srod_integration.record_confirmed_event(
      null,
      'persistence:test',
      '4f9a2d4f-7fb1-4e09-bb2a-8e7a6a06d3a1',
      'hash-diferente',
      'b8c8b28c-c8c4-4ef4-b3cf-fb0b8f5a7e19',
      'TEST_EVENT',
      'TEST_AGGREGATE',
      null,
      null,
      '{"status":"changed"}'::jsonb,
      'TEST_ACTION',
      'TEST_TARGET',
      null,
      null,
      array['technical:test']
    );
  exception
    when others then
      if sqlerrm = 'SROD_IDEMPOTENCY_CONFLICT' then
        v_conflict_rejected := true;
      else
        raise;
      end if;
  end;
  create temp table ui1202_conflict_result(value boolean);
  insert into ui1202_conflict_result values (v_conflict_rejected);
end;
$$;

select is(
  (select value from ui1202_conflict_result),
  true,
  'hash diferente é rejeitado'
);

do $$
declare
  v_history_immutable boolean := false;
begin
  begin
    update srod_audit.evento set tipo = 'ALTERADO';
  exception
    when others then
      if sqlerrm = 'SROD_HISTORY_IMMUTABLE' then
        v_history_immutable := true;
      else
        raise;
      end if;
  end;
  create temp table ui1202_history_result(value boolean);
  insert into ui1202_history_result values (v_history_immutable);
end;
$$;

select is(
  (select value from ui1202_history_result),
  true,
  'evento histórico é imutável'
);

select is(
  has_table_privilege('anon', 'srod_audit.evento', 'SELECT'),
  false,
  'Data API anônima não acessa evento privado'
);

select is(
  has_function_privilege(
    'anon',
    'public.record_confirmed_event(text,uuid,text,uuid,text,text,bigint,bigint,jsonb,text,text,bigint,text,text[])',
    'EXECUTE'
  ),
  false,
  'RPC pública de persistência não concede execução a anon'
);

rollback;
