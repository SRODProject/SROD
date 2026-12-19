# SROD-DOC-13 — Testes e Homologação

**Versão:** 1.0 | **Situação:** aprovado documentalmente — oficial | **Data:** 19/12/2026 | **Destino:** `docs/SROD-DOC-13.md`

## 1. Autoridade, alcance e convenções (TH-001–009)

**TH-001.** Este documento normatiza especificação, execução, registro, validação técnica e preparação da homologação do SROD. Não atesta execução, conformidade prática, certificação, homologação institucional ou autorização de produção. Fontes examinadas: DOC-00–05 e DOC-14 v2.0 (cabeçalhos indicam reestruturação para aprovação), DOC-06–12 v1.0 e registros de emissão DOC-07–12. A aprovação documental dos DOC-06–12 não encerra pendências herdadas. Preservam-se as decisões PI-A01–PI-A05 e o sequenciamento do DOC-12.

**TH-002.** Aplicar sempre fonte titular do contrato: RN → DOC-01; RF → DOC-02; RNF → DOC-03; PER → DOC-04 (ação, perfil, concessão, escopo e condições conjuntamente); FLO → DOC-05; ENT → DOC-06; AI → DOC-07; DS → DOC-08; MOT/CT-MOT → DOC-09; DC/VG/CT-DC → DOC-10; AT/CT-AT → DOC-11; PI/UI-12 → DOC-12; decisões/limitações → DOC-14 e registros de emissão. A referência secundária não cria obrigação, privilégio ou aprovação. Conflitos materiais bloqueiam apenas a parcela afetada até decisão competente.

**TH-003.** O catálogo deste documento é uma **especificação de testes**, não relatório de testes realizados. Teste especificado ≠ implementado ≠ executado ≠ aprovado. A evidência de mock, fixture, protótipo ou revisão textual não comprova banco real, integração, desempenho, segurança ou uso operacional efetivo.

**TH-004.** A IA poderá implementar, corrigir e reexecutar testes técnicos de contratos aprovados; não poderá modificar regra/resultado esperado para fazer um teste passar, assumir aprovação funcional, usar dados reais sem autorização, executar operação destrutiva em produção ou implantar. O responsável funcional/institucional homologa e autoriza implantação em decisões distintas. Dúvidas indispensáveis devem ser agrupadas; continuar trabalho independente.

**TH-005.** Identificadores: `TH-###` norma; `CT-13-<DOM>-###` caso/parametrização deste documento; `EX-13-<execução>` registro; `DF-13-<defeito>` ocorrência; `EV-13-<evidência>` arquivo/artefato; `MR-13-<vínculo>` associação. IDs estáveis e nunca reaproveitados. Os CT-AT/CT-MOT/CT-DC **mantêm seus identificadores originais**; CT-13 não os substitui.

**TH-006.** Todo caso é avaliado contra uma versão/commit imutável da implementação, schema/migração, configuração, contexto de autorização, massa de dados e ambiente identificáveis. Em mudança material, a evidência anterior deve ser marcada obsoleta para o escopo impactado e reexecutada a seleção de regressão.

**TH-007.** Prioridade técnica de teste: **T0** segurança, integridade, autorização, irreversibilidade, histórico e invariantes de concorrência; **T1** fluxo funcional, integração, acessibilidade e operação habitual; **T2** apresentação não crítica, compatibilidade complementar, melhorias de robustez. Esta é prioridade de execução de teste, não a prioridade P0/P1/P2 de implementação, nem inventa prioridade documental adicional à condição URGENTE.

**TH-008.** Resultados permitidos: `NAO_EXECUTADO`, `APROVADO`, `REPROVADO`, `BLOQUEADO`, `NAO_APLICAVEL`. `BLOQUEADO` exige pendência e condição de liberação; `NAO_APLICAVEL` exige demonstração documental de que o contrato não incide no objeto/versão. Não usar aprovado para testes parciais, interrompidos, simulados ou sem evidência. Quando houver execução parcial, registrar tentativas e manter estado agregador não aprovado até completar o escopo obrigatório.

**TH-009.** Rastreabilidade possui quatro medidas distintas: (a) especificações associadas a casos; (b) cenários realizados contra requisitos; (c) código exercitado; (d) testes efetivamente aprovados. Nenhuma porcentagem ou cobertura documental implica homologação. A matriz-base desta edição declara **cobertura planejada**, não cobertura de execução nem certificação semântica individual de todas as associações históricas.

## 2. Estratégia, responsabilidades e portas de qualidade (TH-010–019)

| Nível / modalidade | Testar | Momento e evidência mínima |
|---|---|---|
| Estático | Formatação, lint, tipos estritos, importações server-only, dependências, segredos, build, contratos e migrações | A cada alteração/PR; log de comando e commit. |
| Unitário | Políticas puras, cálculos, normalização, serialização, transições, erros, limites | A cada mudança da unidade; assertions sobre resultado observável. |
| Componente | DS/DC/MOT, semântica, foco, teclado, estados, temas, viewport | Mudança visual/contrato; resultado automatizado + inspeção pertinente. |
| SQL/integração | Constraints, triggers/RPC, RLS, Auth, serviço/API, outbox, transações | Banco PostgreSQL real isolado; evidência antes/depois e falha induzida. |
| Contrato | Schemas, DTO, bigint/decimal, erro seguro, estado incerto, paginação, cursores | Evolução de interface; versão e produtor/consumidor. |
| Funcional/operacional | RN/RF/PER/FLO por ação e variante positiva/negativa | Por incremento vertical; caso, massa e observáveis. |
| E2E | Jornadas multissetoriais autorizadas e módulos integrados | Antes de validar unidade integrada/release; evidências ponta a ponta. |
| Segurança | Matriz PER, sessão, RLS, RPC, escopo, vazamentos, abuso, ASVS aplicável | Toda alteração de fronteira; gate de release. |
| Desempenho/resiliência | P95, concorrência, capacidade, degradação, recuperação/backup | Baseline por operação alterada e campanha anterior a homologação; premissas reais. |
| Compatibilidade/acessibilidade/visual | Navegadores aprovados, dispositivos, zoom, WCAG objetivo, reduced motion | Componentes e release; relatório manual quando automação não basta. |

**TH-010.** Selecionar testes por impacto no grafo `RN/RF/RNF/PER/FLO/ENT/AI/DS/MOT/DC/AT → caso → unidade → código → evidência`. A mudança em norma transversal exige inspecionar todos os consumidores pertinentes. Uma nova dependência ou correção reabre regressão funcional, segurança, dados e apresentação afetadas. Não executar apenas caminho feliz.

**TH-011.** Suíte em camadas: *smoke* rápido de configuração/build/login seguro; unidade e componente por alteração; SQL/integração e contratos por módulo; E2E de jornadas críticas; segurança/regressão; carga/recovery em ambiente adequado. Separar testes de fato real de doubles de dependência. Tests flaky são falhas de confiabilidade: isolar, investigar causa, registrar repetição, proibir promoção silenciosa ou reclassificação para aprovado; exceção temporária requer aceite técnico documentado e não dispensa gate impeditivo.

**TH-012.** Entrada: fonte aplicável identificada, contrato inequívoco, versão, ambiente isolado, massa reproduzível, perfis e permissões, dependências mínimas e condição de segurança. Falta de definição normativa → BLOQUEADO; falta de ambiente/evidência → NAO_EXECUTADO ou BLOQUEADO conforme ensaio impedido. Um teste pode iniciar em unidade independente apesar de bloqueio de outra.

**TH-013.** Interromper teste que possa atingir dados/serviço reais indevidamente, expor segredo, alterar evidência, produzir efeito destrutivo não autorizado, ou quando o resultado não seja atribuível ao commit/configuração. Preservar log e estado, restaurar somente ambiente permitido. Retomar após isolamento, reparo, redefinição de massa e validação de precondições, com nova execução identificada.

**TH-014.** Saída de suíte: todos os casos obrigatórios aplicáveis executados e aprovados, evidências válidas, inexistência de defeitos impeditivos, bloqueios tratados ou escopo formalmente limitado sem afetar gate. `NAO_APLICAVEL` não se aplica a requisito existente apenas por ser oneroso. Um teste bloqueado T0 impede validação integrada da parcela a que pertence.

**TH-015.** Responsabilidades funcionais, sem nomeação institucional: IA/desenvolvimento especifica e executa testes técnicos e corrige implementação; revisor técnico confere evidências, contratos e segurança quando designado; responsável funcional confirma resultados operacionais reais; autoridade institucional decide dados reais, recursos, retenção, homologação quando competente e liberação produtiva. Ausência de designação não transfere poder à IA.

**TH-016.** Ligar cada unidade aos gates PI-030–059: código compilado não implica teste aprovado; verificação local não substitui integração real; tag de release exige resultado integral; a dependência de UI-12 mantém-se como no DOC-12, sem reordenar. Testes transversais são incorporados desde UI-12-01, não apenas UI-12-14.

