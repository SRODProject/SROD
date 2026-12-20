# UI-12-01 — Estado de implementação

- Estado: **validada tecnicamente em ambiente local / aguarda CI remoto e autorização externa**.
- Repositório Git: criado localmente com baseline normativa intacta.
- Implementado: árvore mínima AT-020, shell técnico sem operação, tokens fundacionais, verificadores locais, testes unitários, workflow CI, placeholders sem domínio ativo, lockfile reproduzível e protótipo local Next/Docker/Supabase.
- Pendente externo: execução remota de CI, vínculo GitHub autorizado e homologação/deploy de ambientes externos.
- Não antecipado: UI-12-02/03/04/05 e demais módulos; nenhuma migração de banco produzida.
- Próxima ação disponível: iniciar UI-12-02 somente após decisão de uso, mantendo P02/P01/P04 independentes.
- Auditoria final de encerramento: concluída em 2026-12-19; critérios locais satisfatórios, com CI remoto e homologação classificados como pendências externas não bloqueantes para UI-12-02.

# UI-12-02 — Estado de implementação

- Estado: **implementada e validada tecnicamente em ambiente local; P04/P08/P05/P09 permanecem abertos fora do escopo resolvido**.
- Dependência de entrada: UI-12-01 incorporada na `main` e regressão local verde.
- Implementado: migrations de schemas privados `srod_audit` e `srod_integration`; eventos, auditoria, outbox, consumo, idempotência; RPC privada e wrapper de servidor; RLS negada por padrão; contratos TypeScript serializáveis; testes SQL pgTAP e unitários.
- Não implementado: ENT-015 e persistência de remessa/recebimento; tabelas de conta/sessão; auth; RLS autenticada por perfil; cursor/SSE; tarefas de relatório; entidades operacionais posteriores.
- Próxima unidade disponível: UI-12-03, após resolver P04 para identidade/sessão e P01 para eventual fonte controvertida aplicável.

# UI-12-03 — Estado de implementação

- Estado: **implementada e validada tecnicamente em ambiente local; P04 resolvida nas parcelas executáveis do provedor local; P05/P07/P08/P09 preservadas fora da conclusão local**.
- Dependência de entrada: UI-12-01 e UI-12-02 incorporadas à base estável.
- Implementado: contas, perfis, PER, ajustes, escopos, etapas autorizadas, sessões, sincronização Auth, login por nome/e-mail, recuperação genérica, logout, Proxy de proteção, RLS privada, RPC pública restrita e integração com idempotência/auditoria da UI-12-02.
- Validado: pgTAP com identidade/perfil/sessão/revogação; login inválido/válido real no Supabase local; logout; redirecionamento de rota protegida; Vitest; build; lint; tipos; segredos; hashes.
- Não implementado: interfaces administrativas completas, calendário/turnos, eventos/SSE e funcionalidades operacionais posteriores.
- Próxima unidade disponível: UI-12-04 após conclusão desta auditoria; UI-12-05 depende ainda de UI-12-04 e UI-12-03.

# UI-12-04 — Estado de implementação

- Estado: **implementada e validada tecnicamente em ambiente local; persistência de preferências integrada à identidade da UI-12-03**.
- Dependência de entrada: UI-12-01, UI-12-02 e UI-12-03 disponíveis na base local.
- Implementado: tokens ampliados, temas claro/escuro/automático, densidades, escala textual, modos de movimento, componentes fundamentais, estados, sobreposições, tabs, Playground isolado e persistência de preferências por conta.
- Evidência visual: Chromium headless em resolução Desktop e viewport 320px; captura escura em `docs/implementacao/evidencias/ui1204-playground-dark.png`.
- Limitação: Safari real, NVDA/Narrador/VoiceOver/Orca reais e homologação institucional permanecem pendentes P07/P08/P09.
- Próxima unidade disponível: UI-12-05 após auditoria final desta unidade.
