# SROD-DOC-12 — Plano de Implementação

**Versão:** 1.0 | **Data:** 18/12/2026 | **Situação:** aprovado documentalmente — oficial | **Destino:** `docs/SROD-DOC-12.md`

## 1. Autoridade e finalidade (PI-001–004)

Planejar a reconstrução independente do SROD em monólito modular conforme DOC-11, sem implementar código nesta etapa. Aplicar DOC-00–05 e DOC-14 v2.0 fornecidos, DOC-06–11 v1.0 oficiais e registros de emissão 07–11. As reestruturações v2.0 não comprovam emissão oficial; confirmar vigência antes de executar parte controversa. Decisões expressas prevalecem somente no próprio escopo. Não resolver divergências normativas por implementação. O plano organiza entregas, não redefine RN, RF, RNF, PER, FLO, ENT, AI, DS, MOT, DC, VG ou AT. IDs PI e UI-12 são novos identificadores de planejamento, estáveis; não são estados da aplicação. Salvo indicação de recomendação, as diretrizes aprovadas são obrigatórias.

PI-002: desenvolver por incrementos verticais verificáveis (dados, aplicação, autorização, apresentação e testes pertinentes), reutilizando fundações. Entregar menor conjunto coerente, sem copiar comportamento legado incompatível. Não criar serviços distribuídos, ORM adicional, módulos ou funcionalidades fora do escopo. Sem armazenamento de PDFs digitalizados/comprovantes, controle de ponto, vigilância, ranking, metas individuais, canais externos de notificação ou operação offline.

PI-003: prioridade P0 = fundação/segurança/integridade, P1 = capacidade funcional e integração, P2 = consolidação/entrega; prioridade não altera regras operacionais nem autoriza ignorar segurança. Não estimar prazo/custo sem dados. Implementar controles transversais desde a primeira operação; fase final consolida evidências, não posterga segurança.

PI-004: cada unidade tem dependências de conclusão técnica para a integração indicada. Subentregas independentes podem iniciar antes, mediante contrato estável, fontes válidas e testes isolados; não marcar unidade inteira concluída por isso. Dependência normativa ausente bloqueia inclusive código persistente afetado. Fixtures fictícias e componentes puros não constituem solução de pendência.

## 2. Preparação do ambiente (PI-010–018)

| Ordem | Procedimento obrigatório | Evidência de saída |
|---|---|---|
| 1 | Preservar legado separado, somente leitura como referência; criar novo repositório Git, docs normativos com nomes estáveis, registro de vigência e estrutura AT-020–022. | Inventário de fontes/versões e commit inicial; nenhuma dependência de execução do legado. |
| 2 | Verificar releases estáveis e matriz de compatibilidade Node/Next App Router/React/TS strict/Tailwind/Supabase JS e SSR/CLI/PostgreSQL, Zod e TanStack Query. Usar npm e lockfile; ESLint, Prettier, Vitest, Testing Library, Playwright e pgTAP recomendados conforme AT-011. Conferir engines, peers, licença, manutenção, CVEs, suporte e ambiente Vercel. | Registro datado de fontes oficiais, versões candidatas e selecionadas, instalação limpa `npm ci`, tipos, build, execução e testes mínimos. Sem versões fixadas neste plano, sem `--force`, sem canary padrão. |
| 3 | Criar ambientes dev Next/Node e Supabase local/Docker, testes isolados, homologação e produção segregadas; recuperação isolada CONS-01. Configurar variáveis validadas e `.env.example` apenas com nomes; separar público/servidor, origens, parâmetros e credenciais. | Prova de isolamento de banco/credenciais, falha segura de configuração, nenhum segredo em Git/bundle/log. Preview não aponta produção. |
| 4 | Configurar migrações Supabase versionadas, schemas privados, papéis mínimos, testes SQL, seed exclusivamente fictício e reset apenas local/teste. Definir ordem por dependências reais de FKs e funções; bootstrap identidade/contexto sem dependências circulares, restrições instaladas antes de habilitar comandos. | Banco vazio reproduzível e atualização testada; revisão do SQL/RLS e plano de reversão compatível. Não criar ENT-015 afetada antes de INC-02. |
| 5 | CI por alteração: lockfile, formatação, lint, fronteiras, tipos, testes relevantes, análise de segredos/dependências, build; suíte integrada antes de integrar/release. Configurar entrega automatizada apenas para ambientes autorizados. | Logs vinculados ao commit; falhas impeditivas bloqueiam integração. Deploy produtivo não automático por merge. |
| 6 | Ensaiar Auth/RLS, RPC, serialização bigint/decimal, SSE finito, recuperação de tarefas, limites reais de Vercel/Supabase e bibliotecas de exportação/virtualização/acessibilidade quando necessárias. | Matriz de viabilidade com resultados, limitações e decisão de prosseguir por parte; homologação remota somente se ambiente autorizado. |

Configuração institucional real, região, planos, capacidade, scheduler, storage e segredos produtivos dependem de decisão/validação institucional. Não contratar nem criar conta externa por autonomia técnica. Fixar runtime e lockfile após ensaio conjunto; atualização posterior por mudança isolada e regressão. Nenhuma versão externa é recomendada como instalada neste documento.

## 3. Unidades de implementação e sequência (PI-020)

Cada UI-12 abaixo herda §§4–10: entrada = fontes aplicáveis vigentes, dependências da parcela satisfeitas, ambiente isolado e impedimentos resolvidos; entregável = código versionado, testes, rastreabilidade e evidências; conclusão = critério da linha + definição de concluído correspondente. Referências RF/FLO são índice de responsabilidade principal, não concessão de autorização nem certificação dos vínculos. RN/PER específicos devem ser resolvidos a partir das fichas concretas antes de cada caso de uso. RNF/AT transversais aplicam-se por incidência. Pnn referencia §8.

