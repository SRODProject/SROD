# SROD-DOC-06 — Arquitetura de Dados

| Identificação | Valor |
|---|---|
| Versão | 1.1 |
| Situação | Oficial — aprovação documental |
| Data | 19/12/2026 |
| Responsabilidade | Projeto SROD — validação pelo responsável do projeto |
| Classificação | Especificação técnica interna |
| Destino | `docs/SROD-DOC-06.md` |

## 1. Objetivo e autoridade

Definir o modelo conceitual e lógico de persistência do SROD, suas restrições e contratos de integridade para orientar implementação e testes. Não constitui DDL executado, homologação técnica ou autorização para alterar regras de negócio.

Fontes: SROD-DOC-00, 01, 02, 03, 04, 05 e 14, arquivos v2.0 fornecidos (reestruturações para aprovação). Últimas versões oficiais informadas: respectivamente 1.5, 1.1, 1.1, 1.0, 1.0, 1.0 e 1.4. A autoridade permanece nas decisões aprovadas; divergência material bloqueia somente a implementação afetada. A linha de base v2.0 foi ratificada por HF-01.01; referências anteriores são históricas. Os nomes físicos, tipos e mecanismos de persistência abaixo são decisões técnicas aprovadas nesta versão, não novas regras institucionais.

## 2. Modelo e convenções

PostgreSQL/Supabase; acesso por serviços backend com Supabase JS; RPC SQL para unidades críticas. Estado atual relacional acompanhado de histórico, sem Event Sourcing integral. Separar esquemas privados de domínio, auditoria e integração das interfaces explicitamente expostas. Não usar Prisma inicialmente.

### 2.1 Dicionário de tipos

Cada linha ENT identifica uma entidade lógica e sua tabela proposta. Todas possuem `id bigint generated always as identity primary key`, salvo chave explicitamente indicada. IDs não são contíguos obrigatoriamente. Atributos sem `?` são NOT NULL; `?` permite NULL. `@tabela` significa FK bigint para seu ID; `U(...)` é unicidade; `UA(...)` unicidade parcial dos registros ativos. `T` = text; `B` = boolean; `I` = integer; `L` = bigint; `N` = numeric sem arredondamento implícito; `D` = date; `TS` = timestamptz; `J` = jsonb; `UUID` = uuid. `C` = código textual validado por catálogo ou CHECK. Todos os registros têm `criado_em TS default now()`; registros mutáveis têm `atualizado_em TS`, `revisao L default 0` para controle otimista. Não atribuir default a fato físico, quantidade desconhecida, ator ou data efetiva. FKs históricas usam RESTRICT/NO ACTION; exclusão técnica só quando autorizada e sem dependências.

Instantes UTC; datas de negócio e ano de etiqueta em America/Sao_Paulo. Valores quantitativos inteiros não negativos, salvo diferenças assinadas de ajuste; páginas válidas contabilizadas são inteiros positivos. Limites de representação são técnicos, não máximos institucionais. Campos textuais obrigatórios não aceitam vazio após normalização aplicável. Catálogos não devem permitir estados inventados.

### 2.2 Relações conceituais

- Cliente → projetos/remessas; setor → projetos, versões de fluxo, estantes, produção; projeto → composições, configurações, remessas e caixas; remessa → recebimentos e documentos de origem.
- Caixa → documentos vinculados e movimentos; documento → atividades → tentativas; documento → metadados, identificadores, impedimentos, reprovações e histórico de custódia.
- Produção → itens de caixa e documento; devolução → itens efetivamente entregues; ambos independentes do estado das atividades.
- Trabalhador → atribuições e execução; conta → sessões, perfis, permissões e registro autenticado; eventos → notificações e distribuição.

Relações são 1:N pelo lado referenciado, salvo unicidade expressa. Relações N:M usam tabelas associativas. Validar compatibilidade cliente/setor/projeto/composição com FKs compostas quando possível, ou RPC/trigger sob bloqueio; FK simples não garante compatibilidade. Não replicar contexto mutável sem necessidade; snapshots históricos são exceção explícita.

