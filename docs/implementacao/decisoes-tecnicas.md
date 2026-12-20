# Decisões técnicas locais UI-12-01

- Monólito Next App Router, npm e limites de módulo conforme AT-001–022. Não adotar Prisma, microserviços, store global nem biblioteca de movimento adicional.
- Somente landing page técnica sem acesso a dados; evitar implementar login ou dashboard prematuros.
- Tokens CSS primitivos/semânticos e movimento apenas em fundação; UI-12-04 responsável por Design System completo.
- Verificadores de fronteira e segredo locais são controles preliminares, não substituem auditoria robusta, testes reais ou segurança do banco.
- Sem lockfile falso ou registro de teste inventado; versão fixada somente após instalação e ensaio reais.
- Auditoria final 2026-12-19: P08 da fundação foi comprovada pelos ensaios locais aplicáveis, mas a P08 global das unidades posteriores permanece aberta; CI remoto não bloqueia o início local da UI-12-02.
- UI-12-02: identidade de conta não é inferida nesta migration; `conta_id` técnico permanece nulo até UI-12-03 vincular sessão. Wrapper RPC expõe somente service_role e tabelas privadas não são expostas pela Data API.
- UI-12-02: não criar DDL para ENT-015, remessas, recebimentos ou saldos; P02 permanece fora da unidade.
- UI-12-03: identidade de ator vem exclusivamente da sessão Supabase/conta vinculada; o cliente não fornece ator nem permissões.
- UI-12-03: login por nome resolve e-mail no servidor e mantém resposta comparável para inexistente/inválido; recuperação não revela existência.
- UI-12-03: sessão técnica usa limite absoluto de 12 horas e inatividade de 60 minutos; logout revoga sessões da conta local.
- UI-12-03: perfil ADM não herda autorização operacional; PER negativa prevalece; N/NA não são concessões.
- UI-12-04: temas claro, escuro e automático, densidades compacta/padrão/confortável, escala 100–150% e modos padrão/reduzido/desativado são as únicas preferências visuais permitidas.
- UI-12-04: Playground é válido apenas em desenvolvimento; produção redireciona `/dev/playground` para `/`.
- UI-12-04: nenhum componente novo cria autorização, estado de negócio, métrica ou preferência.