**TH-017.** Automação recomendada, condicionada a compatibilidade instalada AT-011: ESLint/Prettier/TypeScript, Vitest, Testing Library, Playwright e pgTAP, Supabase local/Docker, npm/lockfile; CSS/WAAPI verificados por E2E e inspeção. Ferramentas não constituem obrigação de contratação nem evidência de qualidade por si. Versões fixadas apenas após ensaio de matriz real.

**TH-018.** Em CI usar `npm ci`, formatação/lint, tipos, testes selecionados, inspeção de dependências e segredos, build e testes SQL/E2E quando ambiente adequado; evidenciar comandos e exit codes. Bloquear integração se falhar verificação obrigatória ou faltar evidência essencial. Merge nunca autoriza produção automaticamente. Nenhum bypass temporário sem registro e sem compensar gate de risco.

**TH-019.** Critérios de risco: impacto (dados/histórico/autorização/continuidade/recebimento/produção/devolução), probabilidade (concorrência/complexidade/alteração), detectabilidade e reversibilidade. Priorizar disputas e resultados desconhecidos, acesso indevido e material histórico sobre diferenças cosméticas. Risco deve constar na ficha, sem inventar métrica institucional.

## 3. Ambientes, massa, isolamento e reprodutibilidade (TH-020–029)

**TH-020.** Desenvolvimento e testes automatizados isolados, homologação separada e produção segregada como DOC-12 §2; recuperação de dados reais exclusivamente em ambiente autorizado isolado segundo CONS-01. Nenhuma preview, CI ou execução local deve apontar banco, Auth, storage ou segredos de produção. Somente ambiente de homologação autorizado poderá receber configuração aprovada; não presumir tal ambiente disponível.

**TH-021.** Fixtures sintéticas determinísticas: clientes, setores, projetos/letras, versões de fluxo, remessas, caixas, documentos, trabalhadores com/sem credencial, usuários COL/SUP/SER/CG/ADM, permissão individual permitir/negar/herdar, múltiplos setores, múltiplas sessões, estados/transições, urgentes, pendências, reprovação, produção e devolução. IDs não contíguos, números de caixa F001/F040/F041/F1000, dados de zero/false/NULL, data de virada de ano America/Sao_Paulo, 95000/99999 e texto extremo. Não usar identificadores ou dados pessoais reais em exemplos ou snapshots.

**TH-022.** Criar seed com versão e checksum, reset só em banco de teste verificado por allowlist explícita de identificação de ambiente e credenciais sem capacidade produtiva; negar reset caso haja dúvida. Preparar dados por transações/fixtures, restaurar por recriação ou rollback planejado, com dependências isoladas. Testes concorrentes usam recursos distintos ou sincronização controlada; evitar dependência de ordenação global.

**TH-023.** Segurança negativa: para cada ação sensível combinar sujeito autorizado, não autorizado por perfil, não autorizado por escopo/setor/etapa, negação individual, ausência de credencial, sessão revogada, identidade alterada, URL/API/RPC direta, múltiplas contas e dados não visíveis. Administrador não herda operação; SUP pode registrar em nome do executor sem impersonação; PER-N/NA nunca vira concessão. Aplicar a matriz concreta DOC-04 em vez de supor todas as ações de um perfil.

**TH-024.** Dados reais são proibidos como fixture ordinária; anonimização requer verificação de não reidentificação e autorização aplicável; pseudônimo não é anonimato. Sanitizar logs, screenshots, traces, dump, relatório de falha, nomes de arquivos e exportações. Registros de teste nunca devem carregar senhas/tokens/chaves ou dados excessivos.

**TH-025.** Provar isolamento de credenciais e RLS, Auth, arquivos temporários, jobs e canais SSE; não compartilhar cache privado entre usuários, escopos ou ambientes. Mock não valida SQL/RLS, limitações do plano Supabase/Vercel, evento/commit real ou backup restaurável.

**TH-026.** Matriz mínima de configuração da execução: hash Git/lockfile; Node, Next, React, TS, banco e extensões; migração aplicada; navegador e OS; viewport/zoom/tema/motion; flags autorizadas; perfil, escopo, versão de fluxo, timezone e lote de dados; regiões/limites de infraestrutura quando aplicável.

**TH-027.** Teste destrutivo de restore, reset, rollback e injeção de falha somente em ambiente isolado; backups e restauração de homologação dependem de responsabilidade e aprovação pertinentes. Proteção não deve ser removida para facilitar um ensaio.

**TH-028.** Compatibilidade: validar combinações previstas em DOC-03, DOC-08 e AT-141; Chrome, Edge, Firefox e Safari nas versões/ambientes homologados. Motor WebKit automatizado é evidência adicional, não prova de Safari real se este for exigido. Nenhum navegador/dispositivo extra se torna obrigatório por escolha da ferramenta.

**TH-029.** Ausência de parâmetros institucionais de carga, RPO/RTO, disponibilidade, retenção, volume histórico e infraestrutura impede afirmar conformidade final nesses tópicos, mas permite estabelecer método, coletar baseline sintético e testar invariantes em isolamento.

## 4. Contrato de um caso e resultado verificável (TH-030–039)

| Campo obrigatório (quando pertinente) | Preenchimento normativo |
|---|---|
| ID e versão | `CT-13-DOM-###`; revisão da ficha e origem aprovada. |
| Categoria, risco e prioridade | unit/integration/SQL/E2E/security/UI/performance/recovery; T0/T1/T2. |
| Contrato e rastreio | IDs exatos RN/RF/RNF/PER/FLO/ENT/AI/DS/MOT/DC/AT/PI; origem direta versus contextual. |
| Precondições e dados | Fixture/versionamento, estado inicial, contexto/fluxo, ator/escopo e ambiente. |
| Passos | Comando, consulta ou sequência concreta; via UI e via serviço/RPC quando pertinente. |
| Resultado esperado | Estado persistido, resposta, ausência de efeito, evento/histórico, acesso, UI/feedback e limites aplicáveis. |
| Critério e evidência | Assertion objetivo/limiar aprovado, consulta independente ao estado, logs, captura ou métrica necessária. |
| Dependências e responsável | Pnn, outras CTs, unidade, executor e validador aplicáveis. |
| Execução | Manual/automática/híbrida; não atribuir aprovado antes do run real. |

**TH-030.** Caso parametrizado gera subcasos identificáveis por valor/ator/escopo/estado; registrar resultado individual, mesmo que uma função automatize vários. O teste negativo verifica **ausência de mutação e vazamento**, não apenas código HTTP ou botão escondido. O positivo verifica estado oficial e histórico, não apenas mensagem de sucesso.

**TH-031.** Testes de comandos incluem: envio único, duplicidade/replay, contexto desatualizado, concorrência, falha antes do commit, falha depois do commit com resposta perdida, reconciliação FLO-057, idempotência e revisão quando exigidas; somente um resultado oficial, sem reenvio automático de mutação incerta.

**TH-032.** Testes de lista incluem filtro/ordem/escopo, paginação servidor, todas/todos sem truncamento, totais corretos, dados vazios versus não autorizados e exportação consistente. Testes de relatórios recalculam fonte de referência independentemente, verificam recorte e histórico, não apenas snapshot de UI.

**TH-033.** Testes de componente e visual usam comparação de geometria/estados baseada em DS/AI/MOT/DC, com screenshots de referência revisados e diferenças justificadas. Snapshot isolado não prova acessibilidade/permite operação. Preferências padrão, reduzido e desativado; animação nunca confirma mutação. Não autorizar atualização de golden image para ocultar violação.

**TH-034.** Metas P95 RNF-018–023 são **preliminares**, verificáveis apenas nas condições de referência aprovadas e registradas. Medir início/fim descritos nas RNF, amostra e distribuição, taxa de erro separada, ambiente, simultaneidade, volume e percentil; não converter P95 em SLA rígido por evento. Na falta de carga institucional homologada, registrar medição exploratória e pendência de aceitação final.

**TH-035.** Desempenho: teste normal, pico, sustentado, sobrecarga e recuperação; coletar p50/p95, erros, throughput, CPU/memória, conexões, DB, filas, SSE, custos e baseline, conforme fonte/infraestrutura real; não inventar número de usuários, páginas, tamanho, período ou limite aceitável onde ausente. P95 não pode excluir falhas silenciosamente.

**TH-036.** Resiliência: indisponibilidade DB/Auth/API/SSE, timeout, refresh/reconexão, revogação, reprocessamento, worker sem browser, lease/fencing, backup restaurado, versão e migração revertíveis; checar invariantes e qualidade da reconciliação. RPO/RTO sem valor aprovado permanecem pendentes.

**TH-037.** Evidência mínima pode incluir assertion automatizada + log Git/CI, consulta SQL antes/depois e transação, trace HTTP/SSE sem dados protegidos, vídeo/print acessível e relatório manual assinado por função, conforme a natureza. Descrever o *observado*, não copiar o resultado esperado como evidência.

**TH-038.** Falha de teste pode representar defeito de código, falha de teste, dados inadequados, divergência documental ou impedimento ambiental. Investigar a causa antes de alterar código e reexecutar teste e regressões; não transformar reprovação em não aplicável para encerrar incidente.