| Unidade / prioridade | Dependências de integração | Escopo e entregáveis | Aceitação específica | Fontes / bloqueios |
|---|---|---|---|---|
| UI-12-01 Fundação técnica / P0 | — | Novo Git, estrutura AT-020, matriz de versões, configuração e CI; protótipo técnico descartável de compatibilidade. | Instalação limpa, build, lint, tipos, testes mínimos e fronteiras verificadas. | DOC-11 §§2–4/14/16; P01/P08 conforme atividade |
| UI-12-02 Persistência e integridade transversal / P0 | 01 | Migrações de infraestrutura independente, contratos serializados, RPC, revisão, idempotência, histórico/auditoria e outbox; sem modelo relacional afetado por INC-02. | Banco limpo e atualização reproduzíveis; rollback, conflito, resultado incerto e ausência de evento antes do commit comprovados. | DOC-06 §§9–13; AT-040–069/080; RF-003,071,088-090; FLO-055-057; P01/P02/P04 |
| UI-12-03 Identidade, acesso e autorização / P0 | 02 | Auth, contas, trabalhadores, sessões, motor PER, escopos e concessões; administração protegida, seed fictício. | Matriz aplicável, negação, revogação, última conta, assistência sem impersonação e RLS testados; sessão conforme RNF. | DOC-04 §§3–7; AT-070–079; RF-066-070,093; FLO-046-047,049; P01/P04 |
| UI-12-04 Design System, movimento e preferências / P1 | 01 | Tokens, UI, padrões, modos MOT, Playground isolado e contratos de preferências; persistência de preferências depende de 03. | Estados, contraste, teclado, foco, temas, densidade, zoom e movimento reduzido testados; sem comandos reais no Playground. | DOC-08/09; AT-090–099; RF-097-101; P07/P08 |
| UI-12-05 Componentes de domínio e navegação / P1 | 03,04 | DC-010–039, VG, âncoras e shell AI; rotas, consulta equivalente e projeções fictícias no desenvolvimento dos componentes. | Fichas DC/AI atendidas em isolamento; rotas privadas autorizadas, foco e identidade preservados; integração real por unidade consumidora. | DOC-07/10; AT-030–039/090–099; RF-094-096; P01/P07 |
| UI-12-06 Cadastros e configuração institucional / P1 | 03,05 | Contextos, catálogos, fluxos/versionamento, metadados/fórmulas, turnos, calendário e administração aplicável; migração de materiais somente após 09. | Vínculos, versões, publicação, dependências, motivos e exclusão condicionada testados; configurações concretas não inventadas. | DOC-06 §3; AI-030–041; RF-001,008,010-012,063,087,091; FLO-001-005,043,045,058; P01/P03/P07 |
| UI-12-07 Comunicação e processamento durável / P0 | 02,03 | Outbox, log de distribuição, cursor seguro, SSE, recuperação, filas, lease/fencing e notificações internas; tarefas de exportação consumidas em 13. | CT-AT-09/10, destinatários e dedup, revogação e entrega sem navegador testados; janela/limites fundamentados. | DOC-05 §11; AT-080–089; RF-072-074,077; FLO-050-051; P04/P05/P07/P09 |
| UI-12-08 Remessas e recebimentos / P1 | 06,07 | Entrada, recebimentos múltiplos, conferência, divergências e disponibilização; integração DC-027. | Cardinalidade aprovada antes da persistência; múltiplas entregas, quantidades desconhecidas, saldo e autorização validados; sem anexos. | DOC-06 §4; DC-027; RF-038-043; FLO-006-009; P02/P03/P07 |
| UI-12-09 Caixas, documentos e cadastramento / P1 | 08 | Identidade, contador, etiquetas, caixa, metadados, correção, cancelamento/reversão e histórico; migração de fluxo de materiais com 06. | Unicidade concorrente, reserva histórica, 95000/99999, correções e vínculos testados; cancelamento não exclui histórico. | DOC-06 §4–5; DC-010/011/018/036; RF-002,004-007,009,013,024-026; FLO-010-012,029-030; P02/P03/P07 |
| UI-12-10 Execução regular e ambiente virtual / P1 | 09,07 | Estantes, estação, atribuição, atividade, assistência, passagem de turno, encaminhamento, impedimentos e ambiente de sete áreas com cinco na estação. | Exclusividade, lote conforme unidade, conclusão sem avanço automático, grade e alternativas acessíveis; confirmar no servidor. | DOC-06 §5; AI-050–055; DC-012–015/023; RF-014-023,036-037,060-062,064-065; FLO-013-019,022-023,044,048; P01/P03/P07 |
| UI-12-11 CQ, urgências e exceções / P1 | 10 | Reprovação, correção, reavaliação, urgente, transferência, regularização e histórico residual; integrar destinos excepcionais de custódia com 12B. | Reprovação até aceitação, etapa anterior somente, presença/custódia independentes, tentativas e impedimentos preservados. | DOC-06 §5; DC-024–026/030/034; RF-027-035,044,075; FLO-020-021,024-028,036,052,054,059; P03/P07 |
| UI-12-12A Produção oficial / P1 | 11 | Elegibilidade virtual, registro diário, reserva, confirmação, fechamento, ajustes e consulta; relatório oficial integrado com 13. | Sem dupla contagem, snapshots históricos, concorrência, ajustes autorizados e páginas válidas comprovados; produção não é etapa. | DOC-06 §7; DC-031/032; RF-051-059,085; FLO-031-035; P03/P07 |
| UI-12-12B Devolução e custódia / P1 | 12A | Preparação, devolução regular, saídas excepcionais, saldo, encerramento e correção; integrar urgências e produção. | Unidade indivisível quando exigida, saldo por unidade, regular condicionada à produção/fluxo e exceções distintas; saída não equivale a conclusão. | DOC-06 §6; DC-028; RF-045-050; FLO-037-042; P02/P03/P07 |
| UI-12-13 Indicadores, relatórios e consultas finais / P1 | 12B,07 | Dashboard, catálogo oficial, quatro níveis de relatório, histórico/auditoria de consulta, exportações e pesquisa integrada; retenção condicionada. | Valores reconciliados com fontes oficiais, zero/ausência distintos, escopo, exportações completas e snapshots testados; sem indicador novo. | DOC-02 §8; AI-070–072; AT-085; RF-076,078-086,102; FLO-053; P03/P04/P05/P09 |
| UI-12-14 Integração final, segurança e desempenho / P2 | 13 | Integrações previstas AT-110–114, regressão integral, capacidade, segurança, recuperação e conformidade transversal. | CT-AT-01–16 e critérios DS/MOT/DC/RNF aplicáveis com evidências; dependências de homologação explícitas. | DOC-03; DOC-11 §§12–16; RF-092; P01–P09 |
| UI-12-15 Homologação e preparação de implantação / P2 | 14 | Candidato versionado, ensaios em ambiente autorizado, plano de dados, runbook, evidências DOC-13 e decisão de liberação. | Homologação operacional expressa e autorização institucional separadas; implantação somente sob autorização específica. | DOC-11 §14; DOC-13 futuro; P01–P09 |

## 4. Dependências e caminho crítico (PI-021–024)

