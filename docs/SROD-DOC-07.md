# SROD-DOC-07 — Arquitetura da Informação

**Versão:** 1.0 — aprovado documentalmente | **Data:** 18/12/2026

## 1. Objetivo e autoridade

Especificar a organização navegável do SROD, páginas, informações, ações, escopos e comportamento de interface para implementação. Aplicam-se DOC-00 a DOC-05 e DOC-14 v2.0 fornecidos (reestruturações para aprovação), e DOC-06 v1.0 aprovado. Prevalecem decisões aprovadas, regras, requisitos, permissões e processos de origem. Este documento não concede privilégios, cria estados de negócio nem substitui fórmulas, transições ou contratos de persistência. Rotas, agrupamentos e nomes de páginas abaixo são decisões de arquitetura aprovadas conjuntamente em 18/12/2026.

## 2. Estrutura e navegação

- **AI-001:** Uma aplicação, dois ambientes integrados: ambiente operacional e estação personalizada. COL inicia na própria estação; SUP/SER no ambiente operacional; CG na visão global resumida com acesso aos setores. Privilégio ADM é independente do perfil operacional; conta exclusivamente administrativa inicia em Administração (proposta de roteamento, sem concessão operacional).
- **AI-002:** Menu lateral agrupado: Operação (Ambiente, Minha estação, Remessas, Estantes, Pendências, Urgentes, Devoluções); Produção; Análises (Dashboard, Relatórios); Administração (configurações e auditoria autorizadas). Histórico contextual e consulta transversal autorizada. Barra superior: pesquisa global, contexto, notificações e conta/preferências. Exibir apenas destinos autorizados; não duplicar módulos por perfil.
- **AI-003:** Navegação contextual ambiente → etapa → estante → caixa → documento. Caminhão remete a remessas/saídas; estação ao trabalho; pendências à retomada. Breadcrumbs e retorno preservam filtros, seleção, posição e foco, quando ainda válidos. Links diretos revalidam autorização e localização atual; não confiar no contexto da URL.
- **AI-004:** IDs de rota são identificadores estáveis do DOC-06, não etiquetas mutáveis. Parâmetros de consulta representam filtros não sensíveis; nunca credenciais ou metadados pessoais. Rotas são contratos de navegação, não endpoints de API. Destinos sem autorização não revelam existência ou contagens indevidas.

## 3. Inventário de páginas e rotas

Convenções: `:id` identifica registro; `:setor` identifica setor autorizado. PER indica famílias de referência, não autorização coletiva. Cada ação usa a permissão individual do DOC-04, com perfil, escopo, etapa, titularidade e condições cumulativas. Listas e detalhes compartilham serviços e regras. Filtros enumerados são aplicáveis apenas quando disponíveis e autorizados.

