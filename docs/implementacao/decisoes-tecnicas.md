# Decisões técnicas locais UI-12-01

- Monólito Next App Router, npm e limites de módulo conforme AT-001–022. Não adotar Prisma, microserviços, store global nem biblioteca de movimento adicional.
- Somente landing page técnica sem acesso a dados; evitar implementar login ou dashboard prematuros.
- Tokens CSS primitivos/semânticos e movimento apenas em fundação; UI-12-04 responsável por Design System completo.
- Verificadores de fronteira e segredo locais são controles preliminares, não substituem auditoria robusta, testes reais ou segurança do banco.
- Sem lockfile falso ou registro de teste inventado; versão fixada somente após instalação e ensaio reais.
- Auditoria final 2026-12-19: P08 da fundação foi comprovada pelos ensaios locais aplicáveis, mas a P08 global das unidades posteriores permanece aberta; CI remoto não bloqueia o início local da UI-12-02.