## 3. Estrutura institucional e configurações

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 001 | cliente | nome T, codigo T?, ativo B default true |
| 002 | setor | nome T, codigo_etiqueta T, ativo B default true; U(codigo_etiqueta) |
| 003 | projeto | cliente @cliente, setor @setor, codigo I (1–99), nome T, cor T?, ativo B default true; U(setor,codigo) |
| 004 | composicao | projeto @projeto, letra T (A–Z), nome T, ativo B default true; U(projeto,letra) |
| 005 | etapa | codigo T, nome T, descricao T?, icone T?, cor T?, ativo B default true; U(codigo) |
| 006 | fluxo_versao | setor @setor, numero I, situacao C, publicado_em TS?, publicado_por @conta?; U(setor,numero); uma versão vigente por setor |
| 007 | fluxo_etapa | fluxo @fluxo_versao, etapa @etapa, ordem I; U(fluxo,etapa), U(fluxo,ordem) |
| 008 | fluxo_dependencia | fluxo @fluxo_versao, anterior @fluxo_etapa, posterior @fluxo_etapa; U(anterior,posterior) |
| 009 | configuracao_versao | projeto @projeto?, cliente @cliente?, composicao @composicao?, finalidade C, numero I, situacao C, publicado_em TS?, publicado_por @conta?; escopo válido por finalidade; U(escopo,finalidade,numero) com NULLs tratados explicitamente |
| 010 | formula | configuracao @configuracao_versao, tipo C, expressao T, variaveis J, normalizacao J; U(configuracao,tipo) |
| 011 | codigo_reservado | tipo C, escopo T, codigo T, entidade_id L; U(tipo,escopo,codigo); registro permanente de código utilizado |
| 012 | contador_etiqueta | setor @setor, projeto @projeto, composicao @composicao, ano I, ultimo I default 0; U(setor,projeto,composicao,ano); 0–99999 |
| 013 | meta_versao | projeto @projeto, indicador C, valor N, inicio D, fim D?, registrado_por @conta; sem sobreposição para mesma meta aplicável |

Fluxo: cadastramento inicial; seis etapas obrigatórias Cadastramento, Higienização, Digitalização, Validação, Remontagem e CQ; Arquivamento opcional. Ordem de referência conforme DOC-00 §08, dependências obrigatórias e versão setorial. Publicação valida etapas obrigatórias, ordem, ausência de ciclos e dependências. Versão publicada imutável; nova versão para mudança estrutural; migração explícita, autorizada, auditada e compatível com agrupamento. Não migrar automaticamente materiais em andamento nem reabrir concluídos. Configurações publicadas de metadados e geração igualmente imutáveis. Vigência e histórico não se confundem com exclusão.

## 4. Recebimento, identificação e metadados

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 014 | recebimento | remessa @remessa, cliente @cliente, setor @setor, projeto @projeto, ocorrido_em TS, registrado_por @conta, referencia_externa T?, observacao T? |
| 015 | remessa | cliente @cliente, setor @setor, projeto @projeto, identificador T?, formula @formula?, disponibilizada_em TS?, situacao C; U(identificador) no escopo aplicável, quando emitido |
| 016 | recebimento_item | recebimento @recebimento, composicao @composicao?, tipo_material C, quantidade L?, unidade C, descricao T? |
| 017 | divergencia | recebimento @recebimento, item @recebimento_item?, tipo C, descricao T, identificado_em TS, identificado_por @conta, resolvido_em TS?, resolvido_por @conta?, resolucao T? |
| 018 | caixa | remessa_atual @remessa, setor @setor, projeto @projeto, composicao @composicao, numero I (>0), fluxo @fluxo_versao, etapa_atual @fluxo_etapa, cancelado_em TS?, devolvido_em TS?; U(setor,projeto,composicao,numero) |
| 019 | documento | remessa_origem @remessa, caixa_atual @caixa, fluxo @fluxo_versao, etapa_atual @fluxo_etapa, antecedente @documento?, cancelado_em TS?, observacao T? |
| 020 | identificador_documento | documento @documento, tipo C, valor T, formula @formula, emitido_em TS, substituido_em TS?; UA(documento,tipo) para vigente; U(valor) para etiqueta em todo histórico |
| 021 | campo_metadado | configuracao @configuracao_versao, chave T, rotulo T, tipo C, obrigatorio B, ordem I, validacao J, normalizacao J, condicao J?; U(configuracao,chave) |
| 022 | opcao_metadado | campo @campo_metadado, codigo T, rotulo T, ordem I; U(campo,codigo) |
| 023 | documento_configuracao | documento @documento, configuracao @configuracao_versao, inicio TS, fim TS?; UA(documento,finalidade/escopo aplicável) |
| 024 | valor_metadado | documento_config @documento_configuracao, campo @campo_metadado, valor J; U(documento_config,campo) |
| 025 | alteracao_metadado | valor @valor_metadado?, documento @documento, campo @campo_metadado, anterior J?, posterior J?, registrado_por @conta, motivo T?, ocorrido_em TS |

Remessa possui ID interno independente de identificador operacional; criar registro interno no contexto correto antes ou atomicamente com o primeiro recebimento. ENT-014 referencia obrigatoriamente ENT-015; validar igualdade de cliente/setor/projeto, inclusive por restrição de banco. Uma remessa admite múltiplos recebimentos, cada qual com ID interno, data, responsável e itens próprios; não criar entidade de transporte nem código operacional adicional. Entregas com várias remessas são registradas separadamente. Indexar recebimento(remessa); confirmar evento, itens e custódia atomicamente e de modo idempotente. Recebimento físico pode ser registrado mesmo se geração do identificador da remessa falhar; não inventar identificador nem disponibilizar material sem condições aplicáveis. Fórmula de projeto prevalece sobre cliente. Quantidade desconhecida = NULL, nunca zero. Documento avulso deve ser vinculado a caixa no cadastro. Novo recebimento físico exige novo documento e etiqueta; antecedente opcional não substitui novo registro.

