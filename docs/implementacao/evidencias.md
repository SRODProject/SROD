# Evidências de execução — UI-12-01

Ambiente de execução: contêiner local isolado; data 2026-12-19; nenhum serviço produtivo conectado.

| Caso | Comando ou verificação | Resultado observado | Estado TH-008 |
|---|---|---|---|
| EV-UI01-001 | `node scripts/check-docs.mjs` | `Integridade SHA-256 dos 15 documentos: OK` | APROVADO, apenas integridade documental |
| EV-UI01-002 | `node scripts/check-boundaries.mjs` | `Fronteiras de importação explícitas: OK` | APROVADO, somente verificação estática implementada |
| EV-UI01-003 | `node scripts/check-secrets.mjs` | `Varredura local heurística de segredos: OK` | APROVADO, apenas heurística local |
| EV-UI01-004 | `node --check scripts/*.mjs` (cada arquivo individualmente) | Exit code 0 | APROVADO, sintaxe JS dos scripts |
| EV-UI01-005 | `npm view next version --fetch-retries=0 --fetch-timeout=8000` | `EAI_AGAIN registry.npmjs.org` | BLOQUEADO |
| EV-UI01-006 | `docker --version` | `docker: command not found` | BLOQUEADO |
| EV-UI01-007 | `npm ci`, `npm run verify`, `npm run build` | Não executados; sem lockfile e sem dependências | NAO_EXECUTADO |
| EV-UI01-008 | Git `init`, `add`, `commit` e `status --short` | Commit criado e working tree limpa na primeira etapa | APROVADO, apenas versionamento local |
| EV-UI01-009 | Execução remota de CI, protótipo descartável, Supabase local e deploy de homologação | Não executados | BLOQUEADO |

O resultado de uma verificação parcial **não** equivale à aprovação de CT-AT-16 integral. A aplicação Next.js não foi iniciada, compilada ou executada neste ambiente.
