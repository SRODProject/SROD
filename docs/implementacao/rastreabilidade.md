# Rastreabilidade UI-12-01

| Contrato                                    | Evidência de implementação                                                 | Validação                                                              |
| ------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| UI-12-01 / PI-010 etapa 1                   | Git local, docs/BASELINE.md, AGENTS.md                                     | hash de normas e `git status`                                          |
| AT-001–004 / AT-020–022                     | src/app, src/server, src/modules, src/shared, scripts/check-boundaries.mjs | verificador local, não cobre análise semântica completa                |
| DS-001–009 / MOT-010–020 (somente fundação) | src/design-system/tokens, src/motion/tokens.css                            | visual e acessibilidade não homologados; UI-12-04 pendente             |
| RNF-010 / RNF-011                           | .gitignore, .env.example, scripts/check-secrets.mjs, CI                    | scanner heurístico aprovado; `npm audit` executado, 0 vulnerabilidades |
| TH-018 / CT-AT-16                           | .github/workflows/quality.yml, scripts/                                    | gate local aprovado; execução CI remota não realizada                  |
| UI-12-01 / TH-008                           | tests/unit/foundation.test.ts, EV-UI01-010/011/016                         | APROVADO para testes mínimos aplicáveis da fundação                    |
| UI-12-02 / AT-060–062 / DOC-06 §9–10        | supabase/migrations/20261219000001_ui1202_persistence_foundation.sql       | migration limpa, replay, audit, outbox e imutabilidade testados        |
| UI-12-02 / AT-051–052                       | src/shared/contracts/persistence.ts, src/server/db/persistence.ts          | IDs bigint textuais, resultados discriminados e RPC server-only        |
| UI-12-02 / AT-073 / CT-AT-07                | migration, supabase/tests/persistence_foundation.sql                       | tabelas privadas, RPC e dados diretos negados a anon                   |
| UI-12-02 / CT-13-CORE-003/004 / CT-AT-06    | RPC e teste pgTAP                                                          | replay/hash conflitante e rollback transacional cobertos               |
| UI-12-02 / TH-060 / TH-008                  | EV-UI02-001 a EV-UI02-007                                                  | estado técnico local aprovado; P04/P05/P08/P09 preservados             |
| UI-12-03 / DOC-04 §3–4 / AT-072             | srod_identity.resolve_permission, perfil_permissao, ajuste_permissao       | negar por padrão, negação sobreposta e contexto servidor aplicados     |
| UI-12-03 / DOC-06 ENT-052–061 / AT-071      | migration 20261220000001_ui1203_identity_access.sql                        | conta, perfil, escopo, ajuste e sessão persistidos                     |
| UI-12-03 / AT-073 / CT-AT-07                | RLS e função pública restrita                                              | anon negado em contas, sessões, RPC e dados diretos                    |
| UI-12-03 / CT-13-SEC-001–004 / TH-070       | supabase/tests/identity_access.sql                                         | perfil, sessão, revogação e ausência de privilégio anon testados       |
| UI-12-03 / AT-070–074 / TH-072–074          | login/logout/recover/proxy.ts, Supabase Auth real local                    | login real, cookie SSR, logout e proteção anônima validados            |
| UI-12-04 / DS-001–020 / AT-090–092          | src/design-system/tokens, src/design-system/ui                             | tokens, componentes, estados, foco e tokens de movimento implementados |
| UI-12-04 / RF-097–101 / MOT-020–021         | provider, migration preferences, Playground                                | temas, densidade, texto, movimento e restauração rastreados            |
| UI-12-04 / CT-AT-11 / CT-13-UI-001          | tests/unit/design-system.test.tsx, tests/e2e/playground.spec.ts            | Chromium, responsividade, teclado básico e componentes validados       |
| UI-12-04 / DS-B01–B21 / DS-C01–C24          | src/design-system/ui/index.ts, src/design-system/playground/Playground.tsx | inventário executável dos 45 componentes fundamentais                  |
| UI-12-04 / EV-UI04-001                      | docs/implementacao/evidencias/ui1204-playground-dark.png                   | captura real escura e 320px; visual sem homologação institucional      |