**TH-039.** Para operação cujo contrato possua pendência I: caso pode ser especificado até o limite inequívoco, marcado `BLOQUEADO_POR_Pnn` no inventário de planejamento (não novo resultado de execução); não desenvolver persistência afetada nem produzir falso aprovado.

## 5. Catálogo prioritário de casos parametrizados (TH-040)

As famílias abaixo usam a ficha do §4 e exigem variantes identificadas separadamente. A referência a Pnn é impedimento condicional da parcela afetada, não bloqueio universal da família.

| ID | Prioridade / categoria | Procedimento e resultado objetivo | Fonte | Unidade | Pendência |
|---|---|---|---|---|---|
| `CT-13-CORE-001` | T0; Unitário/SQL | **Identidade, precisão e invariantes:** Gerar IDs numéricos não contíguos; serializar bigint/decimal sem perda, preservar FKs e histórico; rejeitar colisão. | DOC-06 §§2/4; RN-009/013/014; CT-AT-01/06 | 02/09 | P01/P08 |
| `CT-13-CORE-002` | T0; SQL/concorrência | **Etiqueta com concorrência e limite:** Duas emissões simultâneas têm sequenciais distintos; 95000 alerta, 99999 último válido, próxima rejeitada; cancelada não reutilizada; rollback não emite etiqueta solta. | RN-023–028; RF-006/007; CT-AT-02 | 09 | P03a |
| `CT-13-CORE-003` | T0; Integração | **Resultado incerto/idempotência:** Perder resposta antes/depois de commit; consulta por chave e revisão encontra fato exato; sem repetição incompatível, histórico duplicado ou sucesso falso. | FLO-055–057; CT-AT-04/06; MOT-100 | 02/09/10 | P04 |
| `CT-13-CORE-004` | T0; SQL/concorrência | **Unidade de integridade:** Falha parcial em encaminhamento/produção/devolução indivisível reverte conjunto; lotes independentes registram resultado por item, sem commit fictício. | DOC-05 §10; CT-AT-04 | 02/10/12A/12B | P07 |
| `CT-13-SEC-001` | T0; Segurança | **PER positiva/negativa por célula:** Para cada PER concreta, testar P/I/N/NA, herdar/permitir/negar, escopo, etapa, sessão e condições; negar sobreposto prevalece; consultar UI, API, RPC e RLS. | DOC-04 §§3–7; RNF-004–007; CT-AT-07 | 03/todas consumidoras | P01/P04 |
| `CT-13-SEC-002` | T0; Segurança | **Contas e sessões:** Validade absoluta 12h, inatividade 60min, aviso 5min, revogação, múltiplas sessões; SSE/polling não renova presença humana; usuário sem credencial não acessa. | RNF-001/002/008; CT-AT-08 | 03/07 | P04 |
| `CT-13-SEC-003` | T0; Segurança | **Dados não autorizados:** Nenhum dado proibido em HTML/RSC, resposta, cache, erro, evento, exportação, clone SVG, stream e logs; trocar identidade e revogar destrói cache/stream. | RNF-007/010/013–017; CT-AT-07/16; CT-DC-13 | 03/05/07/13 | P04/P09 |
| `CT-13-SEC-004` | T0; Segurança | **Exploração e abuso:** XSS/CSRF, injeção, alteração de ID/escopo, concessão indevida, segredo, bibliotecas vulneráveis; referências ASVS 5.0.0 L2 e Top 10; registrar controles não aplicáveis. | RNF-009/011/118; AT-075 | 03/14 | P04/P08 |
| `CT-13-CFG-001` | T1; Funcional/SQL | **Institucional e versões:** Vínculo cliente/setor/projeto/composição, códigos reservados, versões imutáveis; rejeitar fluxo inválido, não migrar automaticamente. | RF-001/010–012; FLO-001/003/004; CT-AT-01 | 06 | P01/P03a |
| `CT-13-CFG-002` | T1; Funcional | **Metadados/fórmulas:** Validar campo/versionamento, zero e false, fórmula declarativa, edição gerada negada, preservação dos identificadores e migração explícita. | RF-008/087; FLO-002; CT-DC-21 | 06/09 | P03a |
| `CT-13-CFG-003` | T1; Funcional | **Turnos/calendário:** Testar somente regras aprovadas de disponibilidade, cadastro e turno; sem inferir conectividade ou encerrar atribuição; bloqueio de calendário indefinido. | RF-063/064; FLO-043–045; MOT-088 | 06/10 | P03c |
| `CT-13-LOG-001` | T0; Integração | **Remessas/recebimentos:** Entradas parciais, conferência, divergências, quantidade desconhecida ≠ 0, múltiplos recebimentos segundo modelo aprovado; sem inventar remessa. | RF-038–043; FLO-006–009; CT-DC-10 | 08 | P02 |
| `CT-13-DOC-001` | T0; SQL/funcional | **Cadastro/correção/transf.:** Documento sempre ligado à caixa e contexto; correção de etiqueta cancela/substitui com histórico; transferência compatível preserva etiqueta; novo recebimento gera novo ID. | RF-002/004/005/009/013/024–026; FLO-010–012/029–030; CT-DC-09 | 09 | P02/P03a |
| `CT-13-OP-001` | T0; E2E/concorrência | **Estação e atribuição:** Duas sessões disputam caixa: uma autorização efetiva; máximo uma caixa regular; urgentes independentes; mudança de filtro/turno não libera atribuição. | RF-014/015/060–065; FLO-013–019; CT-AT-03; CT-DC-05 | 10 | P03c/P07 |
| `CT-13-OP-002` | T0; Funcional/E2E | **Atividades e encaminhamento:** Concluir direto não fabrica início; interrompido retoma antes de concluir; último documento não encaminha caixa automaticamente; lote e etapas respeitam versão. | RF-016–023/036–037; CT-DC-06/07 | 10 | P07 |
| `CT-13-OP-003` | T1; UI/funcional | **Estantes e ambiente:** F001/F040/F041/F1000, posições vazias, 5x8, paginação 1/2/4/8/Todas, pendências compactadas só na própria área, 7 áreas e estação 5. | AI-050–053; CT-DC-01 | 05/10 | P07 |
| `CT-13-EXC-001` | T0; E2E | **CQ e retrabalho:** Reprovação só etapa anterior aprovada; tentativas sem apagar história; reprovação até aceitação; corrigir sem encadeamento não aprovado. | RF-033–035; FLO-020–021; CT-DC-08 | 11 | P03b/P07 |
| `CT-13-EXC-002` | T0; E2E | **Urgência/custódia:** Atribuir urgente não prova retirada física; retorno preserva etapas; impedimentos independentes; saída definitiva não equivale conclusão. | RF-027–032/044; FLO-024–028/036; CT-DC-08/09 | 11/12B | P07 |
| `CT-13-PROD-001` | T0; SQL/E2E | **Produção diária:** Seleção elegível CQ, reserva, 1 registro diário/setor, múltiplos projetos, snapshots, páginas válidas, fechar/retificar/estornar conforme PER; sem dupla contagem. | RF-051–059; FLO-031–035; CT-AT-05; CT-DC-12 | 12A | P03d/P07 |
| `CT-13-RET-001` | T0; SQL/E2E | **Devolução/saída:** Preparar não move; confirmar conjunto atômico; saldo por unidade, regular exige CQ e produção, exceção distinta, histórico de custódia persistido. | RF-045–050; FLO-037–042; CT-DC-11 | 12B | P02/P03d |
| `CT-13-COM-001` | T0; Integração/concorrência | **Outbox e SSE:** Commit fora de ordem, cursor sem lacuna, reentrega/dedup, filtro de destinatário/escopo, atualização não sobrescreve dirty; revogação corta stream. | RF-072–074/077; CT-AT-09; CT-DC-15 | 07 | P04/P05/P07 |
| `CT-13-COM-002` | T0; Resiliência | **Job durável:** Worker com lease vencido não confirma, fencing evita conclusão tardia; retry seguro sem aba aberta, arquivo incompleto invisível, download com nova autorização. | AT-080–089; CT-AT-10 | 07/13 | P05 |
| `CT-13-ANA-001` | T1; Funcional/E2E | **Dashboard e relatórios:** Catálogo oficial somente; quatro níveis, cálculos por fonte, recorte/escopo, zero ≠ ausente, CSV/XLSX/PDF com integridade e exportação paginada. | RF-076/078–086/102; CT-AT-15 | 13 | P03d/P05 |
| `CT-13-UI-001` | T1; Acessibilidade/UI | **Interação sem movimento:** Teclado, foco, Escape, anúncios, contrastes/temas, zoom/texto 200%, navegação equivalente, redução/desativação, nenhuma confirmação por animação. | DOC-08/09/10; CT-AT-11 | 04/05 | P07 |
| `CT-13-UI-002` | T1; UI/visual | **Inspeção e desenhos:** Modal caixa e drawer direito, geometria VG/âncoras, filtros/sort, seleção sem mutação, foco restaurado e edição suja protegida. | AI-053/054; CT-DC-02–04/16–18 | 05 | P07 |
| `CT-13-PERF-001` | T1; Desempenho | **Metas preliminares P95:** Medir RNF-018 a 023 com populações e ambientes representativos e falhas separadas; Todos/Todas não trunca nem renderiza indiscriminadamente. | RNF-018–028; CT-AT-13; CT-DC-19 | 13/14 | P05/P08 |
| `CT-13-REC-001` | T0; Resiliência/SQL | **Migração e recuperação:** Instalação limpa + upgrade, backup/restauração verificável, rollback compatível, dados e auth reconciliados; RPO/RTO pendentes conforme fonte. | CT-AT-14; DOC-12 §9 | 02/14/15 | P05/P06/P09 |
| `CT-13-DEP-001` | T0; Pré/pós implantação | **Gates operacionais:** Candidato fixo, migração homologada, backup, smoke, segurança, observabilidade, critérios de abortar e reversão; não executar produção sem autorização expressa. | PI-070–078; DOC-11 §14 | 15 | P05/P06/P09 |