Caixa: letra + número com mínimo de três dígitos, expansão natural. Número alterável por autorização até devolução; letra bloqueada após primeiro documento, salvo correção excepcional aprovada. Preservar ID e histórico. Transferência compatível não altera etiqueta ou remessa de origem.

Etiqueta: `{LETRA_SETOR}{ID_PROJETO}{LETRA_CX}{SEQ:5}{ANO_ATUAL}`; projeto com dois dígitos, ano AAAA, sem separadores. Incrementar contador por escopo sob bloqueio de linha; emitir identificador e cadastro na mesma transação. Alerta ao atingir 95000, bloquear emissão acima de 99999; deduplicar alerta e exaustão conforme ocorrência aplicável. Não reutilizar etiqueta emitida/cancelada. Códigos utilizados não são reaproveitados para outra entidade. Erro que afete etiqueta: cancelar e criar novo registro vinculado; não editar etiqueta. ID GPE Interno e nomenclatura PDF gerados e regeneráveis somente por operação autorizada e histórica. Fórmulas concretas pendentes não devem ser inventadas. Não armazenar PDFs digitalizados nem comprovantes de recebimento/devolução.

### 4.1 Persistência dinâmica (decisão técnica)

Adotar valores JSONB por campo, com definição relacional versionada, em vez de um JSON livre por documento. Tipos: texto curto/longo (string), inteiro (número integral), decimal (número exato PostgreSQL), data (ISO YYYY-MM-DD), data/hora (ISO com offset, normalizada), seleção única (código de opção), múltipla (array de códigos únicos), booleano. Ausência de linha representa não preenchido; zero e false são válidos; vazio não satisfaz obrigatório. Validar no backend e na RPC de gravação: tipo, versão, opções, condições declarativas, normalização, obrigatoriedade e compatibilidade. Sem código arbitrário executável. Campos comuns do projeto e complementares da composição não se sobrescrevem. Migração explícita com mapeamento, validação, histórico e rejeição de perdas não autorizadas. Pesquisa por campos autorizados, com índices de expressão somente quando justificados; não indexar indiscriminadamente dados pessoais.

## 5. Execução, condições e localização

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 026 | atividade | documento @documento, fluxo_etapa @fluxo_etapa, status C default AGUARDANDO; U(documento,fluxo_etapa) |
| 027 | tentativa | atividade @atividade, numero I, executor @trabalhador, registrador @conta, inicio TS?, fim TS?, resultado C?, paginas I?; U(atividade,numero); uma tentativa em execução por atividade |
| 028 | atividade_evento | atividade @atividade, tentativa @tentativa?, acao C, status_anterior C?, status_posterior C, ocorrido_em TS, registrador @conta, executor @trabalhador?, motivo T? |
| 029 | reprovacao | atividade_avaliada @atividade, atividade_correcao @atividade, tentativa_avaliada @tentativa, motivo T, registrado_por @conta, aceita_em TS?, aceita_por @conta? |
| 030 | impedimento | caixa @caixa?, documento @documento?, tipo C, causa T, origem_evento @evento?, aberto_por @conta, resolvido_em TS?, resolvido_por @conta?, resolucao T?; exatamente um alvo |
| 031 | selo | documento @documento?, caixa @caixa?, tipo C, origem_impedimento @impedimento?, origem_reprovacao @reprovacao?, atribuido_por @conta?, removido_em TS?, removido_por @conta?, motivo T?; exatamente um alvo; origem obrigatória quando derivado |
| 032 | estante | setor @setor, etapa @etapa?, tipo C, identificacao T, ativo B default true |
| 033 | posicao_estante | estante @estante, numero I (1–40); U(estante,numero) |
| 034 | estacao | trabalhador @trabalhador, ativo B default true; U(trabalhador) |
| 035 | atribuicao | caixa @caixa?, documento @documento?, estacao @estacao, etapa @fluxo_etapa, tipo C, atribuido_por @conta, inicio TS, fim TS?, motivo_fim T?; exatamente um alvo |
| 036 | localizacao_caixa | caixa @caixa, tipo C, posicao @posicao_estante?, estacao @estacao?, desde TS; U(caixa); UA(posicao) quando ocupada |
| 037 | movimento_caixa | caixa @caixa, origem J, destino J, etapa_anterior @fluxo_etapa?, etapa_posterior @fluxo_etapa?, ocorrido_em TS, registrado_por @conta, motivo T? |
| 038 | vinculo_caixa_documento | documento @documento, caixa @caixa, inicio TS, fim TS?, motivo T?, registrado_por @conta; UA(documento) para vínculo vigente |
| 039 | retirada_documento | documento @documento, caixa_origem @caixa, tipo C, motivo T, responsavel @trabalhador?, retirada_em TS, retorno_em TS?, registrado_por @conta; UA(documento) para retirada aberta |
| 040 | migracao_fluxo | caixa @caixa, origem @fluxo_versao, destino @fluxo_versao, mapeamento J, motivo T, registrado_por @conta, ocorrido_em TS |