```mermaid
flowchart LR
 U01[01] --> U02[02] --> U03[03] --> U05[05] --> U06[06] --> U08[08] --> U09[09] --> U10[10] --> U11[11] --> U12A[12A] --> U12B[12B] --> U13[13] --> U14[14] --> U15[15]
 U01 --> U04[04] --> U05
 U03 --> U07[07] --> U08
 U07 --> U10
 U07 --> U13
```

Cadeia lógica de integração principal: 01→02→03→05→06→08→09→10→11→12A→12B→13→14→15, com 04 e 07 como ramos convergentes obrigatórios. Sem duração estimada, não é caminho crítico calculado por prazo. INC-02 é gate externo de 08 e das integrações de custódia/cadastro dependentes; não criar FK provisória nem limitar recebimentos à singularidade. 04 pode avançar em paralelo a 02/03, exceto persistência de preferências; componentes puros de 05 podem avançar após contratos de 04, sem autorização real até 03. 06 e 07 podem avançar paralelamente após suas entradas próprias. 13 pode desenvolver serializadores e consultas de fatos já estáveis antes de 12B, sem fechar Dashboard integral. Ensaios de capacidade e preparação de DOC-13 podem começar cedo.

A dependência de integração não é dependência de cada arquivo: decompor unidades em subentregas somente quando houver bloqueio ou valor verificável. Ex.: 11 integra retorno urgente e transferência; saídas definitivas exigem contrato de custódia de 12B, não implementar atalho. 12B depende da elegibilidade/produção de 12A para devolução regular, mas persistência independente de exceções pode ser desenvolvida após resolução de INC-02 e contratos pertinentes; concluir integração conjunta sem fazer 11 depender da conclusão integral de 12B. 12A não exige arquivamento completo quando a regra de elegibilidade não o exige. A publicação de fluxo em 06 não exige migração de materiais; a migração somente é integrada em 09/10. 07 fornece mecanismo de eventos, não exige implementação prévia de todos os fatos produtores; cada unidade produtora valida sua própria matriz notificável. 05 fornece componentes isolados; sua integração com fatos reais é responsabilidade dos módulos consumidores. Essas separações evitam ciclos de execução e não alteram dependências de negócio.

## 5. Protocolo de execução pela IA (PI-030–038)

1. Retomar o registro de progresso e Git; verificar branch, commit, versão de schema, testes anteriores e alterações locais do usuário. Não sobrescrever trabalho não relacionado.
2. Selecionar unidade/subentrega disponível por dependências e prioridade; consultar DOC-00 e DOC-11 e fontes específicas. Registrar IDs diretos, condições, decisões posteriores, cenários de rejeição, PER concreta e unidade transacional FLO. DOC-14 é fonte de esclarecimento de vigência/conflito, não contexto integral obrigatório de toda tarefa.
3. Verificar pendências e capacidade de execução. Se incompatibilidade material, registrar impacto e bloquear somente parcela; formular decisão necessária com alternativas e consequências. Não preencher lacunas por analogia. Prosseguir com outra parcela disponível.
4. Definir alteração mínima, testes e contratos; reaproveitar UI/DS/DC/MOT, portas e serviços públicos. Aplicar fronteiras AT-003/022; UI não decide regra nem autoriza; SQL crítico garante invariantes concorrentes. Não duplicar política divergente em TS e SQL. Nenhuma migração destrutiva ou dado real sem autorização.
5. Implementar e executar verificações proporcionais, incluindo sucesso, rejeição, concorrência e regressão pertinentes. Corrigir falhas técnicas autonomamente; não enfraquecer teste, autorização ou requisito para obter sucesso. Se ferramenta indisponível, registrar teste não executado, não simular resultado.
6. Revisar diff, migração, segurança, referências e efeitos laterais; registrar ADR complementar se necessário, atualizar progresso e evidências e realizar commit conforme §6. Continuar automaticamente dentro do contexto e capacidade disponíveis, sem pedir autorização a cada passo. Ao encerrar sessão, deixar ponto de retomada explícito; não presumir execução em segundo plano.

IA pode decidir nomenclatura técnica compatível, decomposição, teste, refatoração reversível, correção de bug e seleção fundamentada de ferramenta já admitida. Exigem decisão expressa: regra de negócio nova, mudança de RF/PER/escopo, conflito normativo, arquitetura estrutural, cardinalidade INC-02, contratação, dado real, migração institucional, destinação de dados, concessão de acesso produtivo ou implantação. Se faltarem credenciais/ambiente, não inventar nem solicitar segredo em chat; pedir provisionamento seguro. Não enviar dados reais ou segredos a IA. Decisões complementares de planejamento PI-A foram aprovadas conjuntamente.

## 6. Código-fonte, rastreabilidade e acompanhamento (PI-040–049)

Adotar Git com `main` estável protegida por verificações, branches curtas por unidade (`impl/ui-12-XX-descricao`), integração por revisão de diff e CI; sem branch permanente por módulo ou ambiente. Revisão independente humana quando exigida por risco/autoridade institucional; IA pode revisar alterações ordinárias sem declarar revisão humana. Commits pequenos e coerentes com prefixos `feat`, `fix`, `test`, `refactor`, `docs`, `build`, `chore` e identificador UI/RF quando aplicável. Não reescrever histórico compartilhado nem force-push sem autorização. Tags de versões liberadas vinculam commit, schema, lockfile e evidências; versionamento semântico técnico (major incompatibilidade aprovada, minor capacidade compatível, patch correção), distinto das versões documentais. Recuperar via revert ou correção progressiva; não executar downgrade SQL destrutivo automático. Atualizar dependências em alteração isolada com inventário, avaliação de risco e regressão; preservar versões reproduzíveis.

Manter em `docs/implementacao/` (Markdown versionado; evidências extensas em armazenamento técnico autorizado com referência, sem segredos): `progresso.md`, `rastreabilidade.md`, `impedimentos.md`, `evidencias.md` e ADRs conforme organização DOC-11. Não presumir Jira, serviço externo ou ferramenta contratada. Registro de implementação não substitui DOC-14.