## 6. Critérios herdados obrigatórios CT-AT, CT-MOT e CT-DC (TH-041–043)

**TH-041.** CT-AT-01–16 (DOC-11 §16), CT-MOT-01–15 (DOC-09, critérios de aceitação) e CT-DC-01–22 (DOC-10 §9) permanecem **casos normativos separados**, devem constar no repositório de testes/registro de execução com seus próprios IDs e não podem ser considerados aprovados apenas pela presença de CT-13 correlata. O caso herda texto integral da fonte, condições específicas, variantes e evidências. A tabela abaixo é índice de execução, não paráfrase substitutiva.

| Série | Distribuição principal | Gate |
|---|---|---|
| CT-AT-01–06 | UI-12-02, 06, 09, 10, 12A, 12B e operações correspondentes | Políticas, SQL real, atomicidade, concorrência, contratos e erro incerto. |
| CT-AT-07–08 | UI-12-03 e consumidores, UI-12-14 | Segurança/autorização/sessões. |
| CT-AT-09–10 | UI-12-07, 13 e 14 | Eventos duráveis, SSE, recuperação e jobs. |
| CT-AT-11 | UI-12-04/05 e consumidores | DS/MOT/DC, acessibilidade e estados. |
| CT-AT-12 | UI-12-10–15 | E2E das operações aprovadas. |
| CT-AT-13–14 | UI-12-02/07/13/14/15 | Capacidade, migração, recuperação e rollback. |
| CT-AT-15 | UI-12-12A/13 | Relatórios/quantitativos oficiais/exportações. |
| CT-AT-16 | UI-12-01/03/04/05/14 | Fronteiras, segredos, isolamento e Playground. |
| CT-MOT-01–15 | UI-12-04/05, reexecutar nas integrações UI-12-07/10–14 | Gatilhos, reduzido/desativado, estado incerto, concorrência, foco e limpeza. |
| CT-DC-01–22 | UI-12-05, consumidores UI-12-08–14 | Objetos, geometria, autorização, fluxo, acessibilidade e integração. |

**TH-042.** Os critérios DS-D/DS-C, WCAG objetivo e RNF correlatas entram no conjunto de regressão dos consumidores reais; a aprovação do Playground fictício não valida a operação integrada. CT-MOT e CT-DC não alteram estado de negócio nem autorizam animação para fato físico não registrado.

**TH-043.** Cada ID legado deverá ganhar vínculo com teste executável, implementação, versão e evidência antes de declarar a UI-12 associada tecnicamente validada. A falta de acesso à fonte histórica original, geometria legada ou ambiente real preserva P07/P08 e proíbe qualificar como fidelidade histórica certificada.

## 7. Rastreabilidade mandatória por família normativa (TH-050–057)

**TH-050.** Criar, antes de integrar cada caso, uma linha MR-13 para *cada* requisito/ação/contrato incidente e associar: fonte, critério, caso (ou parâmetro), unidade, implementação, dados, evidência, resultado e bloqueio. Nos vínculos documentais indiretos, marcar `consulta` e confirmar pertinência com a ficha original. Não deduzir autorização de referência editorial. Rastrear também testes que procuram **ausência** de capacidade proibida.

**TH-051.** O inventário a seguir é índice de identificação extraído dos catálogos de origem para controlar lacunas, **não** uma afirmação de que cada item possui teste individual já completo. As associações automáticas por faixa são somente designação preliminar e serão confirmadas pelas fontes e pelo grafo do DOC-12. A revisão de vínculos individualizados deverá produzir os registros MR-13 durante implementação, sem substituir material pendente.

| Fonte | Escopo de identificação esperado | Controle obrigatório |
|---|---|---|
| DOC-01 | RN-001–400 | Cada RN incidente ter cenário assertivo ou justificativa individual de não incidência; atos posteriores aplicáveis. |
| DOC-02 | RF-001–102 | Cada RF ter dono UI-12, cenário positivo/negativo e resultado quando executado; aceitar complementações posteriores. |
| DOC-03 | RNF-001–126 | Incidência transversal e condição de medição, sem novos objetivos. |
| DOC-04 | PER-001–293 | Matriz de ação concreta com perfil, célula, concessão, escopo, etapa, negação e API/RLS. |
| DOC-05 | FLO-001–059 e subIDs `.P/.A/.E/.V` existentes | Fluxo, alternativos, exceções e unidades indivisíveis; subcasos de acordo com fonte. |
| DOC-06–12 | ENT/AI/DS/MOT/DC/VG/AT/PI e 16 UI-12 | Contratos correspondentes, CT originários e pendências preservadas. |

**TH-052.** *Mapa de partida por domínio*, para selecionar suítes (não é atribuição exclusiva):

| Domínio | Suíte principal | Fonte focal |
|---|---|---|
| Identidade, permissões, cadastro de trabalhadores | `security`, `contracts`, `integration` | DOC-04 PER, RNF-001–017, AT-070–079 |
| Institucional, fluxo e metadados | `unit`, `sql`, `integration` | RN/RF correspondentes; FLO-001–005; DOC-06 §§3–4 |
| Remessa, recebimento, caixa, documento | `sql`, `e2e`, `concurrency` | FLO-006–012,029–030; RF-001–013/038–043 |
| Execução, CQ, urgências | `unit`, `integration`, `e2e`, `concurrency` | FLO-013–030,036,044,048; RF-014–037 |
| Produção, devolução e custódia | `sql`, `e2e`, `recovery` | FLO-031–042; RF-044–059 |
| Ambiente, UI, comunic., análises | `components`, `e2e`, `performance`, `security` | AI/DS/MOT/DC, FLO-050–054, RNF e RF associados |

**TH-053.** Estado de cobertura por ID: `NAO_MAPEADO`, `MAPEADO`, `ESPECIFICADO`, `AUTOMATIZADO`/`MANUAL_PREPARADO`, `EXECUTADO_APROVADO`, `EXECUTADO_REPROVADO`, `BLOQUEADO`, `NAO_APLICAVEL_JUSTIFICADO`. Estes são estados do inventário técnico, **não** os resultados TH-008 nem estados de negócio. Registrar separadamente cobertura de código e sua ferramenta/metodologia. Se um teste cobre múltiplos IDs, documentar os asserts individuais; um ID pode demandar múltiplos casos.

**TH-054.** Matriz de impacto exige recalcular dependentes por alteração em schema, RPC, política de autorização, ação, domínio, rotas, tokens, motion, relatório, dependência npm ou ambiente. A falta de cobertura mapeada e de aprovação de testes T0 incidentes bloqueia validação da unidade mesmo com build verde.

**TH-055.** Evidências históricas de emissão comprovam decisão **documental** e necessidade de harmonização; não constituem evidência EX-13. Preservar registros 07–12, especialmente PI-A01–05, AT-P01–09/P01–09, CT-AT/MOT/DC, DS-P e LD.

**TH-056.** Testes de ausência de comportamento excluído pelo DOC-00: nenhuma operação offline, armazenamento de PDF digitalizado/comprovante, controle de ponto ou vigilância, GPS/sensores, gamificação/rankings, previsão de conclusão, meta individual, notificação externa/sonora, MFA inicial ou privilégio temporário. Não transformar ausência em novos recursos.

**TH-057.** A validação semântica integral das centenas de relações históricas requer confronto individual de contexto e atos complementares na execução; esta edição mantém expressas as limitações L05-01–06 e DOC-14 §12.2, sem afirmar reconciliação histórica total.

## 8. Matriz de entrada, saída e regressão das 16 UI-12 (TH-060–069)

**TH-060.** São 16 unidades com UI-12-12A/12B. IDs, sequência e dependências são os do DOC-12. Entrada comum: fonte válida, dependências satisfeitas da parcela, ambiente/fixture reproduzíveis, autorização e ausência de bloqueio pertinente. Saída comum: código versionado, MR-13, execução aprovada, evidências e nenhuma falha impeditiva.

