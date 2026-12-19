# Instruções de implementação SROD
1. Antes de cada alteração, consultar `docs/SROD-DOC-00.md`, `docs/SROD-DOC-14.md`, o titular por assunto e `docs/SROD-DOC-11.md`/`docs/SROD-DOC-12.md`/`docs/SROD-DOC-13.md`.
2. Respeitar decisões aprovadas; não criar regra, fluxo, permissão, métrica, módulo ou mecanismo de segurança por inferência. Bloquear apenas a parcela materialmente indefinida.
3. Fronteiras: apresentação → aplicação → domínio e portas; infraestrutura implementa portas; composição servidor conecta adaptadores. Nunca importar infraestrutura no domínio ou servidor em código cliente.
4. Não reutilizar código antigo; não migrar ou usar dados reais; não implantar ou contratar recursos por conta própria. Segredos nunca em Git, browser ou logs.
5. Provar verificações realmente executadas; em ambiente indisponível registrar `BLOQUEADO`/`NAO_EXECUTADO`; manter rastreabilidade em `docs/implementacao/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