| Registro | Campos mínimos |
|---|---|
| Progresso | UI-12, subentrega, prioridade, estado, dependências, fontes/versões, commit/schema, evidência, impedimento e próxima ação. |
| Rastreabilidade | UI/subentrega; decisão e RN/RF/RNF/PER/FLO concretos; ENT/AI/DS/MOT/DC/VG/AT aplicáveis; arquivo/símbolo/migração; ID de teste; evidência; resultado; lacuna ou não aplicabilidade justificada. |
| Evidência | ID estável, commit/schema/lockfile, ambiente e data, comando/cenário, resultado esperado/observado, falhas, referência de log/artefato, responsável pela execução (papel real). |
| Impedimento | ID, origem, parcela, tipo, impacto, dependência, condição de resolução, autoridade, alternativa independente, estado e evidência da resolução. |
| ADR | contexto, alternativas, decisão proposta/aprovada, motivo, impacto, riscos, fontes e validação; decisão normativa somente após autorização. |

Estados de acompanhamento (não estados do negócio): prevista, disponível, em andamento, bloqueada, implementada, validada tecnicamente; homologada/liberada são marcos separados de módulo/versão. Disponível exige entradas da parcela verificadas; implementada exige código e testes escritos, mas não significa testes aprovados; validada exige evidências executadas e critérios completos. Falha/regressão reabre estado pertinente e invalida evidência afetada. Unidade não aplicável apenas com fundamento documental, nunca para ocultar requisito. Atualizar após cada alteração relevante; registrar próxima atividade disponível e bloqueios; nova sessão verifica realidade do Git e ambiente antes de confiar no status. Não usar percentuais arbitrários. Cobertura: cada RF tem unidade responsável; cada RNF, PER, FLO e contrato aplicável deve ser associado a cenário ou justificativa individual durante implementação. Referências de consulta não conferem permissões coletivas. Registrar requisitos não implementados explicitamente.

## 7. Critérios de conclusão e qualidade (PI-050–059)

| Nível | Condições cumulativas para conclusão técnica |
|---|---|
| Tarefa | Escopo atendido, diff revisado, verificações pertinentes executadas e aprovadas, evidências e commit registrados; nenhuma falha impeditiva. |
| Componente | Contrato DS/DC/MOT, estados e variantes aplicáveis, teclado, foco, contraste, responsividade, alternativas e dados fictícios de Playground; testes e integração autorizada quando consumidor exigir. |
| Funcionalidade | RN/RF/PER/FLO aplicáveis atendidos; persistência, validação, erro, histórico, autorização, concorrência e UI coerentes; testes de sucesso/rejeição e rastreabilidade. |
| Módulo | Funcionalidades previstas verificadas, interfaces públicas, dependências e migrações testadas, regressão e integração cruzada; pendência impeditiva impede conclusão integral. |
| Fase/unidade | Entregáveis e critérios §3, entradas e dependências comprovadas, nenhuma lacuna impeditiva; evidências atualizadas. |
| Versão | Escopo de release explicitado, todas as unidades incluídas validadas, regressão, segurança, capacidade, recuperação e documentação de release; homologação e autorização produtiva ainda são marcos próprios. |

Validação técnica = evidências de execução verificáveis; homologação operacional = aceitação expressa por autoridade funcional competente, conforme DOC-13; autorização de produção = decisão institucional específica, distinta de aprovação de documento ou homologação. Não marcar como validado algo apenas planejado. Versão de teste parcial deve declarar limites e manter funcionalidades bloqueadas indisponíveis, sem bypass.

| Controle mínimo | Incidência e momento | Fonte |
|---|---|---|
| Lint, formatação, tipos strict, build, fronteiras e segredo | Cada alteração e CI; bundle servidor/cliente, dependências proibidas, ausência de Playground em produção | CT-AT-16, AT-140–142 |
| Unitário e componente | Políticas puras, contratos, fórmulas declarativas, precisão, estados, foco, temas e modos de movimento | CT-AT-01/11, DS, CT-MOT-01–15, CT-DC-01–22 |
| SQL e integração | PostgreSQL real local, migrações limpas/upgrade, constraints, RLS, RPC, rollback e lote | CT-AT-02–06/14; FLO-055–057 |
| Autorização e sessão | Matriz por ação/escopo/perfil, negação, assistência, revogação, acesso direto, cache e exportação; 12h/60min/aviso 5min | CT-AT-07/08/16; DOC-03/04 |
| Concorrência e reconexão | Disputas de caixa/estação/destino/etiqueta/produção, revisão, timeout antes/depois do commit, cursor, lease e dedup | CT-AT-02–10 |
| E2E/regressão | Incremento vertical e antes de integrar/release; fluxo regular, exceções, produção, devolução, notificações, preferências, relatórios | CT-AT-12/15 |
| Acessibilidade | WCAG 2.2 AA como objetivo, teclado, zoom/texto 200%, leitor, contraste, refluxo, alternativas sem arraste/movimento; navegadores e dispositivos definidos nas fontes | CT-AT-11, RNF, DS/MOT/DC |
| Segurança | ASVS 5.0.0 nível 2 como referência, Top 10, XSS/CSRF/injeção, abuso, segredos, dependências, criptografia e controles superiores por risco | AT-075; RNF-118/119 |
| Capacidade e recuperação | P95 nas condições representativas, normal/pico/prolongado/sobrecarga/recuperação, SSE, filas, exportação, backups e restauração | CT-AT-13/14, RNF-018–028/120, AT-122 |

Crítica bloqueia implantação afetada; alta bloqueia até correção/mitigação validada; média planejada, baixa em manutenção; não aplicabilidade justificada (AT-075 e DOC-03). Falha de integridade, autorização, regressão impeditiva ou requisito obrigatório bloqueia conclusão técnica pertinente independentemente de classificação de segurança. Mock não comprova concorrência SQL; WebKit não substitui Safari real quando exigido. Metas P95/RPO/RTO são preliminares conforme DOC-03/11, não SLA. DOC-13 detalhará matriz, cenários, dados, protocolos e homologação; este plano não os substitui.

## 8. Pendências e impedimentos (PI-060)

I = impede implementação da parcela; H = impede validação/homologação pertinente; D = impede implantação; C = complementação/limitação documental, torna-se I se a informação for indispensável. P01–P09 correspondem a AT-P01–09 e preservam suas fontes; nenhuma baixa automática.