| UI-12 | Dep. de integração | Testes essenciais | Saída verificável | Pendências |
|---|---|---|---|---|
| 01 | — | Estático, instalação limpa, contratos, segredos, fronteiras, smoke. **CT-AT-16; CT-13-SEC-004** | npm ci/lint/tipos/build/testes mínimos e matriz registrada. | P01/P08 |
| 02 | 01 | SQL real, ids/serialização, RPC, restrições, rollback, outbox e incerteza. **CT-AT-01/02/04/06/14; CT-13-CORE-001/003/004** | migrations reproduzíveis, invariantes preservadas, sem ENT-015 controversa. | P01/P02/P04 |
| 03 | 02 | Auth, conta/trabalhador, revogação, escopos e RLS/API/RPC. **CT-AT-07/08/16; CT-13-SEC-001–004** | negações e concessões válidas, sessão e histórico reais. | P01/P04 |
| 04 | 01 | UI DS, tokens, motion e preferencias com fixture. **CT-AT-11; CT-MOT-01–15; CT-13-UI-001** | temas, foco, teclado, zoom, modo reduzido/desativado. | P07/P08 |
| 05 | 03,04 | AI, DC/VG e rotas autorizadas, modos visual e tabular. **CT-DC-01–22; CT-MOT; CT-13-UI-002** | componentes e shell testados, integração de consumidores aberta. | P01/P07 |
| 06 | 03,05 | Versões, configuração, catálogos, fórmulas e turnos. **CT-AT-01/07; CT-13-CFG-001–003** | persistência autorizada e bloqueios de configurações indefinidas. | P01/P03/P07 |
| 07 | 02,03 | SSE, outbox, dedup, lease/fencing, notificações, revogação. **CT-AT-09/10; CT-13-COM-001/002** | evento após commit, replay e segurança sem browser. | P04/P05/P07/P09 |
| 08 | 06,07 | Remessas/recebimentos, divergências, saldo e operações. **CT-13-LOG-001; CT-DC-10; CT-AT-04** | cardinalidade aprovada e testes com banco real antes de validar. | P02/P03/P07 |
| 09 | 08 | Contadores, etiquetas, caixa/documento, metadados e correções. **CT-AT-02; CT-DC-09/21; CT-13-DOC-001** | sem duplicatas, histórico consistente, limites e concorrência. | P02/P03/P07 |
| 10 | 09,07 | Atividade, atribuição, estação, estantes, assistência, encaminhamento. **CT-AT-03/04/12; CT-DC-01/05–07; CT-13-OP-001–003** | sem avanço automático ou atribuição simultânea; UI acessível. | P01/P03/P07 |
| 11 | 10 | CQ, urgências, impedimentos, retirada/retorno, regularização. **CT-DC-08/09; CT-13-EXC-001/002; CT-AT-12** | histórico e condições independentes, só etapa anterior autorizada. | P03/P07 |
| 12A | 11 | Produção diária, elegibilidade, reserva, histórico/ajustes. **CT-AT-05; CT-DC-12; CT-13-PROD-001** | sem dupla contagem, snapshots e PER efetivas. | P03/P07 |
| 12B | 12A | Devolução, custódia, saldo, saída excepcional e atomicidade. **CT-AT-04/05; CT-DC-11; CT-13-RET-001** | produção e etapas elegíveis, saldo/saída histórica. | P02/P03/P07 |
| 13 | 12B,07 | Indicadores, relatórios oficiais, consulta, exportações, tarefas. **CT-AT-10/15; CT-13-ANA-001** | recortes/escopos reconciliados, formatos fiéis. | P03/P04/P05/P09 |
| 14 | 13 | Regressão integral, segurança, acessibilidade, compatibilidade, carga e recovery. **CT-AT-01–16; CT-MOT-01–15; CT-DC-01–22** | nenhuma lacuna T0, relatório de limites e evidência prática real. | P01–P09 |
| 15 | 14 | Candidato, homologação, runbook, backup, smoke e rollback autorizado. **CT-13-DEP-001; CT-AT-14; PI-070–078** | aceitação expressa e autorização produtiva distintas. | P01–P09 |

**TH-061.** Testes de regressão antes da passagem de unidade: reexecutar invariantes SQL, autenticação, PER/RLS, contrato alterado, consumidores da interface, dados e históricos afetados; antes de release reexecutar CT-AT completo e CT-MOT/CT-DC aplicáveis com perfis/contextos reais de homologação.

**TH-062.** Falha transversal de segurança, integridade ou concorrência bloqueia também dependentes. Bloqueio de produção real não impede testes sintéticos seguros de partes aprovadas. Marcar apenas parcela validada, nunca a unidade inteira quando faltarem obrigações centrais.

**TH-063.** Cada unidade deve registrar suas dependências de validação em arquivo versionado: `UI-12 → critério → CT → execução → EV`; linhas bloqueadas citam Pnn e especificam condição de retomada. Não redefinir grafo do DOC-12.

**TH-064.** Homologação parcial só alcança escopo integralmente testado e autorizado pela instância competente, com funcionalidades restantes isoladas e indisponíveis; não reduz requisitos de autorização, dados e integridade do escopo parcial.

## 9. Segurança e matriz de decisão PER/RLS (TH-070–077)

**TH-070.** Para toda operação concretamente disponível criar linhas positivas e negativas na MR-13, por célula P/I/N/NA pertinente da matriz DOC-04, perfil COL/SUP/SER/CG/ADM, escopo de setor/etapa, permissão individual, desativação, tempo da sessão e condição de negócio. Não forçar combinações não previstas nem criar herança entre perfis.

| Variação | Requisição e resultado esperado |
|---|---|
| Perfil padrão autorizado P com condições satisfeitas | UI e serviço dão acesso estritamente ao conteúdo/ação permitidos. |
| I sem concessão individual ou N/NA | Backend e RLS negam; nenhum dado/evento não autorizado. |
| Permitir individual válida | Permitir apenas ação, escopo e condições; concessão não supera proibição N. |
| Negar individual sobreposta | Negar, mesmo havendo Permitir ou padrão. |
| Perfil administrativo exclusivo | Não operar materiais por herança; ações admin somente por privilégio pertinente. |
| Domínios mistos PER-056/063 | Exigir privilégios cumulativos quando atingem materiais; ambos auditáveis. |
| Supervisor registra execução por trabalhador sem conta | Distinguir registrador/executor, sem criar sessão do executor ou mascarar autoria. |
| Setor/etapa alheios, revogação, sessão vencida | Negar API/RPC/RLS e SSE; limpar estado privado e cache. |
| Param tampering, endpoint direto e vazamento em erro | Nenhum bypass de permissão, nenhuma confirmação ou detalhe protegido. |

**TH-071.** Testar RLS tanto em leitura quanto alteração e acesso por cliente/bypass privilegiado servidor com escopo explícito; teste de UI escondida não é prova de segurança. Verificar guardas transacionais após alteração concorrente de permissão.

**TH-072.** Sessão: 12h absolutas, 60min inatividade, aviso 5min, revogação individual/global, redefinição e múltiplas sessões conforme RNF-008 e DOC-03 complementações. SSE/refresh/polling não contam como atividade humana. Observar condições específicas aprovadas, sem inventar política diferente.

**TH-073.** Testar credenciais não expostas, recuperação verificada, senhas comuns/comprometidas e preenchimento/colagem conforme RNF-002, sem copiar senha real para relatórios. Comprovar limites suportados no provedor antes da validação final (P04).

**TH-074.** Segurança de aplicativo: inspeção estática e testes ativos representativos de XSS, CSRF, injeção, objetos diretos, headers, cache, exportações, dados pessoais, secrets, deps e logs. ASVS 5.0.0 nível 2 é referência aprovada; escopo aplicável/versão não se traduz em certificado ou conformidade total sem evidência.

**TH-075.** Defeito crítico/alto de segurança bloqueia liberação afetada conforme AT-075/DOC-03 e DOC-12 §7. Defeito médio/baixo segue tratamento de risco documentado sem sobrepor obrigação normativa, integridade ou autorização. Nenhuma mitigação de risco é aceita se consistir em desabilitar teste ou enfraquecer PER.

**TH-076.** Privacidade: testar minimização, exportações e históricos por destinatário, retenção só quando definida, não vigilância, ausência de operação offline, cache isolado. Sem autorização institucional de dados reais, homologação com dados reais fica impedida.

**TH-077.** O catálogo PER-001–293 exige seleção por ação existente, não um único teste que declare a matriz inteira aprovada; parametrização exige resultado individual e registro por célula relevante.

## 10. Desempenho, interface, compatibilidade e recuperação (TH-080–089)

| Grupo | Critério objetivo e condição |
|---|---|
| Consultas RNF-018 | P95 preliminar ≤1 s, envio → resultado utilizável, nas condições homologadas. |
| Confirmações RNF-019 | P95 preliminar ≤2 s, envio confirmado → resultado oficial apresentado, sem tempo humano. |
| Atualização RNF-020 | P95 preliminar ≤2 s, confirmação na origem → destinatário conectado. |
| Carregamento RNF-021 | P95 preliminar ≤3 s, navegação → conteúdo principal utilizável. |
| Notificações RNF-022 | P95 preliminar ≤3 s, evento confirmado → disponibilidade autorizada. |
| Indicadores RNF-023 | P95 preliminar ≤5 s, fato confirmado → indicador atualizado. |