Status: AGUARDANDO, EM_EXECUCAO, INTERROMPIDO, CONCLUIDO, REPROVADO. Iniciar ou concluir diretamente a partir de aguardando; interromper/concluir em execução; retomar antes de concluir interrompido. Reprovação autorizada de concluído, correção na etapa imediatamente anterior e nova avaliação; preservar tentativas e reprovação até aceitação. Não habilitar retorno distante (P-RN-041). Não alterar status por CRUD genérico. Instantes de conclusão direta não inventam início. Executor físico distinto de registrador autenticado, inclusive assistência.

Selos URGENTE, PENDENTE, REPROVADO, CANCELADO, RETIRADA conforme DOC-00 §08.3 e DOC-01. Causas independentes podem coexistir; resolver uma não elimina outras. Remoção da urgência não implica retorno físico. Caixa não é reprovada; indicadores derivados dos documentos. Cancelamento/retirada não são status de atividade. Localização e etapa são independentes; movimentação não conclui atividade automaticamente.

Atribuição: índice parcial único para caixa regular ativa por estação e para atribuição ativa incompatível da mesma caixa; documentos urgentes individuais sem limite artificial. Seleção/consulta não atribui. Estante virtual com 40 posições; criar posições na configuração. Validar destino, ocupação, permissões, progresso, impedimentos e retorno/retirada definitiva de urgentes antes de encaminhar. Encaminhamento manual, indivisível; conclusão do último documento não movimenta caixa. Situação de caixa derivada conforme precedência PC-03.03, sem coluna editável. Conclusão integral exige etapas aplicáveis, inclusive CQ; retirada não equivale a conclusão.

## 6. Custódia, devolução e exceções

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 041 | custodia_evento | remessa_origem @remessa, recebimento_item @recebimento_item?, caixa @caixa?, documento @documento?, tipo C, quantidade L?, unidade C, efetivo_em TS, registrado_em TS, registrado_por @conta, corrige @custodia_evento?, motivo T? |
| 042 | devolucao | cliente @cliente, setor @setor, situacao C, efetivo_em TS?, confirmado_por @conta?, motivo T? |
| 043 | devolucao_item | devolucao @devolucao, remessa_origem @remessa, caixa @caixa?, documento @documento?, quantidade L?, unidade C, modalidade C; validar granularidade da entrega |
| 044 | regularizacao | atividade @atividade, tentativa @tentativa?, tipo C, motivo T, efetivo_em TS, registrado_por @conta, executor @trabalhador, evento @evento |
| 045 | analise_inconsistencia | tipo C, devolucao @devolucao?, producao @producao?, documento @documento?, caixa @caixa?, descricao T, resolvido_em TS?, resolvido_por @conta?, resolucao T? |

Custódia é calculada por origem e unidade, com saldo conhecido separado de parcelas desconhecidas; não somar unidades distintas nem converter NULL em zero. Correção registra fato novo com data efetiva e data de registro, sem apagar acontecimento anterior. Transferência definitiva somente entre caixas compatíveis de mesmo cliente/setor/projeto/composição, inclusive remessas distintas quando autorizado; preservar origem documental e de custódia. Vínculo atual e presença física não são equivalentes. Devolução regular exige fluxo concluído e produção confirmada; exceções somente nas hipóteses aprovadas. Preparação individual, confirmação atômica do conjunto efetivamente entregue. Não presumir devolução por retirada excepcional. Regularização excepcional individual, sem lote. Não apagar devolução física por ajuste posterior de produção: abrir análise de inconsistência quando afetada.

## 7. Produção oficial

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 046 | producao | setor @setor, data_referencia D, tipo C (original/complementacao/retificacao/estorno), original @producao?, alvo @producao?, situacao C, responsavel @conta, confirmado_em TS?, confirmado_por @conta?, motivo T?; um original não cancelado por setor/data |
| 047 | producao_reserva | producao @producao, caixa @caixa, reservado_por @conta, liberado_em TS?, motivo T?; UA(caixa) para reserva ativa |
| 048 | producao_caixa | producao @producao, caixa @caixa, projeto @projeto, composicao @composicao, conta_caixa B, snapshot J, substitui @producao_caixa? |
| 049 | producao_documento | producao @producao, item_caixa @producao_caixa?, documento @documento, caixa_origem @caixa, projeto @projeto, composicao @composicao, paginas I (>0), snapshot J, substitui @producao_documento?; U(producao,documento) |
| 050 | contabilizacao_caixa_ativa | caixa @caixa, item @producao_caixa; U(caixa), U(item) |
| 051 | contabilizacao_documento_ativa | documento @documento, item @producao_documento; U(documento), U(item) |

