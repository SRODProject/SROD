# Impedimentos e limitações UI-12-01

- **BL-01 (resolvido):** registry npm acessível; `npm ci`, lockfile, instalação, gate local e auditoria executados.
- **BL-02 (resolvido localmente):** Docker disponível e Supabase CLI iniciado a pilha local isolada; o ambiente não contém dados reais.
- **BL-03 (não bloqueante para UI-12-02):** sem repositório GitHub ou conta Vercel/Supabase acessível; CI só configurada em YAML, não executada remotamente. Solução: criação/vinculação por responsável de contas/serviços gratuitos autorizados e ambiente isolado.
- **BL-04 (condição aplicável da P08 resolvida localmente):** matriz instalada, `npm ci`, build, peers, testes mínimos e protótipo isolado foram validados; permanece aberta a P08 global para casos posteriores de concorrência, segurança, capacidade e recuperação.
- **P01:** resolvida quanto à vigência em DOC-14 v3.0 §21; histórico preservado; não bloquear esta fundação por divergência editorial histórica.
- **UI-12-02/P02:** não aplicada; ENT-015 e persistência de remessas/recebimentos permanecem fora da migration desta unidade.
- **UI-12-02/P04:** aberta apenas nas parcelas de identidade, sessão, login e RLS por perfil não implementadas; replay e RLS estrutural de persistência foram testados localmente.
- **UI-12-02/P05:** não bloqueia testes sintéticos locais; região, plano, PITR, RPO/RTO e capacidade produtiva permanecem pendentes.
- **UI-12-02/P08:** persistência local comprovada por reset limpo, pgTAP, contrato TS, build e auditorias; casos posteriores de concorrência/carga/recuperação permanecem abertos.
- **UI-12-02/P09:** não aplicável; nenhum dado real, homologação ou implantação foi usado.

- **UI-12-03/P04:** resolvida localmente em Auth/RLS/sessão/revogação; resta apenas comprovação externa institucional de provedor, senha, capacidade e plano conforme P05/P09.
- **UI-12-03/P01:** não bloqueia esta parcela; DOC-04 já é consultado como fonte de PER da unidade.
- **UI-12-03/P05/P07/P09:** não bloqueiam testes sintéticos locais; permanecem para homologação, produção, fidelidade histórica e dados reais.
- **UI-12-03/P08:** validações locais concluídas para identidade/acesso; carga, concorrência ampliada e browser Safari real permanecem para UI-12-14.
- **UI-12-04/P04:** persistência de preferências usa identidade/sessão da UI-12-03; autoridade externa e matriz institucional completa continuam fora da conclusão visual local.
- **UI-12-04/P07:** persistência dos fundamentos DS/MOT implementada; fidelidade histórica, tecnologias assistivas reais e browser Safari permanecem pendentes.
- **UI-12-04/P08:** testes Vitest, Playwright, build, SQL e produção de Playground executados localmente; homologação de navegadores, acessibilidade assistiva e carga permanece aberta.
- **UI-12-04/Dependências UI-12-03:** última conta protegida por RPC, assistência sem session del actor, desativação/revogação administrativa e seed local com testes reais executados; P05/P07/P09 continuam externas.
- **UI-12-04/P07/P08/P09:** fidelidade histórica, Safari, tecnologias assistivas, homologação visual e dados reais permanecem pendentes; não bloqueiam a conferência local do Playground.