| ID / origem | Tipo e unidades afetadas | Condição de resolução / autoridade | Continuidade independente |
|---|---|---|---|
| P01 — INC-01, AT-P01, DS-P06 | I/C: todas as ações dependentes de vigência, especialmente 03 | Confirmar DOC-04 oficial 1.1 versus 1.0 citado e situação DOC-00–05/14 v2.0; responsável documental; recuperar fonte histórica se necessário. | Setup, componentes puros e contratos inequivocamente aprovados. |
| P02 — INC-02, AT-P02, ADR-11-12 | I: 08/09/12B e integrações reais derivadas | Responsável aprovar modelo remessa/recebimento após avaliar entrega física com múltiplas remessas; harmonizar DOC-06 §2.2/§4 e FLO-006; 1:N é recomendação, não decisão. | Fundações, cadastros independentes, UI fictícia, contratos puros; não implementar persistência afetada. |
| P03a — Q-02A | I/C: 06/08/09 | Definir códigos/normalização/limites ainda ausentes e fórmulas concretas por projeto com autoridade competente; IA pode validar mecanismo declarativo. | Configurador e testes fictícios de regras confirmadas. |
| P03b — Q-06A/P-RN-041 | I: 11, exceção de retorno distante | Decisão normativa específica se necessária; manter somente etapa anterior e limitação aprovada. | CQ e correções já definidas. |
| P03c — Q-09A | I/H: 06/10/11/13 | Calendário/feriados, critérios técnicos de conectividade e parâmetros remanescentes; responsável funcional/técnico conforme fonte. | Turnos e disponibilidade com regras confirmadas; não inventar calendário institucional. |
| P03d — Q-12A/Q-17D | I/H/D: 09–13 e retenção | Confirmar lacunas de fórmulas/recortes, limites de imagens e modelos institucionais; política de retenção pela instância competente. Não ampliar catálogo de indicadores. | Indicadores, páginas e relatórios já especificados; sem descarte não autorizado. |
| P04 — Q-15A, AT-P04 | I/H: 01–03/07/13/14 | Ensaiar Auth, login usuário/e-mail, senha, cookies, revogação, SQL/RLS, ASVS; fundamentar abuso, atraso, replay/idempotência e armazenamento temporário. Técnico; mudança de requisito exige responsável. | Código puro, ensaios isolados e partes com contrato confirmado. |
| P05 — Q-15B, AT-P05 | H/D e I se inviabilidade técnica: 07/13–15 | Provar planos, região, capacidade/custo, limites SSE, scheduler, backups/PITR, RPO/RTO e carga; autoridade institucional para contratação/estrutura, técnico para ensaios. | Docker/local e desenvolvimento fictício; não presumir capacidade produtiva. |
| P06 — Q-16A, AT-P06 | I se migração escolhida; H/D: 15 | Inventário do legado e decisão expressa sobre migrar; fontes, mapeamento, autorização e reconciliação. Responsável/instituição. | Reconstrução independente e dados fictícios. |
| P07 — AT-P07 e limitações históricas | C/H ou I material: 04–14 | Consultar desdobramentos abaixo; recuperar fonte ou obter decisão pontual quando insuficiente; testar critérios práticos. | Parcelas inequívocas; sem certificar fidelidade histórica. |
| P08 — AT-P08 | I/H: 01 e validações seguintes | Matriz instalada, compatibilidade, execução de CT e evidências reais. Responsabilidade técnica. | Especificação e preparação, não liberação sem teste. |
| P09 — AT-P09/ADR-11-13 | D/H e I para tratamento real/destinação: 07/13/15 | Autorização de dados, retenção/destinação, responsáveis, infraestrutura e produção pela instância competente. | Desenvolvimento local fictício; nenhum dado real, destinação ou deploy produtivo. |

P07 preserva integralmente os registros, não reclassifica como resolvidos:
- AI-P01: sete áreas atuais aprovadas, fidelidade à nomenclatura histórica não comprovada; AI-P02/03: lacunas operacionais e INC-01/02.
- DS-P01: renderização/acessibilidade; DS-P02: cores/ícones reais e mapeamento autorizado; DS-P03: não criar prioridade documental independente de URGENTE; DS-P04: movimento/organização especificados, dependências e ensaios abertos; DS-P05/06: limitações e vigência.
- MOT-P01: fluidez/usabilidade/assistivas; MOT-P02: geometrias VG entregues documentalmente, legado e fidelidade prática não comprovados; MOT-P03: cursores/serviços especificados, versões e prova prática pendentes; MOT-P04: limitações herdadas.
- DC-P01–04: vetores/âncoras, testes, dependências e INC-01/02 preservados; nenhum encerramento integral.
- LD-01/02 (CQ/interrupção: 10/11), LD-03 (divergências: 08), LD-04–06 (turnos/calendário: 06/10), LD-07/08 (regularização/inconsistência residual: 11/13): DOC-14 §12.3 registra tratamento documental, sem certificação de suficiência; confrontar fichas e decisões antes da implementação.
- L05-01–06 (DOC-14 §12.2): pertinência dos pares de rastreabilidade, referências secundárias, autorização/cumulatividade, unidades residuais, destinatários e motivos/LD não certificados integralmente; afetam respectivamente todas as unidades pertinentes, sobretudo 03/06–13. Preservar as demais limitações de §12.2 e fontes anteriores, inclusive ausência de releitura das 1.484 páginas históricas. Não presumir atomicidade residual ou destinatário por analogia.

Quando uma pendência é resolvida, registrar evidência e decisão, atualizar vínculo ao DOC-14 e reavaliar dependências; não encerrar outras pendências por associação. Se não impede a parcela, registrar justificativa e seguir. P03 na tabela §3 significa P03a–d conforme incidência.

## 9. Implantação, migração e recuperação (PI-070–078)

Preparar runbook versionado antes da homologação. Responsabilidades funcionais: responsável do projeto valida escopo/documentação e encaminha decisões; representantes operacionais autorizados homologam fluxos; instância institucional competente autoriza dados, infraestrutura, retenção, piloto/produção. Responsabilidades técnicas: mantenedor autorizado prepara CI, migrações, backups, observabilidade e rollback; operador de infraestrutura autorizado executa mudanças produtivas; responsável de segurança/privacidade designado avalia riscos e incidentes. São funções a designar, não atribuições nominais ou autorização automática por perfil ADM/PER-220–223. IA prepara e verifica em ambiente permitido, não concede autorização institucional.