**TH-080.** As metas são preliminares e não SLA institucional. Declarar observado, erro, intervalos, número de amostras, equipamento, rede, volume, simultaneidade e ambiente; sem condições de referência homologadas, resultado é exploratório e homologação de capacidade permanece pendente. Consultas Todos/Todas devem operar sem truncamento e sem renderização indiscriminada (RNF-025).

**TH-081.** UI: DOC-07 rotas e sete/cinco áreas; DOC-08 cores/tokens, tipografia Inter, campos, tabelas, modal central, drawer direito, temas, densidades, estados; DOC-09 0/150/250/350/500ms, fallback sem movimento, correlação e foco; DOC-10 VG/âncoras, representação 2D e dados sem inferência. Regressão combina inspeção visual revisada com assertions de semântica e operação.

**TH-082.** Acessibilidade: objetivo WCAG 2.2 AA; navegação teclado, leitor de tela, foco e retorno, alvos, contraste, sem depender de cor/arraste, aumento de texto 200%, refluxo, preferências de redução de movimento, gráficos com tabela equivalente. Não declarar certificação sem ensaio integral e competente. Validações automatizadas não substituem navegação assistiva/manual.

**TH-083.** Compatibilidade: matriz de sistemas/navegadores/dispositivos somente conforme fontes; confirmar versões reais em preparação. Testar resizes, mudanças de rota, mudança de preferência durante efeito, elemento removido e cancelamento de animações sem cancelar comando. Atualização externa não deve roubar foco, provocar replay de histórico ou sobrescrever edição.

**TH-084.** Recuperação: ensaiar queda de rede, Supabase/Auth, banco, processador, SSE, atualização concorrente e erro incerto; verificar replay/reconciliação autorizados, isolamento, histórico, sem duplicidade e consistência. Sem modo operacional offline. Testar reinício limpo de serviço e worker sem usuário conectado.

**TH-085.** Migrações: banco limpo, upgrade a partir da versão anterior de teste, falha intermediária, preservação/reconciliação, downgrade apenas se tecnicamente seguro e previsto; preferir procedimento de restauração/roll forward compatível com DOC-12. Backup deve ser restaurado em ambiente isolado para contar como testado; RPO/RTO aguardam definição institucional.

**TH-086.** Carga e degradação: normal, pico, sustentada, sobrecarga e recuperação; throughput, fila/outbox, conexões, SSE, paginação/exportação, consumo recursos. Não converter fixture de demonstração em capacidade oficial nem declarar custo aprovado.

**TH-087.** Regressão visual: referência aprovada por cenário/viewport/tema, comparação com tolerância técnica fundamentada sem dispensar contraste, foco, clareza de etiqueta e estados; revisar mudanças intencionais contra fonte DS, nunca atualizar imagem base só para mascarar defeito.

**TH-088.** Privacidade/segurança sob carga: exposição de dados de terceiros, perda de RLS, degradação de autenticação, logs com segredos, corrupção de histórico e duplo commit são falhas impeditivas, independentemente de P95.

**TH-089.** Testes de instalação, energia/infraestrutura remota e RPO/RTO que dependam de plano/recursos/autorizações ficam bloqueados conforme P05/P09; não impedir testes locais de pureza de dados e resiliência independentes.

## 11. Gestão de defeitos, evidências e estados (TH-090–099)

**TH-090.** Registro DF-13: ID, categoria (implementação, especificação, inconsistência, limitação, decisão, externo, alteração de escopo), severidade, prioridade de correção, contrato, unidade, commit, ambiente, precondições/dados, passos, observado versus esperado, evidências, impacto, causa, responsável funcional/técnico, correção, testes de reteste/regressão e estado.

**TH-091.** Severidade: **S0 crítico** exposição/violação grave de autorização ou perda/corrupção de dados, efeito irreversível indevido, ruptura de recuperação essencial; **S1 alto** funcionalidade essencial inacessível ou transação/histórico/controle significativo incorreto; **S2 médio** função não essencial parcial com contorno autorizado seguro; **S3 baixo** apresentação/localização sem comprometer operação, segurança, informação ou acessibilidade. Classificação depende do impacto comprovado e não substitui política específica de vulnerabilidades RNF-118/AT-075. A prioridade considera dependências e risco, sem alterar severidade.

**TH-092.** Ciclo: `ABERTO → EM_ANALISE → EM_CORRECAO → PRONTO_PARA_RETESTE → VERIFICADO → ENCERRADO`; `BLOQUEADO` com impedimento e `REABERTO` quando erro reaparece ou evidência se invalida. Estados são de gestão técnica, não da operação SROD. Encerrar somente com resultado verificável e regressão pertinente; quando não aplicável, justificar documentalmente.

**TH-093.** IA pode corrigir erro de código/fixture/automação e documentação editorial sem mudar contrato, requisitos, PER, fluxo ou arquitetura substantiva. Se a falha decorre de conflito material, requisito incompleto, política, custo, dados reais ou mudança de escopo, registrar Pnn/decisão e encaminhar autoridade; executar apenas parcelas não atingidas. Não ajustar expectativa para esconder falha.

**TH-094.** `EX-13`: caso/parametrização, versão do teste e commit da aplicação, migrações, ambiente/configuração, instante com timezone, perfil/escopo, dados de teste, comando/ação, esperado e observado, resultado TH-008, executor, eventual validador, IDs EV/DF/Pnn e hash de evidência. Não atribuir aprovação à execução automatizada em si; a revisão técnica exige critérios satisfeitos.

**TH-095.** `EV-13`: arquivo com nome estável, origem (CI/SQL/browser/manual), data, hash SHA-256 e relação com EX-13; logs sanitizados, outputs de query, traces, relatórios e prints. Não armazenar evidências com segredo, conteúdo real ou identidade protegida indevida. Produção automática de um arquivo vazio ou inventado não é comprovação.

**TH-096.** Resultados de uma suíte agregam apenas CTs aplicáveis e tentativas ativas: falha ou bloqueio impeditivo mantém suíte não aprovada; não executado permanece explícito; NAO_APLICAVEL requer justificativa. Histórico de tentativas é imutável: reteste cria execução nova, não apaga reprovada.

**TH-097.** Ficha de validação técnica por unidade: escopo entregue, fontes/versões, testes mapeados/aprovados/falhos/não executados/bloqueados, riscos, regressão e evidências; conclusão aprovada apenas quando gates DOC-12 §7 e §8 deste documento satisfeitos. Aprovação de release/produção é registro separado.

**TH-098.** Registros Markdown versionados conforme PI-040–049; estrutura lógica sugerida sem impor um serviço novo: `docs/testes/catalogo.md`, `docs/testes/matriz.md`, `docs/testes/execucoes/`, `docs/testes/defeitos/`, `docs/testes/homologacao/`; artefatos grandes sanitizados em armazenamento de CI autorizado e referenciados por hash, não em repositório se houver dados protegidos. Nomes físicos podem ser adaptados tecnicamente sob AT-020.

**TH-099.** Modelos executáveis mínimos (exemplos de estrutura, não execução):

```yaml
case_id: CT-13-CORE-002
source_ids: [RN-023, RN-024, RN-027, RN-028, RF-006, RF-007, CT-AT-02]
unit: UI-12-09
priority: T0
profile_scope: 'ator e escopo autorizados conforme DOC-04'
preconditions: 'banco isolado, contador e fixtures versionados'
actions: 'emissões concorrentes, 95000, 99999, tentativa adicional, rollback'
expected: 'unicidade; alerta; bloqueio; nenhum identificador órfão'
evidence: 'transações, asserts SQL, resultados e histórico'
dependency: P03a
execution_status: NAO_EXECUTADO
```

```yaml
execution_id: 'EX-13-<identificador ao executar>'
case_id: CT-13-CORE-002
commit: null
environment: null
migrations: null
executed_at: null
expected: 'conforme caso aprovado'
observed: null
result: NAO_EXECUTADO
evidence_ids: []
defect_ids: []
executor: null
```

## 12. Conclusão, homologação e liberação (TH-100–109)

