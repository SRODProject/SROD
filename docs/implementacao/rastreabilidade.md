# Rastreabilidade UI-12-01

| Contrato                                    | Evidência de implementação                                                 | Validação                                                              |
| ------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| UI-12-01 / PI-010 etapa 1                   | Git local, docs/BASELINE.md, AGENTS.md                                     | hash de normas e `git status`                                          |
| AT-001–004 / AT-020–022                     | src/app, src/server, src/modules, src/shared, scripts/check-boundaries.mjs | verificador local, não cobre análise semântica completa                |
| DS-001–009 / MOT-010–020 (somente fundação) | src/design-system/tokens, src/motion/tokens.css                            | visual e acessibilidade não homologados; UI-12-04 pendente             |
| RNF-010 / RNF-011                           | .gitignore, .env.example, scripts/check-secrets.mjs, CI                    | scanner heurístico aprovado; `npm audit` executado, 0 vulnerabilidades |
| TH-018 / CT-AT-16                           | .github/workflows/quality.yml, scripts/                                    | gate local aprovado; execução CI remota não realizada                  |
| UI-12-01 / TH-008                           | tests/unit/foundation.test.ts, EV-UI01-010/011/016                         | APROVADO para testes mínimos aplicáveis da fundação                    |