Produção diária por setor, múltiplos projetos, data de referência distinta do registro. Seleção manual filtrável; elegibilidade após CQ e validações aprovadas; arquivamento aplicável não impede por si só. Reserva não expira automaticamente e não bloqueia fluxo físico; revalidar na confirmação. Uma contabilização ativa por caixa e por documento, independentemente de transferências. Caixa somente conta quando não possui contabilização ativa e há novos documentos elegíveis. Hipótese excepcional parcial conta documentos/páginas, não caixa; documento retirado elegível após CQ mantém caixa de origem. Quantidade de documentos é contagem automática de itens válidos; páginas positivas conforme fonte operacional autorizada, sem inventar máximo institucional. Snapshots preservam contexto, quantitativos e responsáveis; total deriva dos itens, nunca de contagem atual da caixa.

Confirmação, complementação, retificação e estorno são unidades atômicas distintas, vinculadas ao original/alvo. Não sobrescrever itens confirmados. Atualizar projeções de contabilização ativa na mesma transação; estorno libera contabilização para nova operação legítima. Relatórios oficiais usam resultado corrigido vigente, histórico original permanece consultável conforme autorização. Não notificar criação, inclusão, remoção ou reserva em elaboração; aplicar matriz DOC-05 §11 para demais eventos.

## 8. Identidade, autorização e turnos

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 052 | trabalhador | nome T, identificacao T?, ativo B default true |
| 053 | conta | trabalhador @trabalhador?, auth_id UUID, username T, habilitada B default true; U(auth_id), U(username normalizado), U(trabalhador) quando associado |
| 054 | perfil | codigo C, dominio C; U(codigo) |
| 055 | conta_perfil | conta @conta, perfil @perfil, dominio C; U(conta,dominio) |
| 056 | permissao | codigo T, dominio C, concedivel B, descricao T; U(codigo) |
| 057 | perfil_permissao | perfil @perfil, permissao @permissao, celula C (P/I/N/NA); U(perfil,permissao) |
| 058 | escopo_conta | conta @conta, dominio C, setor @setor?, global B; global e setor mutuamente exclusivos; U(escopo efetivo) |
| 059 | etapa_autorizada | conta @conta, setor @setor, etapa @etapa; U(conta,setor,etapa) |
| 060 | ajuste_permissao | conta @conta, permissao @permissao, setor @setor?, etapa @etapa?, efeito C (HERDAR/PERMITIR/NEGAR), concedente @conta, motivo T, revogado_em TS?; UA(conta,permissao,escopo normalizado) |
| 061 | sessao | conta @conta, identificador_auth UUID, inicio TS, expira_em TS?, revogado_em TS?, ultimo_acesso TS?; U(identificador_auth) |
| 062 | turno_versao | trabalhador @trabalhador?, configuracao J, inicio D, fim D?, registrado_por @conta |
| 063 | excecao_turno | trabalhador @trabalhador, data D, configuracao J, motivo T, registrado_por @conta |
| 064 | preferencia | conta @conta, chave T, valor J; U(conta,chave) |

Supabase Auth guarda credenciais; não persistir senhas/tokens em tabelas de domínio. Conta criada administrativamente, sem autocadastro; login por username ou e-mail sem revelar existência de conta. Trabalhador pode não ter conta. Um perfil operacional e um administrativo adicional, ou exclusivamente administrativo. COL/SUP/SER/CG e ADM sem herança automática. Escopos operacional e administrativo independentes; autorização por ação, perfil, escopo e etapa, com condições cumulativas. Negação explícita prevalece; N e NA não concedíveis; indeterminação nega. Implementar catálogo integral DOC-04, inclusive ações próprias e PER cumulativas; não transformar agrupadores/interfaces técnicas em privilégios. Impedir autoelevação e perda da última conta recuperadora. Desativação revoga sessões e bloqueia novas atividades, sem apagar atribuições. Múltiplas sessões, uma estação virtual. Expiração/conectividade não interrompem automaticamente atividade nem comprovam presença física. Turnos globais/individuais e exceções conforme configuração aprovada; notificar uma vez por trabalhador e horário aplicável com atividade em andamento, sem interrupção automática.

## 9. Eventos, auditoria, notificações e relatórios