1. Inventariar recursos e dependências, confirmar planos, região, limites reais, domínios, HTTPS, configuração e credenciais por ambiente. Validar segregação, segredos rotacionáveis, acesso mínimo e scheduler durável. Aprovar parâmetros operacionais, política de retenção e responsáveis antes de tratar dados reais.
2. Avaliar legado sem pressupor migração: inventário de fontes, formatos, volume, qualidade, IDs, custódia, histórico, produção, contas e dados pessoais; definir escopo e decisão de migrar/não migrar. Se autorizado, elaborar mapeamento, preservar referências e unicidade, identificar inconsistências, testar com dados fictícios ou exceção anonimizada autorizada; reconciliação de contagens/saldos/identidade/produção e histórico, sem inventar fatos ausentes. Recuperação com dados reais somente sob CONS-01. Não importar senhas em texto simples nem reutilizar credenciais indevidamente. Ensaiar corte, repetição segura e reversão; impedir duplicação. Sem inventário não afirmar migração viável.
3. Preparar dados iniciais: catálogos e configurações aprovadas, bootstrap administrativo seguro com autoridade suficiente, sem senha fixa ou permissões indiscriminadas; dados de produção conferidos por autoridade funcional. Fixtures nunca promovidas a dados reais. Aprovar parâmetros/formulas/cores quando institucionais.
4. Gerar candidato imutável a partir do commit/tag e lockfile; executar CI integral, verificar migração em cópia de teste e compatibilidade app/schema, backups e restauração comprovada. Separar execução controlada de migração do start de instâncias. Registrar ponto de recuperação e responsáveis. Homologação conforme DOC-13; ausência de autorização impede produção.
5. Após autorização expressa, executar implantação controlada em janela e escopo definidos pela instituição, aplicar migrações revisadas com backup pertinente, disponibilizar app compatível e executar smoke tests autorizados (sessão, escopo, consultas, integridade, SSE, filas, notificações e operação essencial sem fato físico fictício em produção). Registrar versão, resultado e decisão de disponibilização; piloto não implica liberação geral.
6. Monitorar latência, falhas, segurança, filas/leases, SSE, banco, backups e disponibilidade conforme AT-123/131. Alertas técnicos somente aos responsáveis autorizados, sem vigilância ou alertas por indicadores operacionais. Disponibilidade 24h×7d, bruta/ajustada no mês civil; meta percentual pendente. RPO 1h/RTO 4h preliminares; comprovar restauração consistente e retomada, não frequência nominal.
7. Em incidente: identificar severidade/escopo, preservar evidências minimizadas, conter exposição ou operação insegura, escalar ao responsável técnico e autoridade funcional/institucional conforme impacto. Resultado incerto exige reconciliação oficial, não repetição cega. Falha de autorização nega; falha DB não confirma; SSE indisponível sinaliza desatualização; fila/relatório falho não impede operação independente. Não alterar fatos/histórico para ocultar incidente.
8. Reversão: rollback de app só se compatível com schema/dados; preferir correção progressiva. Restauração autorizada em ambiente protegido, verificação de ponto consistente, Auth, vínculos, produção, histórico, eventos e dedup; reconciliar operações confirmadas posteriores e reaplicar destinação legítima. Não fazer downgrade destrutivo automático. Retomada após validação técnica e autorização de quem detém responsabilidade operacional/institucional aplicável. Registrar causa, impacto, recuperação e teste de regressão.

## 10. Continuidade documental (PI-080–084)

Manter fontes normativas estáveis no Git; divergências registradas com versão, trecho/ID, consequência e autoridade. Correção editorial não muda decisão; decisão técnica complementar reversível dentro do escopo pode ser proposta/registrada em ADR e consolidada para aprovação; alteração normativa/arquitetural/escopo exige ato expresso, revisão dos documentos afetados e análise de impacto em código, migrações e testes antes de integração. DOC-14 mantém registro oficial de decisões/pendências; registros de implementação são evidências auxiliares. Não alterar automaticamente documentos aprovados. Se nova decisão invalida código existente, bloquear uso afetado e replanejar regressão; preservar histórico.

| Fonte | Harmonização futura (sem edição nesta etapa) |
|---|---|
| DOC-00 | Referenciar DOC-06–12 e emissões; confirmar situação das reestruturações e catálogo documental; indicar DOC-12 como sequência e protocolo de execução. |
| DOC-01–05 | Confirmar versões e resolver conflitos materiais/LD conforme decisões; nenhuma nova RN/RF/RNF/PER/FLO proposta pelo plano. |
| DOC-06 | Resolver INC-02 por decisão específica; incorporar cursor/guarda/log de distribuição e fencing conforme DOC-11, sem nova entidade de negócio. |
| DOC-07–10 | Consumir AI/DS/MOT/DC/VG e seus critérios; manter pendências práticas, sem alterar rotas/tokens/geometria. |
| DOC-11 | Referenciar PI e evidências futuras de compatibilidade, infraestrutura, segurança e recuperação; não declarar AT-P resolvidas. |
| DOC-14 | Incorporar PI-A01–05 aprovadas, P01–09 e registros 07–12; confirmar versões oficiais; preservar todas as limitações e decisões anteriores. |
| DOC-13 | Detalhar testes e homologação: CT-AT-01–16, CT-MOT-01–15, CT-DC-01–22, DS/RNF, cenários RF/FLO, matriz PER/RLS, capacidade, recuperação, migração e autorização; definir evidências, responsabilidades e gates sem inventar metas institucionais. |

## 11. Decisões complementares aprovadas

| ID | Decisão / fundamentação | Limite |
|---|---|---|
| PI-A01 | Unidades e grafo de integração §3–4; separar fundação, configuração, execução e consolidação por dependência real. | Ordem técnica, não muda fluxo operacional; paralelismo por parcela. |
| PI-A02 | Git com main estável, branches curtas, commits rastreáveis e tags técnicas. | Sem ferramenta externa ou política institucional presumida. |
| PI-A03 | Registros Markdown versionados e estados de acompanhamento §6. | Não estados de negócio; não substituem DOC-14. |
| PI-A04 | Protocolo autônomo, critérios de conclusão e gates §5/7/8. | Não autoriza alterações normativas ou execução produtiva. |
| PI-A05 | Runbook e responsabilidades por função §9, implantação condicionada. | Não designa pessoas, contrata recursos ou autoriza dados reais. |

## 12. Auditoria documental final e limites

Conferência dirigida das 18 fontes anexadas e do arquivo produzido, com verificação estrutural automatizada do índice RF/FLO e das dependências de integração. As referências de cada unidade são agrupadas; a implementação deverá individualizar a incidência normativa. Não se declara certificação semântica integral de todos os vínculos ou releitura das fontes históricas não fornecidas.

