# UI-12-01 — Matriz de tecnologias (candidatas, não instaladas)

**Data:** 2026-12-19. **Status:** matriz instalada e validada localmente. CI remoto e serviços externos permanecem pendentes.

| Tecnologia                | Restrição/candidata no manifesto | Verificação atual                                                               |
| ------------------------- | -------------------------------- | ------------------------------------------------------------------------------- |
| Node                      | >=22 <25                         | 24.22.2 instalado no ambiente local                                             |
| npm                       | npm + lockfile                   | 11.19.1; `npm ci` executado                                                     |
| Next.js                   | ^16.5.1                          | 16.5.3 instalado                                                                |
| React / React DOM         | ^19.2.0                          | 19.3.1 instalado                                                                |
| TypeScript                | ^5.9.0                           | 5.9.3 instalado                                                                 |
| Tailwind CSS              | ^4.0.0                           | 4.3.5 instalado                                                                 |
| Supabase JS               | ^2.120.0                         | 2.120.1 instalado                                                               |
| Supabase SSR              | ^0.6.0                           | 0.6.1 instalado                                                                 |
| Supabase CLI / PostgreSQL | a definir por ensaio isolado     | CLI 3.7.0; PostgreSQL 17.12.0.009; pilha local iniciada                         |
| Vercel                    | plano e runtime a verificar      | não conectado; fora do escopo externo da fundação                               |
| Docker                    | ambiente isolado                 | Docker 29.9.2 disponível; pilha local iniciada e encerrada                      |
| Zod, TanStack Query       | ^4.0.0, ^5.0.0                   | Zod 4.6.7; TanStack Query 5.108.9; compatibilidade construída no protótipo      |
| ESLint, Prettier, Vitest  | ^9, ^3, ^3                       | ESLint 9.39.5; Prettier 3.10.3; Vitest 4.1.12 seguro contra os CVEs encontrados |

A compatibilidade do conjunto, pares, CVEs, licenças e limites de infraestrutura **não foi comprovada**. Next.js oficial documenta mínimo Node 20.9; Node local é superior, sem equivaler a prova de instalação. Não afirmar estabilidade final pela versão candidata. Prototipagem técnica deve ser executada em diretório descartável **fora** do repositório após acesso ao registro e Docker; resultado deve ser documentado.