| Marco | Requisitos cumulativos | Autoridade/resultado |
|---|---|---|
| Atividade de desenvolvimento | Escopo implementado, diff revisado, verificações relevantes aprovadas e commit/evidências. | Técnica; não indica módulo homologado. |
| Componente | Contratos DS/MOT/DC + acessibilidade, estados, variantes, testes de componente e integração consumidor quando aplicável. | Técnica; Playground não comprova integração real. |
| Funcionalidade | RN/RF/PER/FLO e RNF aplicáveis, sucesso/erro/negação, persistência/histórico, teste de concorrência pertinente. | Técnica, com critério funcional verificável. |
| Módulo | Funcionalidades e interfaces/casos cruzados, testes de integração, segurança e regressão pertinentes, sem bloqueio impeditivo. | Técnica. |
| UI-12 | Dependências e critérios da linha DOC-12 §3, todos testes obrigatórios pertinentes e registro MR/EX/EV. | Técnica; subentrega não conclui unidade. |
| Validação integrada | CT-AT/MOT/DC e regressão de ponta a ponta, segurança, recuperação/carga aplicável, rastreabilidade e release reproduzível. | Responsabilidade técnica designada; sem certificação institucional automática. |
| Homologação funcional/operacional | Versão e escopo congelados, roteiro operacional representativo aprovado, critérios/defeitos conhecidos, aceite expresso da autoridade funcional competente. | Humana/institucional; registrar ato específico. |
| Disponibilização produtiva | Homologação pertinente + autorização institucional separada, ambiente/privacidade/retencão/backup/recuperação/runbook/rollback e responsáveis aprovados. | Decisão institucional específica, nunca automática por CI/IA. |

**TH-100.** Não concluir quando faltar caso obrigatório, houver falha T0/T1 impeditiva, segurança/autorização insuficiente, evidência inválida, pendência I/H incidente, ou discrepância entre fonte e código. Severidade menor não autoriza descumprimento de contrato obrigatório.

**TH-101.** Homologação parcial requer escopo explícito, isolamento efetivo do restante, nenhuma dependência oculta ou risco transversal, testes e aceite expresso. Não chamar de homologada toda a aplicação quando somente área limitada foi exercitada; autorização de produção continua separada.

**TH-102.** A IA poderá produzir recomendação técnica com lista de evidências e riscos, mas não assinar aceite funcional/institucional, decidir política de retenção, liberar dados reais nem confirmar capacidade não ensaiada.

**TH-103.** Aceite operacional valida atividades reais de cada perfil e módulo na versão congelada: regular, interrupção/retomada, CQ/reprovação, urgência, produção, devolução, divergências, autorização, relatórios e consulta. Exceções sem regra definida permanecem fora do aceite e bloqueadas, não tratadas como concluídas por analogia.

**TH-104.** Roteiro de homologação deve identificar ator competente, data, ambiente autorizado, massa e autorização de dados, release/tag/migrações, casos e resultados, pendências aceitas/não aceitas, decisão e assinatura/aprovação expressa verificável.

**TH-105.** Produção real não está autorizada por este documento. Aprovação documental do DOC-13 não equivale a nenhuma das validações acima.

## 13. Pré-implantação, pós-implantação e decisão de reversão (TH-110–119)

**TH-110.** Pré: verificar release/tag, integridade de artefatos/lockfile, migrações e compatibilidade, segredos e variáveis sem exposição, domínios TLS, Auth/RLS, serviço/DB/worker/SSE, índices, backup restaurável e runbook PI-070–078. Registrar responsáveis, plano de comunicação e autorização institucional antes de qualquer ação real.

**TH-111.** Executar smoke *somente em ambiente autorizado*: autenticação habilitada e negação, consulta e rota protegida, versão/schema, operação sintética permitida e reversível, evento/outbox, read path e health; não criar, movimentar, produzir ou devolver material real como smoke sem autorização operacional concreta.

**TH-112.** Migração de legado só se escolhida/permitida após inventário, mapeamento, autorização e reconciliação por P06; validar totais, identidades, vínculos, permissões e históricos em ambiente isolado, sem inferir fidelidade do sistema anterior. Não executar migração real automaticamente.

**TH-113.** Pós: comparar estado e migrações, logs sanitizados, falhas/latência, fila/SSE, controle de acesso, smoke crítico, consistência de histórico/contagem e indisponibilidades. Abrir DF para desvio, bloquear expansão quando necessário.

**TH-114.** Abort/reverter se houver corrupção/duplicidade de transação, autenticação/autorização quebrada, dados protegidos expostos, migração incompatível, falha crítica, perda de recuperação ou indicadores de falha cujo diagnóstico seguro exija contenção. Seguir runbook aprovado e autoridade designada; rollback de schema/dados só após demonstrar compatibilidade para não perder fatos posteriores. Se não for reversível, adotar contenção e plano de recuperação aprovado, sem improviso.

**TH-115.** A especificação de pré/pós-verificação não concede permissão para deploy, alteração de produção, backup real ou compartilhamento de dados.

## 14. Pendências, limitações e bloqueios herdados (TH-120–129)

As pendências abaixo **permanecem abertas** conforme DOC-12 §8/registro e DOC-11; `I` implementação afetada, `H` validação/homologação, `D` implantação, `C` complementação editorial que vira I quando indispensável. Prosseguir somente em parcelas independentes. A fonte e a condição de resolução são conservadas, sem decisão nova.

| ID | Origem/tema | Testes/partes afetados | Desbloqueio e continuidade admissível |
|---|---|---|---|
| P01 | INC-01/AT-P01/DS-P06: versões DOC-04 e v2.0 reestruturadas | PER/SEC e todas ações com fonte controvertida, sobretudo 03 | Confirmar vigência por autoridade documental; testes de setup e partes inequivocamente aprovadas seguem. |
| P02 | INC-02/AT-P02: cardinalidade remessa/recebimentos | 08/09/12B; CT-13-LOG-001, integrações persistentes | Decisão material e harmonização DOC-06/FLO-006; testar UI fictícia sem persistir modelo controverso. |
| P03a | Q02A: códigos, normalização, fórmulas concretas | 06/08/09, CT-13-CFG-002/CORE-002 | Autoridade aprova parâmetros concretos; testável mecanismo genérico. |
| P03b | Q06A/P-RN-041: retorno distante | 11, CT-13-EXC-001 | Manter somente retorno à etapa anterior definido; exceção distante não implementada sem decisão. |
| P03c | Q09A: calendário/turno/conectividade | 06/10/11/13, CT-13-CFG-003 | Regras técnicas/funcionais faltantes aprovadas; testar parcelas já definidas. |
| P03d | Q12A/Q17D: retenção, fórmulas/recortes/limites | 09–13, produção/relatórios/devolução/dados | Parâmetros e política institucional; não excluir dados nem inventar indicadores. |
| P04 | Q15A/AT-P04: Auth, RLS, SQL, sessão, segurança e replay | 01–03/07/13/14, CT-13-SEC/CORE/COM | Ensaios técnicos reais; alteração normativa submetida. |
| P05 | Q15B/AT-P05: planos, custos, SSE, scheduler, PITR, RPO/RTO | 07/13–15; carga/recuperação/CI remota | Medir infraestrutura autorizada e decisão institucional; testes locais seguros prosseguem. |
| P06 | Q16A/AT-P06: legado e migração | 15, CT-AT-14, CT-13-REC-001 | Inventário e escolha expressa, reconciliação e autorização; reconstrução independente prossegue. |
| P07 | AT-P07/AI/DS/MOT/DC/LD/L05/DOC-14 | 04–14, CT-MOT/CT-DC e regressão histórica | Ensaiar e resolver limitações individualmente, sem assumir fidelidade histórica. |
| P08 | AT-P08: versões e compatibilidade/testes não executados | 01–15, toda execução real | Instalar matriz, rodar casos e produzir evidências; especificação não substitui execução. |
| P09 | AT-P09/ADR-11-13: dados, retenção, infraestrutura, autorização | 07/13/15, homologação real e produção | Autoridade institucional aprova; somente sintéticos/local permitido. |

**TH-121.** P07 inclui AI-P01–03, DS-P01–06, MOT-P01–04, DC-P01–04, LD-01–08 e L05-01–06; consultar suas fontes e histórico, especialmente ausência de certificação de referências secundárias, destinatários, motivos e unidades de integridade residuais. Preservar DOC-14 §12.2, INC-01/02, Q02A/Q06A/Q09A/Q12A/Q15A/B/Q16A/Q17D e limitações de auditorias anteriores.

**TH-122.** Para cada pendência em `docs/testes/matriz.md`: origem exata; criticidade I/H/D/C; caso/unidade; efeito impeditivo; condição e autoridade de resolução; evidência; continuidade independente; estado sem baixa automática. A lista não presume que todos os seus desdobramentos tenham sido individualmente reconciliados nesta auditoria documental.

**TH-123.** Caso um parâmetro de recuperação/carga/limite não esteja fixado, documentar protocolo e medição, classificar resultado como caracterização preliminar; não declarar meta institucional satisfeita ou criar limite substitutivo.

**TH-124.** A data e situação dos arquivos DOC-00–05 e DOC-14 v2.0, nos respectivos cabeçalhos, continuam exigindo confirmação; os registros posteriores não são autorização para reescrever cabeçalhos nem resolver conflitos por presunção.

## 15. Auditoria documental e encaminhamentos (TH-130–139)

**TH-130.** Auditoria realizada **sobre fontes anexadas**, por consistência dirigida e verificação estrutural, não revisão semântica histórica integral. Verificados: unidades UI-12-01–15 incluindo 12A/12B; preservação dos 9 grupos P e subgrupos P03; distinção de autoridade funcional/institucional; referências CT-AT/MOT/DC; ausência de ampliação de escopo, PER ou meta de capacidade; consistência entre aprovação documental e execução. Não foram executados testes de software, migrações, homologação, benchmarks, ensaios de acessibilidade ou deploy.