| Controle | Resultado documental |
|---|---|
| Cobertura do enunciado §§3.1–3.14 | §§1–11 contemplam estratégia, setup, fases, unidades, dependências, autonomia, Git, rastreabilidade, conclusão, qualidade, pendências, implantação, acompanhamento e continuidade. |
| Cobertura de RF/FLO | Índice cobre RF-001–102 e FLO-001–059; cobertura de planejamento, não implementação nem teste individual. |
| Arquitetura e módulos | Doze módulos AT-004 atendidos por unidades e controles transversais; sem novo módulo de negócio. |
| Dependências | 16 unidades, ordem topológica conferida; integração sem ciclo; subentregas condicionadas explicitadas. |
| Segurança e autorização | AT, RNF e PER preservados; testes e condições de liberação separados. |
| Pendências | AT-P01–09, INC, Q, AI/DS/MOT/DC, LD/L05 e DOC-14 §12.2 preservados; sem baixa automática. |
| Critérios e continuidade | Evidência por commit/schema, teste, estado, bloqueio, responsabilidade e próximo passo; DOC-13 recebe detalhamento. |
| Limites | Sem código, instalação, DDL, teste prático, estimativa, contratação, tratamento real, homologação ou autorização de produção. |

**Parecer da auditoria anterior à aprovação:** apto à apreciação documental como planejamento condicionado. A confirmação de vigência das reestruturações, INC-02 e demais gates não impede aprovar o plano, mas impede executar as parcelas correspondentes enquanto não resolvidos. Nenhuma fonte anterior modificada. Aprovação expressa registrada em 18/12/2026; DOC-12 v1.0 emitido com registro de emissão, preservando conteúdo e pendências. Próxima etapa: DOC-13 — Testes e Homologação.

### Fontes efetivamente fornecidas

- `SROD-DOC-00_v2.0.md` (613 linhas; SHA-256 `c5f5f4a8112bb3c9…`).
- `SROD-DOC-01_v2.0.md` (2777 linhas; SHA-256 `aafb73199cfc3eaf…`).
- `SROD-DOC-02_v2.0.md` (1910 linhas; SHA-256 `3358a217967f5d89…`).
- `SROD-DOC-03_v2.0.md` (1310 linhas; SHA-256 `97c6c183b3218c43…`).
- `SROD-DOC-04_v2.0.md` (827 linhas; SHA-256 `392d108f2dd9eb24…`).
- `SROD-DOC-05_v2.0.md` (1867 linhas; SHA-256 `355b8abe7cc77c9c…`).
- `SROD-DOC-06_v1.0.md` (229 linhas; SHA-256 `d1239526700323d7…`).
- `SROD-DOC-07_registro_de_emissao.md` (13 linhas; SHA-256 `be86dc9bbd954348…`).
- `SROD-DOC-07_v1.0.md` (144 linhas; SHA-256 `0fd0df7b4614ca1d…`).
- `SROD-DOC-08_registro_de_emissao.md` (11 linhas; SHA-256 `81ba0272c28d2834…`).
- `SROD-DOC-08_v1.0.md` (344 linhas; SHA-256 `75cbcfebdc9990c4…`).
- `SROD-DOC-09_registro_de_emissao.md` (13 linhas; SHA-256 `8e13c498dc25f7c1…`).
- `SROD-DOC-09_v1.0.md` (267 linhas; SHA-256 `87a834faa75e6e2c…`).
- `SROD-DOC-10_registro_de_emissao.md` (18 linhas; SHA-256 `67b63520417b1887…`).
- `SROD-DOC-10_v1.0.md` (215 linhas; SHA-256 `0b72e3af76fe16d3…`).
- `SROD-DOC-11_registro_de_emissao.md` (45 linhas; SHA-256 `d1cc9bc3cd783686…`).
- `SROD-DOC-11_v1.0.md` (402 linhas; SHA-256 `c297de6763a87e49…`).
- `SROD-DOC-14_v2.0.md` (2018 linhas; SHA-256 `4bb34946d17e894b…`).


---

# SROD — Registro de emissão e harmonização do DOC-12

**Data:** 18/12/2026 | **Aprovação expressa:** “Documento aprovado”.

DOC-12 v1.0 oficial; destino `docs/SROD-DOC-12.md`. Emissão autorizada pelo enunciado §9 e pela aprovação expressa. Conteúdo normativo preservado; sete substituições editoriais de situação, vigência e registro da aprovação, verificadas por reversão textual integral. Nenhuma fonte anterior modificada.

## Decisões aprovadas

| ID | Decisão / fundamentação | Limite |
|---|---|---|
| PI-A01 | Unidades e grafo de integração §3–4; separar fundação, configuração, execução e consolidação por dependência real. | Ordem técnica, não muda fluxo operacional; paralelismo por parcela. |
| PI-A02 | Git com main estável, branches curtas, commits rastreáveis e tags técnicas. | Sem ferramenta externa ou política institucional presumida. |
| PI-A03 | Registros Markdown versionados e estados de acompanhamento §6. | Não estados de negócio; não substituem DOC-14. |
| PI-A04 | Protocolo autônomo, critérios de conclusão e gates §5/7/8. | Não autoriza alterações normativas ou execução produtiva. |
| PI-A05 | Runbook e responsabilidades por função §9, implantação condicionada. | Não designa pessoas, contrata recursos ou autoriza dados reais. |

## Pendências e dependências preservadas

I = impede implementação da parcela; H = impede validação/homologação pertinente; D = impede implantação; C = complementação/limitação documental, torna-se I se a informação for indispensável. P01–P09 correspondem a AT-P01–09 e preservam suas fontes; nenhuma baixa automática.