| ID | Página / rota aprovada | Informações e filtros | Ações e referências |
|---|---|---|---|
| AI-010 | Entrar `/login`; recuperação `/recuperar-acesso` | Credenciais e instruções; sem dados operacionais | Autenticar/recuperar conforme RF-093, FLO-049; sem autocadastro |
| AI-011 | Visão global `/operacao` | Setores autorizados, resumo de andamento e condições; setor/projeto | Abrir setor; RF-094, PER-189/191 conforme medida |
| AI-012 | Ambiente `/operacao/:setor` | Sete áreas §4, projeto, composição, etapa, turno quando aplicável | Abrir contexto; RF-060–065,094–096 |
| AI-013 | Minha estação `/estacao` | Contexto de consulta e execução, caixa atribuída, urgentes, progresso | Assumir, executar, encaminhar, retomar conforme PER-094–116,173; FLO-013–022 |
| AI-014 | Remessas `/remessas`; detalhe `/remessas/:id` | Identificação, recebimentos, conferência, divergências, saldo, situação; setor/projeto/período/situação | Cadastrar, receber, conferir, tratar divergência, disponibilizar, encerrar/reabrir conforme PER-066–093; FLO-006–012,041 |
| AI-015 | Estantes `/estantes` | Setor/projeto/composição/etapa, posições e ocupação, condições e número | Consultar, localizar, assumir quando elegível; PER-094–107; RF-060–061 |
| AI-016 | Caixa `/caixas/:id` | Identidade, contexto, localização, etapa, documentos, progresso, selos, custódia e contabilização; filtros de documentos | Consultar, cadastrar/editar, assumir, atribuir, concluir, encaminhar, cancelar e demais ações individualmente permitidas; PER-081–129,160; FLO-010–030 |
| AI-017 | Documento `/documentos/:id` | Identificadores, metadados, atividade/tentativas, páginas, condições, localização, histórico, custódia e produção | Editar dados permitidos, executar, reprovar, corrigir, interromper, transferir, cancelar conforme PER-082–144,258,273–275; FLO-011–030,036 |
| AI-018 | Pendências `/pendencias` | Caixas, etapa, projeto, composição, motivo, antiguidade, urgências e presença física | Consultar, retomar, resolver impedimento e assumir quando elegível; FLO-013,017–021; PER-094–116 |
| AI-019 | Urgentes `/urgentes` | Documento, caixa de origem, etapa, executor, localização, situação, retorno e impedimento; contexto/período | Retirar, executar, retornar/destinar conforme PER-117–129; FLO-024–028 |
| AI-020 | Devoluções `/devolucoes`; detalhe `/devolucoes/:id` | Materiais disponíveis, remessa, custódia, quantidades e saídas; natureza/período/situação | Preparar, confirmar devolução, formalizar saída excepcional e corrigir conforme PER-130–144 e PER-071–073; FLO-037–042 |
| AI-021 | Produção `/producao`; elegíveis `/producao/elegiveis`; registro `/producao/:id` | Setor, data de produção, projetos, caixas elegíveis, seleção, quantidades, situação e histórico | Elaborar, reservar, confirmar, fechar, complementar, retificar, estornar, cancelar elaboração conforme PER-145–160; FLO-031–035 |
| AI-022 | Dashboard `/dashboard` | Sete dimensões §7; período e dimensões autorizadas | Consultar, detalhar, personalizar e exportar quando autorizado; PER-187–198, RF-078–086,102 |
| AI-023 | Relatórios `/relatorios/:categoria` | Categoria, recorte, colunas, agrupamento, resultado e data de referência | Consultar, gerar e exportar com PER específica 224–257; RF-085–086,102 |
| AI-024 | Histórico `/historico` | Entidade, evento, etapa, origem/destino, executor, registrador, datas e causa | Consultar e exportar conforme PER-202–204,208–209; FLO-052 |
| AI-025 | Notificações `/notificacoes` | Próprias notificações, agrupamentos, leitura/arquivo, contexto | Ler, marcar, arquivar/desarquivar, expandir e abrir objeto; PER-175–181; FLO-050–051 |
| AI-026 | Minha conta `/conta`; programação `/conta/programacao`; preferências `/preferencias` | Próprios dados previstos, programação, sessões próprias quando previstas, preferências | Consultar e configurar apenas ações próprias previstas; PER-172,181,198–201,280; RF-093,097–099 |
| AI-027 | Pesquisa `/pesquisa` | Resultados autorizados por tipo e contexto; identificação completa ou parcial conforme campo pesquisável | Abrir entidade ou localização; RF-094–096 |

### 3.1 Administração

