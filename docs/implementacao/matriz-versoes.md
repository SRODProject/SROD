# UI-12-01 — Matriz de tecnologias (candidatas, não instaladas)

**Data:** 2026-12-19. **Status:** BLOQUEADO quanto à compatibilidade executada. Verificar versões reais com `npm ls --all` e `node -v` após obtenção de lockfile.

| Tecnologia | Restrição/candidata no manifesto | Verificação atual |
|---|---|---|
| Node | >=22 <25 | 22.16.0 disponível no ambiente de autoria |
| npm | npm + lockfile | 10.9.2 disponível; registry indisponível |
| Next.js | ^16.5.1 | candidata, **não instalada** |
| React / React DOM | ^19.2.0 | candidatas, **não instaladas** |
| TypeScript | ^5.9.0 | candidata, **não instalada** |
| Tailwind CSS | ^4.0.0 | candidata, **não instalada** |
| Supabase JS | ^2.120.0 | candidata, **não instalada** |
| Supabase SSR | ^0.6.0 | candidata, **não instalada**, conferir versão compatível |
| Supabase CLI / PostgreSQL | a definir por ensaio isolado | não instalados |
| Vercel | plano e runtime a verificar | não conectado |
| Docker | ambiente isolado | não disponível |
| Zod, TanStack Query | ^4.0.0, ^5.0.0 | candidatos, não instalados |
| ESLint, Prettier, Vitest | ^9, ^3, ^3 | candidatos, não instalados |

A compatibilidade do conjunto, pares, CVEs, licenças e limites de infraestrutura **não foi comprovada**. Next.js oficial documenta mínimo Node 20.9; Node local é superior, sem equivaler a prova de instalação. Não afirmar estabilidade final pela versão candidata. Prototipagem técnica deve ser executada em diretório descartável **fora** do repositório após acesso ao registro e Docker; resultado deve ser documentado.
