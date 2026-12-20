begin;

select plan(18);

do $$
declare
  v_col uuid := '11111111-1111-4111-8111-111111111111';
  v_sup uuid := '22222222-2222-4222-8222-222222222222';
  v_adm uuid := '33333333-3333-4333-8333-333333333333';
  v_adm_two uuid := '44444444-4444-4444-8444-444444444444';
begin
  perform srod_identity.admin_seed_synthetic(v_col, 'col.synthetic.test', 'COL');
  perform srod_identity.admin_seed_synthetic(v_sup, 'sup.synthetic.test', 'SUP');
  perform srod_identity.admin_seed_synthetic(v_adm, 'adm.synthetic.test', 'ADM');
  perform srod_identity.admin_seed_synthetic(v_adm_two, 'adm.two.synthetic.test', 'ADM');
end;
$$;

select is(
  (select count(*)::integer from srod_identity.perfil),
  5,
  'os cinco perfis oficiais são carregados'
);

select is(
  (select count(*)::integer from srod_identity.permissao),
  293,
  'catálogo PER-001–293 é carregado'
);

select is(
  srod_identity.resolve_login_identifier('col.synthetic.test') is null,
  true,
  'login por nome não confirma conta inexistente em auth'
);

insert into srod_identity.ajuste_permissao(
  conta_id,
  permissao_id,
  efeito,
  concedente_id,
  motivo
)
select
  adm.id,
  pm.id,
  'PERMITIR',
  adm.id,
  'teste sintético local'
from srod_identity.conta adm
join srod_identity.permissao pm on pm.codigo = 'PER-003'
where adm.auth_id = '33333333-3333-4333-8333-333333333333';

create temp table ui1203_admin_ids(
  primary_id bigint,
  additional_id bigint
);
insert into ui1203_admin_ids(primary_id, additional_id)
select
  (select id from srod_identity.conta where auth_id = '33333333-3333-4333-8333-333333333333'),
  (select id from srod_identity.conta where auth_id = '44444444-4444-4444-8444-444444444444');
grant select on table ui1203_admin_ids to authenticated;

set local role authenticated;
set local request.jwt.claim.sub = '33333333-3333-4333-8333-333333333333';

select is(
  public.begin_srod_session('33333333-3333-4333-8333-333333333333') is not null,
  true,
  'conta ADM sintética inicia sessão'
);

select is(
  public.disable_srod_account(
    (select additional_id from ui1203_admin_ids)
  ),
  true,
  'ADM desativa conta adicional sem autoelevação'
);

select is(
  public.disable_srod_account(
    (select primary_id from ui1203_admin_ids)
  ),
  false,
  'conta não pode desativar a si própria'
);

reset role;

set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';

create temp table ui1203_session(value jsonb);
insert into ui1203_session
select public.begin_srod_session('11111111-1111-4111-8111-111111111111');

select is(
  (select value->>'sessionIdentifier' is not null from ui1203_session),
  true,
  'conta sintética pode iniciar sessão'
);

select is(
  public.resolve_srod_permission('PER-175', null, null),
  true,
  'COL recebe ação própria PER-175'
);

select is(
  public.resolve_srod_permission('PER-006', null, null),
  false,
  'COL não recebe ação administrativa PER-006'
);

select is(
  public.set_srod_preference('theme', '"dark"'::jsonb),
  '"dark"'::jsonb,
  'conta autenticada persiste preferência aprovada'
);

select is(
  public.get_srod_preferences()->>'theme',
  'dark',
  'preferência é recuperada pela mesma conta'
);

select is(
  public.restore_srod_preferences('theme'),
  '{}'::jsonb,
  'restauração individual remove preferência aprovada'
);

select is(
  public.revoke_srod_session(
    (select (value->>'sessionIdentifier')::uuid from ui1203_session)
  ),
  true,
  'proprietário revoga sua sessão'
);

select is(
  public.resolve_srod_permission('PER-175', null, null),
  false,
  'permissão deixa de valer após revogação'
);


select throws_ok(
  $$select public.record_confirmed_event(
    'security:test',
    '11111111-1111-4111-8111-111111111112',
    'hash-revoked-session',
    '11111111-1111-4111-8111-111111111113',
    'TEST_REVOKED',
    'TEST_AGGREGATE',
    null,
    null,
    '{"status":"should-not-confirm"}'::jsonb,
    'TEST_ACTION',
    'TEST_TARGET',
    null,
    null,
    array[]::text[]
  )$$,
  'P0001',
  'SROD_SESSION_INVALID',
  'comando protegido nega sessão revogada'
);

reset role;

select is(
  has_function_privilege(
    'anon',
    'public.resolve_srod_permission(text,bigint,bigint)',
    'EXECUTE'
  ),
  false,
  'anon não executa resolução de PER'
);

select is(
  has_table_privilege('anon', 'srod_identity.conta', 'SELECT'),
  false,
  'anon não consulta contas privadas'
);

select is(
  has_table_privilege('anon', 'srod_identity.sessao', 'SELECT'),
  false,
  'anon não consulta sessões privadas'
);

rollback;