| ID | Rota | Informação / ações condicionadas |
|---|---|---|
| AI-030 | `/admin/trabalhadores/:id?` | Cadastro, situação, vínculos e programação; cadastrar, alterar, desativar/reativar conforme PER-001–005,167–170; não equivale a conta |
| AI-031 | `/admin/contas/:id?` | Acesso, situação e sessões autorizadas; PER-006–012; FLO-047,049 |
| AI-032 | `/admin/permissoes` | Perfis, escopos, etapas, privilégios, concessões e impacto; PER-013–022; FLO-046 |
| AI-033 | `/admin/clientes`, `/admin/setores`, `/admin/projetos`, `/admin/composicoes` | Listas/detalhes, códigos, situação e dependências; PER-023–046; FLO-001 |
| AI-034 | `/admin/etapas`, `/admin/fluxos/:id?` | Catálogo, dependências, ordem, versões, publicação e migração explícita; PER-047–056,063; FLO-003–004 |
| AI-035 | `/admin/metadados`, `/admin/formulas` | Projeto/composição, campos, tipos, validações, prévia, versões e regras de geração; PER-057–062; FLO-002; RF-087 |
| AI-036 | `/admin/catalogos/:catalogo` | Motivos e catálogos auxiliares autorizados, vigência e dependências; PER-259–264,284–289; FLO-005; PER-064/065 não executáveis |
| AI-037 | `/admin/turnos`, `/admin/calendario` | Turnos globais, disponibilidade, exceções e calendário; PER-161–170,290–293; FLO-043–045 |
| AI-038 | `/admin/indicadores`, `/admin/metas`, `/admin/modelos-relatorios` | Configurações versionadas previstas, metas coletivas, modelos; PER-193–194,265–268,276 conforme ação |
| AI-039 | `/admin/notificacoes` | Configuração, entrega, falhas, reprocessamento e retenção; PER-182–186,265–268; FLO-050–051 |
| AI-040 | `/admin/auditoria/:categoria` | Auditoria operacional, administrativa ou segurança; filtros por evento, entidade, ator e período autorizados; PER-205–207,210–212,269–272; FLO-053 |
| AI-041 | `/admin/retencao` | Políticas e destinação exclusivamente previstas; PER-277–279; sem exclusão arbitrária |

`?` indica detalhe opcional na especificação, não sintaxe obrigatória do framework. Não criar interface de acesso direto ao banco, infraestrutura ou registros privados a partir de permissões técnicas (PER-213–223). Operações de contenção e regularização somente nas hipóteses autorizadas, com trilha de auditoria; não oferecer edição livre de eventos.

## 4. Ambiente operacional

AI-050. Representação 2D funcional, não planta física. Organização aprovada das sete áreas (DOC-00 §11; decisão 10.02 confirma quantidade, não enumera títulos completos na fonte disponível):

| Área | Conteúdo e destino |
|---|---|
| 1 Recebimento e remessas | Recebimentos, conferências, divergências e materiais aptos; AI-014 |
| 2 Estantes operacionais | Estantes por etapa e contexto; AI-015 |
| 3 Estações de trabalho | Equipe do turno, atribuições, conectividade, colaboradores sem caixa e atribuições remanescentes de outros turnos; AI-013/contexto assistido |
| 4 Pendências | Área compartilhada do setor; AI-018 |
| 5 Documentos urgentes | Urgentes individuais e situações de retorno; AI-019 |
| 6 Materiais para devolução | Preparação e saída física; AI-020 |
| 7 Acompanhamento operacional | Resumo de andamento, condições e acesso contextual aos registros existentes; não novo estado, localização ou Dashboard |

A sétima área é decisão estrutural aprovada, reversível, não transcrição certificada da revisão original. Produção permanece módulo independente, nunca estante. Não inferir produtividade de conexão ou ausência de caixa. Acompanhamento não monitora tela. SUP pode operar assistidamente conforme autorização, distinguindo executor e registrador; não simular login do colaborador.

## 5. Estação, estantes e objetos

**AI-051 — Estação.** Cabeçalho setor → projeto → composição/letra → etapa autorizados. Cinco áreas: estante de origem, bancada, estante de destino, pendências e documentos urgentes. Uma caixa regular atribuída e urgentes individuais sem limite artificial. Origem e destino mantêm a mesma posição numérica. Alterar contexto de consulta não desloca nem libera a atribuição. Exibir caixa atribuída independentemente do filtro consultivo. Ações individuais/em lote mostram elegibilidade e condições; consultar não assume. Passagem de turno não interrompe automaticamente atividade. Operação somente online.

**AI-052 — Estantes.** Cinco prateleiras × oito posições, separadas por setor/projeto/letra/etapa. Para número positivo n: E = piso((n−1)/40)+1; P = piso(((n−1) mod 40)/8)+1; C = ((n−1) mod 8)+1. Preservar lacunas e posições vazias; ocultar estantes totalmente vazias inicialmente, com opção de exibir. Filtros esmaecem não correspondentes inicialmente, com opção de ocultar sem renumerar. Paginação 1,2,4,8,Todas; inicial 2. Pendências: compactação exclusivamente nessa área, neutra, compartilhada por setor, 40 posições por estante, entrada mais antiga como ordem inicial sem FIFO obrigatório. Mostrar contagens autorizadas conforme catálogo oficial. Cores de projeto/etapa acompanhadas de rótulos e símbolos.