| ENT | Tabela | Atributos específicos e restrições |
|---|---|---|
| 065 | evento | tipo C, agregado_tipo C, agregado_id L, setor @setor?, ator @conta?, ocorrido_em TS, registrado_em TS, correlacao UUID, dados J, versao_payload I |
| 066 | auditoria | evento @evento?, ator @conta?, executor @trabalhador?, acao C, alvo_tipo C, alvo_id L?, resultado C, anterior J?, posterior J?, motivo T?, correlacao UUID, registrado_em TS |
| 067 | outbox | evento @evento, destino C, tentativas I default 0, disponivel_em TS, entregue_em TS?, lease_ate TS?, erro_codigo T?; U(evento,destino) |
| 068 | consumo_evento | evento @evento, consumidor T, processado_em TS; U(evento,consumidor) |
| 069 | entrega_notificacao | evento @evento, destinatario @conta, regra C, chave_dedup T; U(chave_dedup) |
| 070 | notificacao | entrega @entrega_notificacao, prioridade C, essencial B, grupo T?, lida_em TS?, arquivada_em TS?, primeira_leitura TS?, primeiro_arquivamento TS?, expira_em TS?; U(entrega) |
| 071 | idempotencia | conta @conta, operacao C, chave UUID, hash_entrada T, resultado J?, confirmado_em TS?; U(conta,operacao,chave) |
| 072 | solicitacao_relatorio | solicitante @conta, tipo C, filtros J, nivel C, formato C, modelo_versao T, situacao C, referencia_emissao T?, concluido_em TS?, erro_codigo T?; U(referencia_emissao) quando emitida |
| 073 | tarefa | solicitacao @solicitacao_relatorio?, tipo C, situacao C, tentativas I default 0, disponivel_em TS, lease_ate TS?, concluida_em TS? |

Eventos e auditoria obrigatória persistidos na unidade crítica antes da confirmação; distribuição somente após commit. Fato confirmado, tentativa, falha constatada e resultado desconhecido são distintos. Não emitir sucesso em falha. Falhas auditáveis fora da transação revertida usam registro independente sem simular confirmação. Agregados polimórficos em eventos/auditoria são referências históricas controladas pelo produtor, não substituem FKs operacionais. Payload versionado, minimizado, sem credenciais. Histórico imutável para papéis da aplicação; correções por novos fatos.

Outbox com claim concorrente, reprocessamento e deduplicação; SSE e recuperação de eventos perdidos, com autorização revalidada na distribuição e leitura. Não usar ordem de identity como garantia de ordem de commit; cursor de entrega deve ser seguro contra transações concorrentes (DOC-11 detalhar). Notificações seguem integralmente matrizes DOC-02/DOC-04/DOC-05, inclusive prioridade, essencialidade e agrupamento; destinatário não recebe privilégio por evento. Deduplicação por fato/destinatário/regra; turno por trabalhador e horário aplicável. Retenção inicial configurável de 90 dias desde primeira leitura ou primeiro arquivamento, o que ocorrer primeiro; nunca reiniciar ao marcar não lida/desarquivar. Nunca lida/arquivada não expira automaticamente. Preservar entrega/dedup após remoção autorizada da notificação. Não aplicar esse prazo a outros dados.

Indicadores: implementar exclusivamente catálogo DOC-02 §08, usando fatos, tentativas, intervalos e produção corrigida conforme definição de cada IND; não inventar fórmulas nem tratar intervalos incompletos como zero. Relatórios nos quatro níveis aprovados; emissão identificável com solicitante, instante, filtros, nível, formato e versão do modelo. Arquivo gerado não exige armazenamento permanente; acesso temporário autorizado, política técnica a definir. Não confundir relatório com PDF digitalizado.

## 10. Integridade, concorrência e contratos de gravação

| Operação | Unidade atômica | Proteção mínima |
|---|---|---|
| Cadastro | Documento individual | Contador, identificadores, caixa, metadados, atividade inicial, histórico/evento |
| Atividade | Documento individual | Bloquear atividade e contexto de atribuição; validar tentativa e revisão |
| Movimentação | Caixa inteira | Bloquear caixa, destino, vínculos e condições aplicáveis |
| Recebimento | Acontecimento físico confirmado | Recebimento, itens, custódia e registros constitutivos |
| Devolução consolidada | Conjunto efetivamente entregue | Bloquear itens, custódia e elegibilidade; confirmar conjunto |
| Produção/ajuste | Registro inteiro | Bloquear registro, reservas, caixas/documentos e projeções ativas |
| Regularização excepcional | Atividade individual | Autoridade, motivo, tentativa, histórico; sem lote |

