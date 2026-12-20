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