**AI-053 — Caixa.** Modal central de inspeção, metáfora de abertura e retorno visual à origem; rota própria permite acesso direto sem depender da animação. Cabeçalho com identidade, localização, etapa e condições; lista de documentos com seleção, progresso e ações permitidas; histórico e custódia contextual. Fechamento restaura foco. Não confundir caixa física, vínculo documental e localização efetiva.

**AI-054 — Documento.** Drawer direito com identidade e dados derivados somente leitura, metadados editáveis quando autorizados, condições, atividades, páginas, histórico, custódia e contabilização. Acesso direto abre detalhe equivalente. Configuração vigente determina campos e validações; preservar versão histórica. Alterar metadados não concede alteração direta de identificadores gerados. Mostrar prévia e impactos quando previstos; não regenerar automaticamente registros históricos.

**AI-055 — Movimentação.** Arrastar e soltar, botão e teclado acionam o mesmo comando validado. Destino visual não confirma movimentação física; separar preparação, confirmação e registro conforme FLO. Confirmação proporcional ao impacto, motivo quando obrigatório, resumo de lote e resultado individual. Nunca apresentar sucesso antes da confirmação do servidor.

## 6. Padrões de consulta e interação

- AI-060: Modos visual, cartões e tabela com equivalência funcional nas operações aplicáveis. Tabelas/cartões: 10,20,50,100,Todos; preferência individual; carregamento progressivo/virtualização sem truncar silenciosamente. Colunas essenciais protegidas; ordenação, seleção e redimensionamento configuráveis. Filtros combináveis, limpeza explícita e favoritos que armazenam critérios, não resultados.
- AI-061: Pesquisa global e contextual por identificadores autorizados, número, projeto e contexto; metadados somente quando configurados pesquisáveis. Desambiguar coincidências por tipo/contexto; localizar e destacar caixa na localização efetiva, ou abrir detalhe se devolvida. Filtrar no servidor antes de resultados, sugestões, totais e exportações.
- AI-062: Formulários com rótulos, obrigatoriedade, validação por campo, preservação de entradas válidas e confirmação de saída quando houver edição não salva. Modal para decisão delimitada; drawer para inspeção contextual; página para tarefas extensas. Não usar sobreposição como única via de acesso.
- AI-063: Estados distintos de carregamento, vazio real, nenhum resultado, erro, acesso negado, conexão perdida, conflito de revisão e resultado desconhecido. Atualizações em tempo real preservam foco, seleção e edição; avisar conflito e revalidar antes de reenviar. Sem fila offline de mutações. Usar idempotência e revisão do DOC-06; não repetir operação crítica sem reconciliar resultado.
- AI-064: Operações críticas exibem entidade, ação, impacto, motivo e confirmação conforme DOC-05. Atomicidade por unidade aprovada; sucesso parcial apenas em unidades independentes. Não converter falha em conclusão nem permitir atalhos que contornem pré-condições.

## 7. Análises, produção e relatórios

AI-070. Dashboard independente, modular, com cartões, gráficos, tabelas e detalhamento autorizado. Sete dimensões conforme DOC-02 §8: recebimento/devolução e custódia; atividades; qualidade; andamento; tempos e pendências; urgências; produção oficial. Filtros por período, setor, projeto, composição, etapa, responsável e condições quando aplicáveis. Datas de referência e fórmulas específicas do catálogo; denominador zero sem resultado fictício. Separar documentos distintos, atividades, retrabalho, conclusão integral, cancelamento, retirada antecipada e produção oficial. Indicadores individuais transversais, sem rankings competitivos; metas coletivas, sem alertas por metas ou previsões de conclusão. Gráficos com alternativa tabular.

AI-071. Produção oficial: consulta virtual de elegíveis após CQ e validações; seleção manual com filtros/ordenação, um registro diário por setor com múltiplos projetos e inclusões sucessivas antes do fechamento. Mostrar reserva, elegibilidade revalidada, quantitativos válidos e resultado confirmado. Não criar selo ou etapa de produção. Separar elaboração, confirmação, fechamento e correções; exibir histórico de versões autorizado sem alterar valores confirmados retroativamente.