Lotes independentes de cadastro/atividade admitem resultado por item; não admitir sucesso parcial dentro das demais unidades aprovadas. Unidades compostas não explicitadas permanecem bloqueadas até definição específica. Cada RPC crítica: autenticar e resolver permissões atuais; validar entrada e chave de idempotência; bloquear linhas relevantes em ordem determinística por tipo/ID; reler condições; aplicar alterações, histórico, auditoria e outbox; confirmar; retornar resultado estruturado. Usar índices únicos como última barreira, não apenas consulta prévia. Proteger predicados concorrentes com linha de guarda ou isolamento serializável quando necessário; tratar deadlock/serialization failure com repetição limitada e mesma chave. Não usar MAX+1 desprotegido. Revisão otimista para edição administrativa, sem substituir locks de operações críticas.

Idempotência: mesma conta/operação/chave e mesma entrada normalizada retorna resultado confirmado; hash diferente rejeita conflito; nova ação legítima usa nova chave. Reenvio após timeout consulta resultado, não presume falha. Persistir resultado junto à transação; não repetir efeitos externos dentro de transação. Sem operação offline. Chaves de erro estáveis, mensagens em português, sem dados sensíveis. Não permitir edição genérica de status, localização, custódia, identificadores ou produção.

## 11. Segurança e acesso físico

RLS restritiva em toda tabela exposta, com negação por padrão; privilégios mínimos, funções explicitamente concedidas, `search_path` fixo e nomes qualificados em SECURITY DEFINER. Revogar execução pública de RPCs privadas. Identidade derivada da sessão autenticada, não de parâmetro confiado. Credencial privilegiada apenas no servidor; quando contornar RLS, aplicar autorização e escopo explicitamente. Views expostas devem respeitar políticas do invocador ou filtragem equivalente comprovada. Não expor auditoria, outbox, contadores ou tabelas de autorização para escrita direta de clientes. Exportações e consultas de indicadores respeitam escopo e nível de detalhe; minimizar metadados pessoais em logs, snapshots e eventos. Separar acesso técnico à infraestrutura de perfil ADM. Testar isolamento entre setores, negações sobrepostas, revogação e acesso próprio.

## 12. Índices, desempenho e temporalidade

Além de PK/U/UA, indexar FKs de uso frequente: caixa(setor,projeto,composicao,etapa_atual), documento(caixa_atual), documento(remessa_origem), atividade(fluxo_etapa,status), tentativa(atividade,numero), impedimento(alvo,resolvido_em), atribuicao(estacao,fim), custodia_evento(remessa_origem,efetivo_em), producao(setor,data_referencia), itens(documento/caixa), evento(setor,registrado_em,id), auditoria(alvo_tipo,alvo_id,registrado_em), outbox(disponivel_em) parcial pendente, notificacao(expira_em) parcial não nula e entrega(destinatario). Índices de busca textual/metadados somente após perfil de consultas e autorização. Paginação no servidor com ordenação estável e desempate por ID; opção Todos não implica transferência ilimitada de dados. Projeções e caches derivados são reconstruíveis, nunca fonte oficial. Não particionar preventivamente sem evidência de volume; validar planos EXPLAIN e carga representativa. Metas preliminares p95 DOC-00 §22.5: consulta 1s, confirmação 2s, atualização operacional 2s, notificação 3s, indicadores 5s, página inicial 3s. Não declarar atendimento sem teste.

Datas efetivas e de registro distintas em fatos físicos e correções. Histórico de configuração com versão referenciada, sem recalcular passado pela vigente. Não excluir histórico operacional, produção ou auditoria automaticamente enquanto retenção institucional estiver pendente. Cancelamento/desativação preservam vínculos. Backups protegidos e restauração testada; RPO 1h/RTO 4h preliminares dependem de capacidade/plano. Ambientes independentes e dados de teste sintéticos.

## 13. Migrações e critérios de implementação

Migrações SQL versionadas no Git, ordem: catálogos/institucional → identidade/autorização → configurações → recebimento/documentos → execução/custódia → produção → eventos/relatórios → políticas/RPC/índices. Resolver FKs circulares por criação posterior de constraints. Seed apenas de catálogos aprovados; não inventar dados institucionais. Mudança incompatível: expansão, preenchimento validado, troca de consumidores, contração autorizada; preservar IDs e histórico. Não importar dados legados (HF-08.01); manter migrações SQL de esquema e testes de inicialização limpa. Testar migração limpa, atualização, rollback quando seguro e restauração quando irreversível. Proibir alterações manuais não documentadas em produção.