| ID / origem | Tipo e unidades afetadas | Condição de resolução / autoridade | Continuidade independente |
|---|---|---|---|
| P01 — INC-01, AT-P01, DS-P06 | I/C: todas as ações dependentes de vigência, especialmente 03 | Confirmar DOC-04 oficial 1.1 versus 1.0 citado e situação DOC-00–05/14 v2.0; responsável documental; recuperar fonte histórica se necessário. | Setup, componentes puros e contratos inequivocamente aprovados. |
| P02 — INC-02, AT-P02, ADR-11-12 | I: 08/09/12B e integrações reais derivadas | Responsável aprovar modelo remessa/recebimento após avaliar entrega física com múltiplas remessas; harmonizar DOC-06 §2.2/§4 e FLO-006; 1:N é recomendação, não decisão. | Fundações, cadastros independentes, UI fictícia, contratos puros; não implementar persistência afetada. |
| P03a — Q-02A | I/C: 06/08/09 | Definir códigos/normalização/limites ainda ausentes e fórmulas concretas por projeto com autoridade competente; IA pode validar mecanismo declarativo. | Configurador e testes fictícios de regras confirmadas. |
| P03b — Q-06A/P-RN-041 | I: 11, exceção de retorno distante | Decisão normativa específica se necessária; manter somente etapa anterior e limitação aprovada. | CQ e correções já definidas. |
| P03c — Q-09A | I/H: 06/10/11/13 | Calendário/feriados, critérios técnicos de conectividade e parâmetros remanescentes; responsável funcional/técnico conforme fonte. | Turnos e disponibilidade com regras confirmadas; não inventar calendário institucional. |
| P03d — Q-12A/Q-17D | I/H/D: 09–13 e retenção | Confirmar lacunas de fórmulas/recortes, limites de imagens e modelos institucionais; política de retenção pela instância competente. Não ampliar catálogo de indicadores. | Indicadores, páginas e relatórios já especificados; sem descarte não autorizado. |
| P04 — Q-15A, AT-P04 | I/H: 01–03/07/13/14 | Ensaiar Auth, login usuário/e-mail, senha, cookies, revogação, SQL/RLS, ASVS; fundamentar abuso, atraso, replay/idempotência e armazenamento temporário. Técnico; mudança de requisito exige responsável. | Código puro, ensaios isolados e partes com contrato confirmado. |
| P05 — Q-15B, AT-P05 | H/D e I se inviabilidade técnica: 07/13–15 | Provar planos, região, capacidade/custo, limites SSE, scheduler, backups/PITR, RPO/RTO e carga; autoridade institucional para contratação/estrutura, técnico para ensaios. | Docker/local e desenvolvimento fictício; não presumir capacidade produtiva. |
| P06 — Q-16A, AT-P06 | I se migração escolhida; H/D: 15 | Inventário do legado e decisão expressa sobre migrar; fontes, mapeamento, autorização e reconciliação. Responsável/instituição. | Reconstrução independente e dados fictícios. |
| P07 — AT-P07 e limitações históricas | C/H ou I material: 04–14 | Consultar desdobramentos abaixo; recuperar fonte ou obter decisão pontual quando insuficiente; testar critérios práticos. | Parcelas inequívocas; sem certificar fidelidade histórica. |
| P08 — AT-P08 | I/H: 01 e validações seguintes | Matriz instalada, compatibilidade, execução de CT e evidências reais. Responsabilidade técnica. | Especificação e preparação, não liberação sem teste. |
| P09 — AT-P09/ADR-11-13 | D/H e I para tratamento real/destinação: 07/13/15 | Autorização de dados, retenção/destinação, responsáveis, infraestrutura e produção pela instância competente. | Desenvolvimento local fictício; nenhum dado real, destinação ou deploy produtivo. |

P07 preserva integralmente os registros, não reclassifica como resolvidos:
- AI-P01: sete áreas atuais aprovadas, fidelidade à nomenclatura histórica não comprovada; AI-P02/03: lacunas operacionais e INC-01/02.
- DS-P01: renderização/acessibilidade; DS-P02: cores/ícones reais e mapeamento autorizado; DS-P03: não criar prioridade documental independente de URGENTE; DS-P04: movimento/organização especificados, dependências e ensaios abertos; DS-P05/06: limitações e vigência.
- MOT-P01: fluidez/usabilidade/assistivas; MOT-P02: geometrias VG entregues documentalmente, legado e fidelidade prática não comprovados; MOT-P03: cursores/serviços especificados, versões e prova prática pendentes; MOT-P04: limitações herdadas.
- DC-P01–04: vetores/âncoras, testes, dependências e INC-01/02 preservados; nenhum encerramento integral.
- LD-01/02 (CQ/interrupção: 10/11), LD-03 (divergências: 08), LD-04–06 (turnos/calendário: 06/10), LD-07/08 (regularização/inconsistência residual: 11/13): DOC-14 §12.3 registra tratamento documental, sem certificação de suficiência; confrontar fichas e decisões antes da implementação.
- L05-01–06 (DOC-14 §12.2): pertinência dos pares de rastreabilidade, referências secundárias, autorização/cumulatividade, unidades residuais, destinatários e motivos/LD não certificados integralmente; afetam respectivamente todas as unidades pertinentes, sobretudo 03/06–13. Preservar as demais limitações de §12.2 e fontes anteriores, inclusive ausência de releitura das 1.484 páginas históricas. Não presumir atomicidade residual ou destinatário por analogia.


As 16 unidades e suas dependências permanecem conforme DOC-12 §§3–4. A aprovação não resolve INC-01/02, não confirma a vigência das reestruturações v2.0 e não libera as parcelas bloqueadas. Preservar os registros anteriores e as limitações históricas.

## Harmonização e encaminhamentos

| Fonte | Harmonização futura (sem edição nesta etapa) |
|---|---|
| DOC-00 | Referenciar DOC-06–12 e emissões; confirmar situação das reestruturações e catálogo documental; indicar DOC-12 como sequência e protocolo de execução. |
| DOC-01–05 | Confirmar versões e resolver conflitos materiais/LD conforme decisões; nenhuma nova RN/RF/RNF/PER/FLO proposta pelo plano. |
| DOC-06 | Resolver INC-02 por decisão específica; incorporar cursor/guarda/log de distribuição e fencing conforme DOC-11, sem nova entidade de negócio. |
| DOC-07–10 | Consumir AI/DS/MOT/DC/VG e seus critérios; manter pendências práticas, sem alterar rotas/tokens/geometria. |
| DOC-11 | Referenciar PI e evidências futuras de compatibilidade, infraestrutura, segurança e recuperação; não declarar AT-P resolvidas. |
| DOC-14 | Incorporar PI-A01–05 aprovadas, P01–09 e registros 07–12; confirmar versões oficiais; preservar todas as limitações e decisões anteriores. |
| DOC-13 | Detalhar testes e homologação: CT-AT-01–16, CT-MOT-01–15, CT-DC-01–22, DS/RNF, cenários RF/FLO, matriz PER/RLS, capacidade, recuperação, migração e autorização; definir evidências, responsabilidades e gates sem inventar metas institucionais. |

O DOC-13 deverá detalhar testes e homologação, preservando os gates, critérios, dependências e responsabilidades do DOC-12. A auditoria anterior foi documental e dirigida; não houve certificação semântica integral, validação prática, homologação ou autorização de produção.

## Integridade da emissão

- SHA-256 da minuta aprovada: `abeb29564445f206533f12151c424120ebc05bddd70572bcda32564efa6e988d`.
- SHA-256 do documento oficial: `28bb7a9b739a3951bc0c742218b2622a3b69105129a48d9b7444dfe19f079439`.