AI-072. Categorias de relatório: recebimentos, devoluções, custódia, andamento, atividades, qualidade, pendências, urgências, histórico, produção oficial. Rotas por categoria, filtros, colunas e agrupamentos previstos; PDF, Excel e CSV, revalidando autorização no download, auditando e tratando grandes volumes. Produção oficial em quatro níveis: consolidado, setor/projeto, dia, analítico de caixas/documentos. Resultado oficial atualizado, versões anteriores apenas no histórico/auditoria autorizados. Não recalcular quantitativos confirmados pelo cadastro atual.

## 8. Perfil, segurança e personalização

| Perfil | Entrada e adaptação |
|---|---|
| COL | Própria estação; consultas e ações operacionais autorizadas, próprios indicadores e notificações; sem atribuição a terceiros ou gestão de produção oficial |
| SUP | Ambiente do setor; acompanhamento, atribuição e execução assistida quando autorizados; produção e análises conforme permissão |
| SER | Ambiente do setor; ações conforme matriz específica, sem presumir equivalência a SUP |
| CG | Visão global resumida e acesso setorial autorizado; análises e ações conforme matriz específica |
| ADM | Administração conforme privilégios específicos; não implica perfil operacional ou acesso global |

AI-080. Backend aplica negação por padrão, autorização por ação, objeto, setor, etapa e condições, inclusive pesquisa, contagem, exportação, notificações, rotas diretas e eventos em tempo real. Privilégio administrativo independente; operações mistas exigem cumulatividade. Ocultar ação não autorizada; explicar impedimento de ação autorizada quando seguro. Revalidar após revogação, mudança de escopo ou sessão; não expor dados em cache indevido. Matriz DOC-04 prevalece sobre qualquer agrupamento deste documento.

AI-081. Notificações na barra superior e página completa, agrupadas conforme regras; leitura e arquivo distintos de resolução. Essenciais não suprimíveis, sem som interno; retenção inicial de 90 dias para lidas/arquivadas conforme política aprovada, sem extrapolar ao histórico. Links revalidam autorização. Histórico mostra executor físico e registrador, datas de execução e registro, evento, causa e transições aplicáveis; correção por novo registro, nunca sobrescrita livre.

AI-082. Preferências: aparência, ambiente, navegação, movimento, acessibilidade, notificações e Dashboard. Claro inicial, escuro, automático; densidades Compacta/Padrão/Confortável; texto 100–150%; movimento padrão/reduzido/desativado. Preferências por módulo, menu recolhível, filtros favoritos, colunas essenciais protegidas, contexto opcional revalidado; sincronização por conta e ajustes de dispositivo locais. Restauração individual, categoria ou integral sem alterar dados, privilégios ou página inicial fixa. Sem cores arbitrárias ou atalhos adicionais inicialmente.

AI-083. Desktop First responsivo, operações autorizadas preservadas. Objetivo WCAG 2.2 AA; contraste aplicável, foco visível, teclado convencional, leitores de tela, nomes acessíveis, alvos principais 44×44 CSS px e alternativas para objetos compactos. Não depender apenas de cor, forma ou movimento. Respeitar ampliação e movimento reduzido. Modal contém foco quando aplicável e o devolve ao fechar; atualização não rouba foco. Português claro, sem códigos internos como mensagem principal. Design System e movimento seguem DOC-00 §§19–21; não definir novos tokens neste documento.

## 9. Contratos de informação e rastreabilidade

AI-090. Consultas de interface derivam de entidades e projeções autorizadas do DOC-06; não duplicar estado de domínio no cliente. Usar IDs estáveis, revisão otimista, instantes UTC e datas de negócio America/Sao_Paulo. Separar valores desconhecidos de zero; apresentar fonte/data de referência quando pertinente. Dados históricos usam snapshots e versões aprovados. Eventos de atualização não substituem consulta autorizada.

