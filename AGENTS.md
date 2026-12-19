# Instruções de implementação SROD
1. Antes de cada alteração, consultar `docs/SROD-DOC-00.md`, `docs/SROD-DOC-14.md`, o titular por assunto e `docs/SROD-DOC-11.md`/`docs/SROD-DOC-12.md`/`docs/SROD-DOC-13.md`.
2. Respeitar decisões aprovadas; não criar regra, fluxo, permissão, métrica, módulo ou mecanismo de segurança por inferência. Bloquear apenas a parcela materialmente indefinida.
3. Fronteiras: apresentação → aplicação → domínio e portas; infraestrutura implementa portas; composição servidor conecta adaptadores. Nunca importar infraestrutura no domínio ou servidor em código cliente.
4. Não reutilizar código antigo; não migrar ou usar dados reais; não implantar ou contratar recursos por conta própria. Segredos nunca em Git, browser ou logs.
5. Provar verificações realmente executadas; em ambiente indisponível registrar `BLOQUEADO`/`NAO_EXECUTADO`; manter rastreabilidade em `docs/implementacao/`.