**TH-131.** Limite de rastreabilidade: catálogo CT-13 é base paramétrica; os cenários literais RN-001–400, RF-001–102, RNF-001–126, PER-001–293 e FLO-001–059 não foram reescritos individualmente por economia e fidelidade às fontes. A validação completa de cada associação deverá ocorrer na MR-13 ao implementar/ensaiar, inclusive verificação de IDs e referências posteriores. Não confundir inventário de IDs com especificação unitária aprovada de cada critério.

**TH-132.** Decisões técnicas complementares desta edição, aprovadas como metodologia **sem alterar arquitetura**: TH-A01 identificação/estados/registros; TH-A02 parametrização e gates por risco; TH-A03 matriz de rastreabilidade e impedimentos; TH-A04 evidência, defeitos e regressão; TH-A05 separação entre validação técnica, homologação e liberação. São padrões de testes e governança técnica, não decisões institucionais nem novas RN/RF/RNF/PER.

**TH-133.** Harmonização futura proposta, não executada: DOC-00 referenciar DOC-13 e distinguir planejamento de evidência/homologação; DOC-14 registrar TH-A01–05 aprovadas e manter P01–09/limitações; DOC-12 apontar critérios de teste detalhados sem mudar ordem; DOC-06 após decisão INC-02 e contratos técnicos DOC-11; demais documentos citar CT-13 onde pertinente, sem alterar seus contratos. Não modificar fontes anteriores nesta etapa.

**TH-134.** Saída documental: edição oficial emitida em 19/12/2026 após aprovação expressa (“Documento aprovado”), com preservação do texto normativo, ajustes editoriais e registro de emissão específico com pendências abertas e encaminhamentos, sem declarar homologação.



---

## Anexo A — Registro de emissão e harmonização do DOC-13

**Data:** 19/12/2026 | **Aprovação expressa:** “Documento aprovado”.

DOC-13 v1.0 oficial; destino `docs/SROD-DOC-13.md`. Emissão autorizada pelo enunciado §16 e pela aprovação expressa. Oito substituições exclusivamente editoriais, verificadas por reversão textual integral. Nenhuma fonte anterior modificada.

### A.1. Decisões complementares aprovadas

| ID | Decisão | Limite |
|---|---|---|
| TH-A01 | Identificação, estados e registros de testes | Não cria estados de negócio. |
| TH-A02 | Parametrização e gates por risco | Não altera a sequência PI nem critérios de negócio. |
| TH-A03 | Matriz de rastreabilidade e impedimentos | Não certifica associações históricas. |
| TH-A04 | Evidências, defeitos e regressão | Não substitui execução real. |
| TH-A05 | Separação entre validação técnica, homologação e liberação | Não atribui autoridade institucional à IA. |

Preservar PI-A01–05, as 16 unidades UI-12 e os critérios CT-AT-01–16, CT-MOT-01–15 e CT-DC-01–22. Aplicar o catálogo CT-13 conforme o documento aprovado.

### A.2. Pendências e dependências preservadas

As pendências abaixo **permanecem abertas** conforme DOC-12 §8/registro e DOC-11; `I` implementação afetada, `H` validação/homologação, `D` implantação, `C` complementação editorial que vira I quando indispensável. Prosseguir somente em parcelas independentes. A fonte e a condição de resolução são conservadas, sem decisão nova.

| ID | Origem/tema | Testes/partes afetados | Desbloqueio e continuidade admissível |
|---|---|---|---|
| P01 | INC-01/AT-P01/DS-P06: versões DOC-04 e v2.0 reestruturadas | PER/SEC e todas ações com fonte controvertida, sobretudo 03 | Confirmar vigência por autoridade documental; testes de setup e partes inequivocamente aprovadas seguem. |
| P02 | INC-02/AT-P02: cardinalidade remessa/recebimentos | 08/09/12B; CT-13-LOG-001, integrações persistentes | Decisão material e harmonização DOC-06/FLO-006; testar UI fictícia sem persistir modelo controverso. |
| P03a | Q02A: códigos, normalização, fórmulas concretas | 06/08/09, CT-13-CFG-002/CORE-002 | Autoridade aprova parâmetros concretos; testável mecanismo genérico. |
| P03b | Q06A/P-RN-041: retorno distante | 11, CT-13-EXC-001 | Manter somente retorno à etapa anterior definido; exceção distante não implementada sem decisão. |
| P03c | Q09A: calendário/turno/conectividade | 06/10/11/13, CT-13-CFG-003 | Regras técnicas/funcionais faltantes aprovadas; testar parcelas já definidas. |
| P03d | Q12A/Q17D: retenção, fórmulas/recortes/limites | 09–13, produção/relatórios/devolução/dados | Parâmetros e política institucional; não excluir dados nem inventar indicadores. |
| P04 | Q15A/AT-P04: Auth, RLS, SQL, sessão, segurança e replay | 01–03/07/13/14, CT-13-SEC/CORE/COM | Ensaios técnicos reais; alteração normativa submetida. |
| P05 | Q15B/AT-P05: planos, custos, SSE, scheduler, PITR, RPO/RTO | 07/13–15; carga/recuperação/CI remota | Medir infraestrutura autorizada e decisão institucional; testes locais seguros prosseguem. |
| P06 | Q16A/AT-P06: legado e migração | 15, CT-AT-14, CT-13-REC-001 | Inventário e escolha expressa, reconciliação e autorização; reconstrução independente prossegue. |
| P07 | AT-P07/AI/DS/MOT/DC/LD/L05/DOC-14 | 04–14, CT-MOT/CT-DC e regressão histórica | Ensaiar e resolver limitações individualmente, sem assumir fidelidade histórica. |
| P08 | AT-P08: versões e compatibilidade/testes não executados | 01–15, toda execução real | Instalar matriz, rodar casos e produzir evidências; especificação não substitui execução. |
| P09 | AT-P09/ADR-11-13: dados, retenção, infraestrutura, autorização | 07/13/15, homologação real e produção | Autoridade institucional aprova; somente sintéticos/local permitido. |

**TH-121.** P07 inclui AI-P01–03, DS-P01–06, MOT-P01–04, DC-P01–04, LD-01–08 e L05-01–06; consultar suas fontes e histórico, especialmente ausência de certificação de referências secundárias, destinatários, motivos e unidades de integridade residuais. Preservar DOC-14 §12.2, INC-01/02, Q02A/Q06A/Q09A/Q12A/Q15A/B/Q16A/Q17D e limitações de auditorias anteriores.

**TH-122.** Para cada pendência em `docs/testes/matriz.md`: origem exata; criticidade I/H/D/C; caso/unidade; efeito impeditivo; condição e autoridade de resolução; evidência; continuidade independente; estado sem baixa automática. A lista não presume que todos os seus desdobramentos tenham sido individualmente reconciliados nesta auditoria documental.


Os desdobramentos e condições do DOC-12 §8 e registros de emissão 07–12 permanecem integralmente aplicáveis. Nenhuma baixa automática. Parâmetros não definidos exigem medição e decisão competente, sem inventar metas. A vigência das reestruturações v2.0 e a divergência DOC-04 continuam a confirmar.

### A.3. Harmonização e consolidação final

| Fonte | Encaminhamento futuro, sem edição nesta etapa |
|---|---|
| DOC-00 | Atualizar catálogo, referências e situação documental de DOC-06–13; distinguir planejamento, evidências, homologação e autorização de produção. |
| DOC-14 | Incorporar decisões TH-A01–05 e registros 07–13; consolidar decisões anteriores, pendências, limitações e versões oficiais. |
| DOC-12 | Referenciar critérios e gates DOC-13, sem alterar unidades, dependências ou sequência. |
| DOC-06 | Resolver INC-02 mediante decisão específica; harmonizar contratos técnicos DOC-11. |
| DOC-01–05 e DOC-07–11 | Referenciar testes pertinentes, verificar vigência e conflitos materiais, preservar contratos aprovados. |

Próxima etapa recomendada: consolidação documental final, revisão de referências e vigência, verificação de prontidão por unidade e identificação de decisões impeditivas. Não iniciar alterações automaticamente.

### A.4. Limites da aprovação

A auditoria da minuta foi estrutural e dirigida. O catálogo paramétrico exige completar a rastreabilidade individual durante implementação e ensaios, conforme TH-131. Não houve certificação semântica histórica integral, execução de testes, validação de dependências instaladas, homologação técnica ou operacional, autorização de dados reais ou implantação. A aprovação encerra exclusivamente a etapa documental DOC-13.

### A.5. Integridade da emissão

- SHA-256 da minuta aprovada: `e1b23da531b3d9509f10d239801103dfd37d3fde667658ff83b38b183d8b78f8`.
- SHA-256 do documento oficial original, antes da incorporação deste anexo: `0ac73b2c1219302325830ef96430bdb4dac140c4de8ba91cc15a6b7a11ea0e41`.
- Verificação: reversão das oito substituições editoriais reproduziu integralmente a minuta.