| Bloco AI | Fontes principais | Verificação de aceitação |
|---|---|---|
| 001–004,010–013 | DOC-00 §§11–15; RF-093–096; DOC-04; FLO-046–049 | Entrada por perfil, rota direta negada sem vazamento, contexto preservado |
| 014–020,050–055 | DOC-00 §§7–12; RF-001–050,060–065; FLO-006–030,036–045; DOC-06 §§4–6,8 | Posições F081 e F1000 corretas, lacunas preservadas, consulta não assume, troca de contexto não libera caixa, custódia distinta de vínculo |
| 021,071 | DOC-00 §17; RF-051–059,085; PER-145–160; FLO-031–035; DOC-06 §7 | Elegibilidade revalidada, sem duplicidade, resultado oficial histórico |
| 022–024,070–072 | DOC-02 §8; RF-075–086,102; PER-187–212,224–257; DOC-06 §9 | Medidas distintas, recortes autorizados, exportação revalidada |
| 025–027,060–064,081–083 | DOC-00 §§13,16,18; RF-071–077,087–090,094–101; DOC-03; FLO-050–057 | Foco, conflito, reconexão, filtros, acessibilidade, leitura não resolve evento |
| 030–041,080 | DOC-04; RF-066–070,087–093; FLO-001–005,043–049,053,058; DOC-06 §§3,8–13 | Privilégios cumulativos, publicação versionada, revogação, auditoria protegida |

Os vínculos são por domínio e não certificam correspondência individual de todos os RF/RN/PER/FLO. Antes de implementar cada comando, consultar sua linha normativa e condições completas, inclusive complementações. Testes acima são critérios a executar, não resultados de homologação.

## 10. Pendências e controle de emissão

- AI-P01: composição nominal original das sete áreas (Q-10A/10.02) não integralmente reproduzida. Organização §4 aprovada em 18/12/2026; não bloquear demais módulos. Não declarar recuperação da especificação original.
- AI-P02: fórmulas pendentes, calendário técnico, retenção definitiva, legado e limites técnicos permanecem nas fontes; não inventar defaults institucionais. Preservar LD-01–08, L05-01–06 e demais limitações não superadas.
- AI-P03: DOC-06 §1 informa DOC-04 oficial 1.0, enquanto registro histórico DOC-05 informa emissão 1.1; confirmar controle de versões na harmonização, sem alterar permissões por inferência. DOC-06 §4 vincula remessa a recebimento singular enquanto §2.2 e FLO-006 admitem múltiplos recebimentos; resolver contrato relacional antes de implementar recebimento complementar, sem restringir a interface a um recebimento.
- AI-P04: rotas, nomes de menu, apresentação da sétima área e entrada de conta exclusivamente administrativa são decisões técnicas aprovadas neste documento em 18/12/2026. Não há autorização para implantação ou alteração de fontes.

Conferência documental dirigida: organização, entradas por perfil, estantes, estação, separação de produção, dimensões analíticas, permissões, histórico, preferências e contratos de dados confrontados com os arquivos fornecidos. Não realizada certificação semântica individual de todas as regras, decisões e referências nem teste de aplicação. Nenhum documento de origem foi alterado. Aprovação expressa registrada em 18/12/2026: “Documento aprovado”. Emissão oficial v1.0; harmonização das referências registrada na seção 11 deste documento, preservando as fontes em reestruturação.

## 11. Registro de emissão e harmonização documental

**Data:** 18/12/2026. **Aprovação:** “Documento aprovado”.

### 11.1. Referências para incorporação ao DOC-00 e DOC-14

- DOC-06 v1.0: arquitetura de dados, aprovada anteriormente.
- DOC-07 v1.0: arquitetura da informação, aprovada nesta data; destino `docs/SROD-DOC-07.md`.
- DOC-00 §11 e Q-10A: adotar a organização das sete áreas aprovada no DOC-07 §4, sem declarar recuperação integral da revisão 10.02. Consultar DOC-07 para rotas, páginas e navegação.
- DOC-14: registrar aprovação das decisões AI do DOC-07, incluindo agrupamentos, rotas, sétima área e entrada administrativa exclusiva. Preservar AI-P01–P03 e limitações anteriores; AI-P04 passa a registrar decisões aprovadas, sem autorização de implantação.
- INC-01: divergência de versão DOC-04 permanece pendente de confirmação. INC-02: resolver cardinalidade remessa/recebimentos antes da implementação afetada.

As fontes DOC-00 e DOC-14 v2.0 estão identificadas como reestruturações para aprovação. Esta seção registra a harmonização a incorporar, sem promovê-las a oficiais nem modificar seus arquivos. Não constitui homologação técnica ou certificação semântica integral.
