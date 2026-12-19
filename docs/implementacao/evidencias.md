# Evidências de execução — UI-12-01

Ambiente de execução: contêiner local isolado; data 2026-12-19; nenhum serviço produtivo conectado.

| Caso        | Comando ou verificação                                                               | Resultado observado                                                             | Estado TH-008                                       |
| ----------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- | --------------------------------------------------- |
| EV-UI01-001 | `node scripts/check-docs.mjs`                                                        | `Integridade SHA-256 dos 15 documentos: OK`                                     | APROVADO, apenas integridade documental             |
| EV-UI01-002 | `node scripts/check-boundaries.mjs`                                                  | `Fronteiras de importação explícitas: OK`                                       | APROVADO, somente verificação estática implementada |
| EV-UI01-003 | `node scripts/check-secrets.mjs`                                                     | `Varredura local heurística de segredos: OK`                                    | APROVADO, apenas heurística local                   |
| EV-UI01-004 | `node --check scripts/*.mjs` (cada arquivo individualmente)                          | Exit code 0                                                                     | APROVADO, sintaxe JS dos scripts                    |
| EV-UI01-005 | `npm view next version --fetch-retries=0 --fetch-timeout=8000`                       | `EAI_AGAIN registry.npmjs.org`                                                  | BLOQUEADO                                           |
| EV-UI01-006 | `docker --version`                                                                   | `docker: command not found`                                                     | BLOQUEADO                                           |
| EV-UI01-007 | `npm ci`, `npm run verify`, `npm run build`                                          | Não executados; sem lockfile e sem dependências                                 | NAO_EXECUTADO                                       |
| EV-UI01-008 | Git `init`, `add`, `commit` e `status --short`                                       | Commit criado e working tree limpa na primeira etapa                            | APROVADO, apenas versionamento local                |
| EV-UI01-009 | Execução remota de CI, protótipo descartável, Supabase local e deploy de homologação | Não executados                                                                  | BLOQUEADO                                           |
| EV-UI01-010 | `npm ci`                                                                             | Exit code 0; 474 pacotes auditados, 0 vulnerabilidades                          | APROVADO                                            |
| EV-UI01-011 | `npm run verify`                                                                     | Formatação, lint, tipos, fronteiras, segredos, hashes, Vitest e build aprovados | APROVADO                                            |
| EV-UI01-012 | `npm run build`                                                                      | Next 16.5.3: compilação e 3 páginas estáticas concluídas                        | APROVADO                                            |
| EV-UI01-013 | `npm ls --depth=0` e `npm audit --audit-level=high`                                  | Versões exatas registradas; 0 vulnerabilidades                                  | APROVADO                                            |
| EV-UI01-014 | `curl http://127.0.0.1:3000/`                                                        | HTTP 200; título/fundação presentes; headers de segurança presentes             | APROVADO                                            |
| EV-UI01-015 | `npx supabase start/status`                                                          | Docker e pilha local Supabase iniciados; REST HTTP 200; seed vazio              | APROVADO, ambiente local isolado                    |

O resultado de uma verificação parcial **não** equivale à aprovação de CT-AT-16 integral. A aplicação Next.js não foi iniciada, compilada ou executada neste ambiente.