| Critério de aceitação técnica futura | Referência |
|---|---|
| Emissões concorrentes sem duplicidade, alerta 95000 e bloqueio 99999; cancelamento não reutiliza etiqueta | DOC-00 §07; DOC-14 PC-01 |
| Metadados tipados, zero/false válidos, opções e versões preservadas | DOC-02 §10.8 |
| Atribuição concorrente, encaminhamento indivisível, correção e impedimentos independentes | DOC-01; DOC-04 §4; DOC-05 §§8–10 |
| Recebimento desconhecido, transferência entre remessas e correção temporal sem perda de origem | DOC-14 PC-04/06; DOC-02 §10.6 |
| Dupla contabilização impedida, reserva sem expiração, estorno e retificação rastreáveis | DOC-14 PC-05/06 |
| Negação, escopo, revogação, acesso próprio e assistência | DOC-04 §§3–8 |
| Falha injetada reverte unidade crítica; retry não duplica; outbox recupera entrega | DOC-03 RNF-036/041/042; DOC-05 §§10–12 |
| Retenção não reinicia; dedup permanece; não lida não expira | DOC-03; DOC-14 DOC02:03.09–10 |
| Relatórios corrigidos, autorização e indicadores conforme catálogo | DOC-02 §08/10.7 |

## 14. Decisões técnicas aprovadas e pendências

DT06-01: JSONB por campo com definições relacionais versionadas (resolve escolha de persistência delegada pelo DOC-00 §22.2). DT06-02: IDs bigint identity, nomes snake_case, timestamps UTC, revisão otimista e FKs restritivas. DT06-03: projeções relacionais de contabilização ativa com unicidade independente, histórico imutável. DT06-04: outbox, dedup persistente e idempotência por chave/hash. DT06-05: índices iniciais, segregação de esquemas e estratégia de migração. São decisões técnicas aprovadas documentalmente em 18/12/2026; não alteram decisões de negócio.

Pendências preservadas: fórmulas concretas e normalização/códigos institucionais (Q02A); erro tardio e retorno distante (Q06A/P-RN-041); calendário e parâmetros de turno (Q09A); retenção institucional (Q12A); SQL/RLS e detalhes de login/sessão (Q15A); capacidade e planos (Q15B); Q16A encerrada por HF-08.01–02; limites técnicos de imagens (Q17D). Preservar LD-01–08 e L05-01–06 nos documentos de origem; este modelo não certifica associações semânticas, cenários de autorização, unidades residuais, destinatários ou suficiência de motivos. Configurações e operações dependentes permanecem condicionadas à resolução aplicável. Não criar novos indicadores, permissões, estados ou exceções por inferência.

## 15. Impactos e controle de emissão

DOC-00: registrar escolha de metadados e referência ao DOC-06. DOC-14: registrar DT06-01–05 como decisões técnicas aprovadas em 18/12/2026. Atualizações consolidadas nos DOC-00 e DOC-14 v3.0 aprovados conjuntamente. DOC-01/02/03/04/05: nenhuma alteração normativa proposta; referências preservadas. DOC-07 a DOC-13: consumir entidades e contratos pertinentes; DOC-11 detalhar serviços, distribuição, segurança e infraestrutura; documentação de testes deve rastrear critérios acima. Nenhum arquivo fonte foi alterado.

Limites desta emissão: modelo lógico proposto, não esquema SQL executável. As 73 entidades são catálogo inicial de persistência; campos C/J dependentes de matrizes aprovadas exigem especificação física e validação antes de implementação. Não foi executada auditoria semântica individual de todas as regras, requisitos, permissões e decisões históricas, nem testes de banco, concorrência ou RLS. PDFs históricos originais não disponíveis nesta sessão. Não declarar certificação integral. Aprovação documental expressa recebida em 18/12/2026 ("Documento aprovado."); emissão oficial v1.0, sem homologação técnica ou certificação semântica integral.

## Anexo — Revisão 1.1 aprovada

HF-02.01–03 resolvem a cardinalidade INC-02; ENT-014/015 alteradas, demais IDs preservados. Validar FLO-006.V01–03 e CT-13-LOG-001: dois recebimentos na mesma remessa, entrega multirremessa separada, falha de fórmula sem perda do fato físico, escopo incompatível rejeitado, reenvio sem duplicidade e saldos por unidade. Aplicar também HF-03, HF-06 e HF-08 conforme DOC-14 §21. Nenhum SQL executado. O registro de emissão v1.0 é histórico; a aprovação v1.1 consta ao final.


## Anexo — Registro de emissão oficial

- Data: 19/12/2026.
- Aprovação expressa do conjunto DOC-00 v3.0, DOC-06 v1.1 e DOC-14 v3.0: “Documentos aprovados”.
- Arquivo emitido: `SROD-DOC-06_v1.1.md`.
- SHA-256 da minuta aprovada: `3aeb1d8feb1cc516a45cfcfbfa881b9da5c0cc18021fae47fdc2a7ece47064e4`.
- Alterações de emissão: situação, vigência, referências editoriais e registro de aprovação; preservadas as decisões HF e as limitações residuais. Registros anteriores de preparação e emissão são históricos.
- Aprovação documental não constitui homologação técnica, certificação semântica integral ou autorização de implantação. Próxima unidade: UI-12-01, conforme DOC-12 e DOC-13.
