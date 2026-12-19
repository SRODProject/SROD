# SROD-DOC-10 — Componentes de Domínio

**Versão:** 1.0 | **Data:** 18/12/2026 | **Situação:** aprovado documentalmente — oficial | **Destino:** `docs/SROD-DOC-10.md`

## 1. Autoridade e escopo

Especificar representações e composições reutilizáveis do domínio SROD, não novas funcionalidades. Aplicar DOC-00–05 e DOC-14 v2.0 fornecidos (reestruturações para aprovação), DOC-06–09 v1.0 oficiais e respectivos registros de emissão 07–09. Decisões expressas prevalecem no próprio escopo. Não presumir vigência das reestruturações, resolver conflitos por desenho ou conceder autorização por associação de referências. As especificações DC e VG abaixo são complementações técnicas aprovadas conjuntamente em 18/12/2026. O = obrigatório; R = recomendado, desvio fundamentado. Identificadores estáveis, não reutilizáveis. Não é implementação de produção.

## 2. Arquitetura e contrato comum (DC-001–009)

- DC-001: separar representação pura (geometria, rótulos, estados), composição interativa (seleção, foco, inspeção e intenção), integração de aplicação (consulta, autorização, comando, reconciliação). Componentes puros não consultam banco, executam mutações ou calculam elegibilidade. Módulos de aplicação compõem componentes; biblioteca de domínio consome UI, tokens e contratos de movimento, nunca o inverso.
- DC-002: usar componentes genéricos DOC-08 para controles, tabelas, cartões, gráficos, modais, drawers, formulários e mensagens. Não duplicar componentes por perfil, tema ou etapa. Variantes modificam apresentação, não semântica. Uma entidade pode aparecer em várias projeções simultâneas sem duplicar seu registro.
- DC-003: contrato lógico TypeScript, não esquema de API: `EntityRef { kind; id: string }` (serialização decimal sem perda de bigint para entidades numéricas); `Projection<T> { entity; contextKey; data: T; revision?: string; freshness; }`; `ActionDescriptor { actionKey; availability; safeReason? }`; `DomainIntent { actionKey; targets; contextKey; input?; expectedRevision? }`. Tipos concretos discriminados por componente, sem `any` ou string livre para códigos oficiais. IDs operacionais visíveis não substituem identidade interna. Não converter bigint a Number sem garantia de precisão. `contextKey` identifica projeção local, não privilégio; `revision` é referência opaca da aplicação, não relógio global.
- DC-004: entradas comuns conforme pertinência: projeção autorizada, `allowedActions`, `onIntent`, `selected`, `highlighted`, `variant`, referência local de âncora, estado de consulta/comando. Apresentação sem ação não exige callback. Composição sem entidade persistida própria usa chave estável de contexto, não ID fictício. Lista de ações descreve apenas capacidades existentes; ação ausente não é permitida. Autorizada mas temporariamente impedida: desabilitar e explicar motivo seguro. Revalidar na execução. Sem acesso: não enviar/exibir conteúdo protegido, inclusive SVG, contagem, tooltip, cache e réplicas.
- DC-005: dados obrigatórios de cada ficha são necessários para representar aquele aspecto, quando autorizado e aplicável; não exigir envio de atributos protegidos. Distinguir desconhecido, não aplicável, indisponível e zero. Não preencher ausências com estado, quantidade, presença ou localização presumidos. Derivações oficiais (situação, progresso, indicadores, saldo, elegibilidade) vêm da aplicação; formatação visual não altera valor.
- DC-006: `onIntent` comunica consulta ou solicitação; não confirma domínio. Comando usa fluxo DOC-05, revisão/idempotência DOC-06 e confirmação oficial. Arraste, ação por botão, ponteiro único e teclado convergem para a mesma intenção. Seleção e inspeção não atribuem nem movimentam. Nenhuma animação envia comando.
- DC-007: consulta preserva filtros, seleção válida e foco; rotas equivalentes AI-053/054, sem depender de desenho. Tabela/cartão e representação visual usam mesmos IDs, filtros e ações pertinentes. Paginação e virtualização conforme DOC-07/08.
- DC-008: tokens e acessibilidade DOC-08, movimento DOC-09, segurança DOC-03/04 aplicam-se a todas as fichas. Valores e estados operacionais não dependem de cor, posição na tela ou animação.
- DC-009: nomenclatura PascalCase, props camelCase; SVG normalizado, tokens CSS centralizados. Organização lógica `design-system/domain/{objects,structures,information,patterns,vectors}`; módulos de aplicação adaptam projeções. Playground com dados fictícios, sem comandos reais. Estrutura física do repositório, serviços e dependências finais no DOC-11.

## 3. Catálogo e fichas de componentes

Cada linha define identidade, finalidade/contexto, anatomia e entradas específicas, variantes/interação e fonte direta. Herdar §2, §4–8 e critérios §9. As famílias PER mencionadas são referências de consulta, nunca concessão coletiva. ENT refere ao catálogo lógico DOC-06. `VG` refere à geometria §5; `MOT` ao DOC-09; DS-D ao DOC-08 §8. Ações somente na operação concreta autorizada.

| ID / componente / classe | Anatomia e projeção de entrada | Variantes, intenção e restrições | Referências |
|---|---|---|---|
| DC-010 Box / objeto | Placa de identificação completa; etapa, projeto, situação derivada, indicadores, localização e progresso autorizados; `box`, `context`, `indicators`, `progress` | Compacta 64×72 mínimo; operacional 112×112; detalhe fluido. Selecionar/localizar/inspecionar; assumir somente comando separado. Faixa projeto em pendências; VG-01. | ENT-018/030–038; RF-004/005/014/020/022/095/096; PER-094/096; AI-053; DS-D03; MOT-060–062/072/074 |
| DC-011 Document / objeto | Folha, etiqueta completa, resumo de metadados autorizado, etapa, status de atividade, selos, presença, vínculo e localização quando aplicáveis | Compacta/lista/detalhe; abrir drawer, selecionar; sem simular conteúdo PDF; VG-02. Urgência não presume retirada. | ENT-019–025/026–031/038–039; RF-002/006/021/023/027/095/096; PER-095; DS-D05; MOT-063/079–082 |
| DC-012 Shelf / estrutura | Cabeçalho contexto setor/projeto/letra/etapa, intervalo, ocupação e contagens oficiais; `slots`, `kind`, `page` | Regular/pendências; VG-03; consulta de posições, filtros e paginação §4; sem compactar regular. | ENT-032/033/036; RF-060/061; AI-052; DS-D01; MOT-065 |
| DC-013 ShelfSlot / estrutura | Número da posição, projeção de caixa opcional, disponibilidade e motivo seguro | Vazio/ocupado/atenuado; consultar posição, indicar destino candidato, nunca inferir elegibilidade do vazio; VG-04. | ENT-033/036; RF-060/061; DS-D02; MOT-064/065 |
| DC-014 Workstation / estrutura | Trabalhador, contexto, caixa atribuída, urgentes individuais, progresso e indicadores separados | Própria/resumo autorizado/assistida; VG-05; abrir contexto, não simular login ou equipamento físico; uma caixa regular ativa. | ENT-034/035; RF-015/018/062–065; AI-051; DS-D08; MOT-072/073/088 |
| DC-015 Workbench / composição | Caixa atribuída, lista documental, seleção, progresso, ações individuais/lote e urgentes pertinentes | Bancada vazia/ocupada conforme projeção; VG-05; manter caixa atribuída ao trocar filtro consultivo; concluir não encaminha. | RF-016–019/062; FLO-015–019; DS-D09; MOT-074/075 |
| DC-016 ShipmentTransport / objeto | Caminhão esquemático, direção entrada/saída, resumo autorizado, fato confirmado | VG-06; abrir remessa/devolução; sem veículo cadastrado, GPS ou monitoramento; animação somente conforme MOT. | RF-038/039/045–050; AI-003; DS-D13; MOT-070/084/085 |
| DC-017 BoxInspection / composição | Modal central C11 lg: identidade, contexto, etapa, localização, condições, progresso, lista de documentos, histórico e custódia autorizados | Modal/rota própria; abertura/fechamento metafórico VG-01; ações explícitas; origem conserva ocupação. | AI-053; DS-D04; RF-096; MOT-061/062 |
| DC-018 DocumentDrawer / composição | Drawer direito C12 40rem padrão: identidade, derivados somente leitura, metadados versionados, atividades, histórico, custódia e produção autorizados | Consulta/edição autorizada; rota equivalente; preservar edição não salva; não editar etiqueta/ID GPE/nome PDF diretamente. | ENT-019–028; RF-008/009/087/096; AI-054; DS-D06; MOT-041/063 |
| DC-019 OperationalSeal / informação | Tipo oficial, atividade da condição, causa, contagem e detalhe autorizado | Compacto ícone/nome acessível; operacional rótulo; detalhado causa/momento/histórico. Badge não edita condição. §6. | ENT-030/031; RF-023–026; DS-D07; MOT-033/079/083 |
| DC-020 StageLabel / informação | ID, rótulo, ícone, acento e versão aplicável | Compacto/textual; consulta contextual; não inferir ordem por cor. | ENT-005–008; RF-010–012; DS-D10 |
| DC-021 ProjectSectorLabel / informação | Projeto, setor, composição quando pertinente, acento | Faixa e texto; não cria escopo de autorização. | ENT-002–004; RF-001; DS-D11 |
| DC-022 WorkerIndicators / informação | Disponibilidade, conectividade, ocupação e cadastro independentes | Resumo/detalhe autorizado; não fundir sinais nem inferir produtividade; sem ação por indicador. | RF-063–067; DS-D12; MOT-088 |
| DC-023 OperationalEnvironment / composição | Sete áreas AI-050 com contexto, itens e resumos; estação usa cinco áreas AI-051 | Global/setorial/estação conforme rota e acesso; layout funcional não planta física; navegar para módulos existentes. | RF-094–096; AI-050/051; DS-D14 |
| DC-024 PendingArea / composição | Estantes neutras compartilhadas por setor, caixas, causas, etapa, antiguidade e impedimentos | Grade/lista; ordem inicial de entrada mais antiga, compactação apenas nessa área; retomada autorizada sem FIFO obrigatório. | RF-028/034/037/061; AI-018/052; DS-D14; MOT-076/077 |
| DC-025 UrgentArea / composição | Documentos urgentes, origem, etapa, responsável, presença/retorno, impedimentos e localização autorizada | Setor/estação, lista/cartões; acompanhar, retirar, encaminhar ou retornar conforme comando; sem estante física inventada e sem limite artificial de urgentes. | RF-027–032; AI-019/051; DS-D14/16; MOT-079–081/085 |
| DC-026 ImpedimentDetail / informação interativa | Causas independentes, motivo, origem, resolução, presença e obrigações | Resumo/detalhe; resolver somente ação concreta autorizada; prioridade documental exclusivamente URGENTE, não prioridade de notificação. | ENT-030/031/039; RF-023/029/037; DS-D16; PER-125 |
| DC-027 ShipmentSummary / informação interativa | Remessa, cliente/setor/projeto, recebimentos, conferência, divergências, quantidades por unidade, situação e saldo | Lista/detalhe; recebimento inicial/complementar, conferir, disponibilizar, encerrar/reabrir por comandos distintos; sem anexos; cardinalidade INC-02 pendente. | ENT-014–017/041; RF-038–043/048/049; AI-014; FLO-006–009/041; MOT-070/087 |
| DC-028 CustodyReturn / composição | Materiais, origem de remessa, saldo por unidade, preparação, modalidade, efetivo e histórico | Consulta/preparação/resultado; devolução regular e exceções distintas; confirmação do conjunto indivisível; não tratar retirada como conclusão. | ENT-041–045; RF-044–050; AI-020; FLO-036–042; MOT-082/084/085 |
| DC-029 ActivityProgress / informação interativa | Etapa da versão, atividade, status, tentativas, executor, registrador, páginas quando pertinentes e progresso oficial | Linha/resumo/detalhe; iniciar, concluir, interromper, retomar conforme autorização; não inventar início; lote individualizado. | ENT-026–028; RF-016–022/036/037; FLO-015–018/022/048; MOT-036/075 |
| DC-030 QualityReview / composição | Atividade avaliada, tentativa, motivo, observação, etapa anterior, correção, aceitação e histórico | Avaliar/reprovar/corrigir/reavaliar conforme autorização; preservar reprovação até aceitação; sem retorno distante ou retrabalho em cadeia. | ENT-027–031; RF-033–035; FLO-020/021/027; PER-110–115/258; MOT-078 |
| DC-031 ProductionSummary / informação | Data de referência, setor, projetos, situação, totais de caixas/documentos/páginas válidas e histórico | Resumo/detalhe; quantitativos confirmados históricos, não recalcular pelo cadastro atual; sem estante, selo ou etapa. | DOC-06 §7; RF-052–059; AI-021/071; DS-D15; MOT-086 |
| DC-032 ProductionEligibility / composição | Lista virtual, elegibilidade oficial, reserva, seleção manual, totais e resultado | Filtrar/ordenar/selecionar, reservar/liberar e confirmar conforme autorização; revalidar; não movimentar materiais. Confirmação com fechamento exige PER-150+151. | RF-051–058; FLO-031–034; DS-D15; PER-145–160; MOT-086 |
| DC-033 OperationalMetric / informação | Indicador do catálogo, valor, unidade, período, dimensão, referência e recorte autorizados | Cartão/gráfico/tabela e detalhe autorizado; denominador zero sem valor fictício; não criar métrica, ranking, meta individual ou previsão. | RF-078–086/102; DOC-02 §8; AI-070/072; MOT-050 |
| DC-034 MovementReview / composição | Entidade, origem/destino oficiais, intenção, condição/impacto, motivo quando exigido, resultado e histórico | Prévia/confirmar/rejeitado/incerto/confirmado; composição de diálogo genérico, sem novo processo; §7. | RF-019/044/088–090; FLO-055–057; AI-055/064; MOT-064/072–090 |
| DC-035 FlowVersionView / informação interativa | Versão, etapas ordenadas e dependências oficiais, vigência e impacto | Consulta/configuração autorizada; publicar e migrar separadamente; logística/produção fora do fluxo. | ENT-005–008/040; RF-010–012; AI-034; FLO-003/004 |
| DC-036 MetadataFields / composição | Definições versionadas, valores, opções, obrigatoriedade/condições, derivados e prévia quando prevista | Consulta/edição/configuração autorizada; utilizar campos DS; preservar zero/false, valores históricos e erros por campo; sem execução arbitrária de código. | ENT-009/010/020–025; RF-008/009/087; AI-035/054; FLO-002/012 |
| DC-037 OperationalHistory / informação | Evento confirmado, entidade, instante efetivo/registro, ator/executor quando aplicáveis, origem/destino, causa e valores autorizados | Lista/detalhe; consulta/exportação separadas; não editar evento livremente nem reconstruir fatos pela animação. | RF-071/075/076; AI-024/040; FLO-052/053 |
| DC-038 PermissionScopeEditor / composição | Perfil, ação, escopos independentes, etapa, Herdar/Permitir/Negar, impacto autorizado | Administração; negação prevalece; sem autoelevação, privilégio temporário ou escopo autônomo por projeto; confirmar e auditar. | DOC-04 §3; RF-066–070; AI-032; FLO-046 |
| DC-039 TeamAvailability / composição | Trabalhadores, turno/calendário aplicáveis, atribuições remanescentes, indicadores DC-022 | Equipe/programação autorizada; passagem de turno não interrompe/transfere automaticamente; sem controle de ponto. | RF-063–065/067; AI-050/037; FLO-043–045/047 |

Os 30 componentes são catálogo lógico de composição, não exigência de 30 arquivos ou 30 entidades. Telas administrativas simples, notificações, pesquisa, exportações e autenticação reutilizam componentes genéricos DS e fichas pertinentes; não criar objeto vetorial para cada entidade. Notificações mantêm prioridade própria, leitura e arquivo independentes da resolução. Relatórios mantêm autorização, fórmulas, recortes e quatro níveis de produção definidos em AI-072. Catálogos auxiliares e configurações usam listas/formulários versionados conforme FLO-001–005, sem editor genérico de estados operacionais.

## 4. Organização espacial (DC-040–049)

- DC-040: estante regular = cinco prateleiras de oito posições; n positivo: E=floor((n−1)/40)+1, P=floor(((n−1) mod 40)/8)+1, C=((n−1) mod 8)+1. Usar projeção oficial de localização; fórmula organiza posição virtual, não comprova presença física. Preservar lacunas; n=40 → E1/P5/C8; n=41 → E2/P1/C1. Não criar posição adicional por tamanho da caixa.
- DC-041: cabeçalho identifica contexto e intervalo; estante totalmente vazia oculta inicialmente com opção de mostrar. Paginação 1/2/4/8/Todas, inicial 2. Filtro atenua decoração dos não correspondentes por padrão, com opção de ocultar mantendo posições e identificação conforme DS. Não renumerar nem transformar resultado oculto em vaga. Listas/cartões 10/20/50/100/Todos.
- DC-042: pendências neutras, faixa de projeto na caixa, estantes de 40 posições, compactação exclusivamente nessa área e ordem inicial mais antiga. Compactação não inventa deslocamento físico. Estantes regulares de origem/destino na estação mantêm correspondência numérica. Renumeração confirmada segue PC-01.15, inclusive reorganização física expressa quando necessária.
- DC-043: ambiente setorial contém Recebimento e remessas; Estantes operacionais; Estações de trabalho; Pendências; Documentos urgentes; Materiais para devolução; Acompanhamento operacional. Estação contém estante de origem, bancada, estante de destino, pendências e documentos urgentes. Sem nova área física pela composição, sem planta exata ou vigilância de tela. Produção é módulo independente, consulta de elegíveis virtual.
- DC-044: escala responsiva mantém ordem, contexto e numeração; não reduzir alvo/texto para encaixar oito colunas. Grade regular pode rolar internamente, com cabeçalho e posição acessíveis e alternativa lista/tabela. Não quebrar grade em sequência que sugira posição diferente. Em viewport estreito, empilhar regiões de estação e oferecer equivalente de destino; não exigir visibilidade simultânea nem forçar trajetória. Aplicar breakpoints DOC-08 §9.

## 5. Especificação vetorial (VG-01–08)

Geometria proposta definitiva para esta edição após aprovação; coordenadas são unidades de desenho, não dimensões físicas. Vista frontal 2D, sem perspectiva isométrica, sem texturas ou sombras internas decorativas. SVG `viewBox` indicado, `preserveAspectRatio="xMidYMid meet"`, preenchimento por tokens, contorno com `vector-effect="non-scaling-stroke"` 1 CSS px (limite essencial outline; foco externo DS). Não usar SVG como único controle; texto HTML sobre placa ou adjacente, tamanho DS independente da escala. Toda geometria abaixo é reproduzível por primitivas SVG; listas de pontos estão na ordem de desenho. `rect(x,y,w,h,rx)` e `path(d)` usam sintaxe SVG; sem valores de cor próprios. Camadas: estrutura/fundo → objeto → placa → indicadores HTML → foco/seleção; réplica decorativa em camada MOT, fora da árvore acessível. Sem IDs SVG globais compartilhados; recursos locais com IDs únicos se usados.

### VG-01 — Caixa (DC-010/017)

`viewBox="0 0 112 112"`. Corpo frontal `rect(8,24,96,80,4)` preenchido pelo acento de etapa oficial; contorno outline. Tampa fechada `path M6 24 L6 16 Q6 12 10 12 H102 Q106 12 106 16 V24 Z`, mesmo acento, contorno outline; linha de junção `M8 24 H104`. Placa neutra `rect(16,40,80,40,4)` surface/on-surface; faixa de projeto em pendências `rect(8,84,96,8,0)` acento projeto; não substitui cor predominante de etapa. Sem atribuir cores reais sem configuração. Tampa aberta (somente réplica de inspeção) `M6 24 L14 4 H98 L106 24 Z`; área interior neutra `rect(10,26,92,12,0)` sobre corpo, sem conteúdo documental inventado. Interpolar pontos correspondentes da tampa ou alternar as duas formas na fase MOT-061/062; sem 3D. Centro do corpo (56,64) = âncora visual intrínseca; região da tampa (6,4–106,24) = referência de abertura, não alvo de ação. Placa pode crescer fora do SVG em HTML para identificador longo; nunca cortar identificação sem equivalente visível/acessível. Área interativa = tile completo (botão de inspeção); ações contextuais irmãs, sem controles aninhados. Tamanho mínimo e variantes DS-D03.

### VG-02 — Documento (DC-011)

`viewBox="0 0 80 100"`. Folha `M12 4 H50 L68 22 V96 H12 Z`, surface, outline; dobra `M50 4 V22 H68`, surface-container-high, outline. Sem texto fictício, linhas simulando conteúdo ou miniatura PDF. Placa HTML abaixo ou ao lado, etiqueta completa; selos adjacentes sem cobrir a folha/identidade. Âncora (40,50); região de referência caixa delimitadora (12,4,56,92). Tile semântico de inspeção; alternativa linha de tabela. Ícone compacto pode usar Material Symbols `description` em vez do SVG, sem perder identidade.

### VG-03 — Estante (DC-012)

Geometria de grade parametrizada em unidades CSS lógicas: `slotW >= 64`, `slotH >= 72`, `gap = space-2`, `padding = space-3`; W=2padding+8slotW+7gap; H=2padding+5slotH+4gap. Grade de cinco linhas e oito colunas, cabeçalho HTML externo. Coordenadas do slot p,c: x=padding+(c−1)(slotW+gap), y=padding+(p−1)(slotH+gap). Estrutura SVG de fundo `rect(0,0,W,H,4)` surface-container-low, outline; montantes `rect(0,0,4,H,0)` e `rect(W−4,0,4,H,0)`; cinco travessas horizontais `rect(4,y+slotH,W−8,4,0)` para cada linha, usando acento projeto (regular), outline/neutral (pendências). Travessas não representam capacidade adicional. Grade HTML sobre estrutura, alinhada pelas mesmas variáveis, não 40 botões SVG. Cabeçalho/contagens não entram em escala vetorial. Âncora de cada posição = centro do tile medido, não coordenada persistida. Se texto exige mais espaço, aumentar slot/grade ou separar legenda, nunca reduzir a quantidade de posições.

### VG-04 — Posição (DC-013)

`viewBox="0 0 64 72"`. Fundo `rect(1,1,62,70,4)` surface, outline; vazio usa contorno tracejado `stroke-dasharray="4 4"` e rótulo textual Vazia quando confirmado; ocupado usa representação VG-01 no tile, sem símbolo de vaga. Número de posição em HTML adjacente; disponibilidade distinta. Centro (32,36). Destaque de destino candidato usa contorno selected-border e texto; foco independente. Não criar botão de movimentar por clicar em vazio sem fluxo aplicável.

### VG-05 — Bancada e estação (DC-014/015)

`viewBox="0 0 240 128"` para símbolo de bancada: tampo `rect(8,28,224,12,4)` surface-container-high, outline; pernas `rect(20,40,8,76,0)` e `rect(212,40,8,76,0)` outline; travessa `rect(28,104,184,4,0)` outline. Símbolo decorativo opcional, não representa mesa atribuída; estação é pessoa/contexto. Região de apoio de objeto em composição HTML acima do tampo, âncora local central no tile da caixa atribuída, ou centro da região de destino vazia quando aplicável. Não sobrepor SVG à lista de documentos. Nome, contexto e indicadores em HTML; nenhum scanner animado ou avatar de vigilância. Em modo compacto usar cartão de trabalhador, sem símbolo obrigatório.

### VG-06 — Caminhão (DC-016)

`viewBox="0 0 160 96"`. Perfil lateral orientado para a direita: carroceria `rect(8,12,96,56,4)` surface-container-high, outline; cabine `M104 32 H132 L152 52 V68 H104 Z` surface-container, outline; janela `M112 36 H130 L140 49 H112 Z` surface, outline; chassi `rect(8,68,144,6,2)` outline; rodas `circle(34,76,10)` e `circle(126,76,10)` outline com cubo `circle(cx,76,4)` surface. Para direção visual oposta, espelhar só geometria por `translate(160 0) scale(-1 1)`; rótulos HTML não espelhados. Âncora (80,48), região (8,12,144,74). Identificação Entrada/Saída e situação oficial ao lado; botão abre módulo correspondente. Animação local de recebimento/saída MOT-070/084/085; sem rota real ou viagem contínua.

### VG-07 — Áreas e marcadores

Áreas de urgentes, pendências, produção e devolução não recebem novo objeto físico. Usar superfície/card DS, heading, ícone Material Symbols apropriado, rótulo e contagens oficiais; pendências reutilizam VG-03 e urgentes VG-02. Selos retangulares DS-D07 e indicadores de etapa/projeto são HTML/CSS, não bitmap. Não criar gaveta de arquivamento ou representar produção como estante. Transferência usa réplica do objeto correspondente, nunca seta persistida como fato operacional.

### VG-08 — Contrato de âncoras

`AnchorRef` local: `entityRef?`, `contextKey`, `role` (object/slot/bench/inspection/urgent/receipt/dispatch), referência ao elemento montado. Roles são exclusivamente visuais. Âncora externa = centro do retângulo real do objeto/região (coordenadas viewport CSS px); pontos intrínsecos acima permitem alinhar a réplica, aplicando transformação real do viewBox e letterboxing. Capturar origem antes da atualização de layout quando disponível; medir destino confirmado após renderização, sem atrasar estado oficial. Origem/destino devem ser visíveis, autorizados, na mesma viewport/contexto válido e corresponder à identidade/revisão do fato. Medir novamente após resize/scroll quando aplicável; se inválido, cancelar e usar fallback MOT. Não persistir coordenadas, fabricar ponto fora da tela ou deslocar foco pela réplica. `aria-hidden`, `pointer-events:none`, sem IDs DOM duplicados. Âncora de inspeção é região decorativa do modal, nunca controle de fechamento. Âncora de área virtual não significa localização física.

## 6. Estados e semântica (DC-050–059)

| Dimensão | Representação obrigatória | Restrição |
|---|---|---|
| Atividade | AGUARDANDO, EM EXECUÇÃO, INTERROMPIDO, CONCLUÍDO, REPROVADO; tom/ícone DS §8.1 | Um status por atividade; transições PC-03.01/02/28; não editar status livremente. |
| Caixa | DEVOLVIDA, CONCLUÍDA, EM PENDÊNCIAS, APTA PARA ENCAMINHAMENTO, EM EXECUÇÃO, DISPONÍVEL | Ordem de precedência PC-03.03 apenas para apresentação principal; condições independentes preservadas; caixa não é reprovada. |
| Selos | URGENTE warning/priority_high; PENDENTE warning/schedule; REPROVADO error/error; CANCELADO neutral/block; RETIRADA info/local_shipping | DS §8.2, rótulos explícitos; indicadores derivados na caixa, não reprovação própria; cancelamento conforme alvo. |
| Vínculo, custódia, presença, localização | Campos textuais independentes e contexto, quando autorizados | Ausência física não elimina vínculo; retorno não apaga progresso; posição virtual não prova posição real. |
| Atribuição | Responsável/estação e condição oficial | Seleção, foco, consulta, conexão e turno não atribuem nem liberam. |
| Produção | Situação/quantitativos oficiais, elegibilidade e reserva separados | Não constituem atividade ou selo; não inferir contabilização por conclusão. |
| Interface | repouso, hover, foco, seleção, destaque, arraste preliminar, desabilitado | Tokens DS; combináveis com estado operacional; não persistir como status. |
| Consulta | carregando, disponível, vazio real, nenhum resultado, erro, acesso indisponível | Skeleton estático, texto e aria-busy; não apresentar vazio enquanto aguarda. |
| Comando | intenção, confirmação humana quando exigida, processamento, confirmado, rejeitado, resultado desconhecido | Sucesso somente após confirmação oficial; aceitação de tarefa longa não é conclusão. |
| Sincronização | atual, desatualizado, desconectado, recuperando, conflito | Informar última referência conhecida quando disponível, revalidar antes de mutação; não alterar fato oficial por falha técnica. |

DC-050: combinar dimensões sem sobrescrita por cor, urgência ou seleção. Aplicar os cinco status e seis situações somente aos respectivos objetos. Cancelamento e retirada não são status de atividade. Precedência da caixa é projeção fornecida pela aplicação, não cálculo cromático.

DC-051: selo documental e indicador agregado usam três níveis DS. No compacto, ícone distinguível, contagem autorizada e nome acessível; operacional, todos os rótulos (ou resumo +N com expansão acessível); detalhado, causa/momento/ciclo autorizado. Preservar URGENTE/PENDENTE/REPROVADO compatíveis; resolver apenas causa correspondente. Condições terminais conforme DOC-01. Remoção de URGENTE não resolve ausência física. Não criar prioridade documental independente; prioridade de notificação não é condição do documento.

DC-052: seleção individual/múltipla por ID estável, independente de elegibilidade e situação. Se filtro/paginação ocultar itens selecionados, comunicar alcance e permitir revisar seleção antes de confirmar. Não presumir seleção de todos os resultados por marcar página. Exclusão, perda de autorização ou invalidação real remove seleção afetada e informa sem expor dados protegidos. Não substituir seleção por atribuição.

DC-053: atualização externa preserva edição não salva, foco e filtros válidos; conflito apresenta informação segura e revalidação, sem sobrescrever silenciosamente. Dados desatualizados não autorizam ação. Revogação elimina imediatamente projeções, réplicas e mensagens protegidas. Não aplicar fade a conteúdo proibido.

## 7. Interações, comandos e movimento (DC-060–069)

DC-060: sequência comum: intenção explícita → preparação e validações de apresentação → confirmação exigida pelo FLO → solicitação à camada de aplicação → processamento → projeção confirmada/rejeição/incerteza → feedback. A camada de aplicação valida unidade, identidade, permissão, escopo, etapa, revisão e regras; persistência e publicação são backend. A interface não calcula autorização por perfil, nem usa aparência do alvo como validação. Não oferecer mutação offline. Rejeição mantém estado oficial recuperado; resultado desconhecido requer FLO-057, sem retry automático incompatível. Mesma solicitação usa mesma chave de idempotência; nova ação legítima recebe nova chave conforme DOC-06. Lote segue unidade DOC-05 §10, resultado individual apenas quando independente.

| Contrato | Origem/destino e intenção | Motion System e alternativa |
|---|---|---|
| DC-061 Inspecionar caixa | Tile atual → região de inspeção; não mutação; fechar para origem atual autorizada ou equivalente | MOT-061/062, 350ms; sem origem MOT-040; modal/rota e foco disponíveis sem aguardar efeito. |
| DC-062 Consultar documento | Folha/linha → drawer direito; sem retirada | MOT-041/063, 250ms; rota equivalente, foco restaurado. |
| DC-063 Assumir/redistribuir/encaminhar caixa | Slot/estação atual → bancada/estação/slot confirmado; arraste é prévia; comando explícito | MOT-064,072–074; 500ms só após confirmação de deslocamento; alternativa botão/teclado e texto. |
| DC-064 Pendências e retomada | Caixa → posição confirmada de pendências ou estação; compactação na projeção | MOT-065/076/077; 500ms se âncoras válidas; reprovação sem deslocamento MOT-078. |
| DC-065 Urgência e transferência | Documento → destino individual confirmado/caixa original/caixa compatível; origem histórica preservada | MOT-079–082; selo apenas 150ms; deslocamento 500ms quando confirmado; não mover caixa inteira por urgente fora dela. |
| DC-066 Logística | Caminhão entrada/saída local após fato registrado; preparação sem transporte; correção sem trajeto fictício | MOT-070/084/085/087; 350ms entrada/saída; alternativa textual com quantidades e contexto. |
| DC-067 Atividades, CQ e condições | Atualizar atividade, tentativa, selo, causas, páginas; sem deslocamento se localização não mudou | MOT-075/078/079/083; 150ms, sem progresso fictício; último documento não encaminha caixa. |
| DC-068 Produção e demais informações | Seleção virtual e atualização oficial; sem transporte | MOT-086/089; 150ms ou imediato; resultado disponível sem efeito. |
| DC-069 Atualização externa | Nova projeção autorizada, sem comando local | MOT-090; 150ms ou 0, realce discreto; não reencenar trajetória histórica. |

Aplicar aliases, curvas, fases e orçamento total DOC-09 §§3–4/7–9, sem redefinir tokens. Modos padrão/reduzido/desativado: reduzido elimina deslocamento, escala, rotação e loops, admite decoração local até 150ms; desativado 0ms. Informação e operação equivalentes em todos. Um efeito espacial por entidade/contexto; correlação oficial de resposta e SSE deduplica; sem correlação reconciliar projeção e evitar repetir estado igual. Revisão mais atual cancela efeito obsoleto; não ordenar commits por ID de evento. Interromper efeito ao desmontar, mudar rota/contexto/filtro/preferência, perder âncora ou autorização; limpar recursos e clones. Interrupção visual não cancela transação. Sem âncora válida, atualizar texto e estado local; sem scroll forçado. R: até três efeitos espaciais detalhados por viewport, excedentes degradam sem fila. Não esperar transitionend para acesso, foco ou confirmação.

## 8. Segurança, acessibilidade e desempenho (DC-070–079)

- DC-070: aplicar DOC-04 por ação e contexto; PER-094/095 permitem consulta conforme condições, não PER-096 de atribuição. PER-117/118 são distintas de PER-119/123; PER-125 não substitui confirmação de retorno ou aceitação de correção; PER-160 não concede módulo de produção. Ações administrativas não conferem acesso operacional. Não revelar motivo, existência, contagem, nome ou destino não autorizado. Backend revalida todas as ações e eventos, inclusive rotas diretas.
- DC-071: nomes acessíveis incluem tipo, identificação e contexto necessário; posição identifica número, ocupação e disponibilidade sem depender de desenho. SVG decorativo aria-hidden; botões/links HTML com rótulo, grupos semânticos e ordem lógica. Seleção exposta por checkbox ou semântica adequada ao widget, sem múltiplos controles aninhados. Grades preferem listas/grupos com controles nativos; se padrão grid interativo adotado, implementar teclado e foco completos. Tab/Shift+Tab, Enter/Space, setas conforme widget, Escape; sem atalhos próprios. Não exigir hover/arraste.
- DC-072: alvo principal 44×44 CSS px; compactos conforme DOC-08 §10, incluindo critério 2.5.8 e alternativa acessível. Contraste 4,5:1 comum e 3:1 texto grande/elementos essenciais conforme critérios; validar ambos temas, acentos reais, forced-colors e camadas. Não usar opacidade sobre texto essencial. Zoom/texto 200%, escala interna 100–150%; refluxo e alternativa tabular. Identificadores sem truncamento como única leitura. Foco visível, não encoberto, restauração de origem válida ou equivalente. Regiões live polite para resultados relevantes, assertive só urgência efetiva; não anunciar frames ou cada item em lote. Objetivo WCAG 2.2 AA, não certificação.
- DC-073: Desktop First responsivo conforme DS §9, manter ordem lógica de regiões e equivalência de operações; drawer direito e modal cabem na viewport. Não fixar dimensão de texto por SVG. Grade preserva geometria lógica sob scroll e zoom; sem depender de trajetória espacial para operar. Gráficos têm tabela equivalente.
- DC-074: paginação servidor, carregamento progressivo e virtualização conforme RNF-025; Todos/Todas sem truncamento ou renderização indiscriminada. Reusar definições vetoriais locais seguras, sem duplicar árvores ocultas; chaves estáveis por entidade/contexto, não índice de lista. Medir âncoras apenas montadas e visíveis, agrupar leituras antes de escritas; limpar listeners, referências e efeitos em desmontagem. Não introduzir Canvas/3D ou biblioteca obrigatória. Aplicar limites DOC-09; metas RNF-018–023 são preliminares e não incluem espera decorativa artificial. Dimensionamento real pendente.

## 9. Critérios de aceitação

Critérios documentais: todas as fichas têm ID, finalidade, entradas, variantes, restrições e fontes; VG define geometria e pontos de referência; catálogo cobre DS-D01–16 e áreas AI; estados não criam enumeração persistida; decisões e pendências explícitas. Critérios práticos abaixo são casos a implementar/testar, não resultados executados.

| ID | Cenário / resultado exigido | Base |
|---|---|---|
| CT-DC-01 | F001/F040/F041/F1000 e lacunas: posição regular correta, filtro sem renumeração, página inicial 2, pendências compactam apenas área própria. | DC-012/013/040–042; RF-060/061 |
| CT-DC-02 | Caixa com etiqueta longa, temas e zoom: placa legível, alvo acessível, faixa de projeto e cor de etapa não confundidas. | VG-01; DS §2/10 |
| CT-DC-03 | Inspecionar/fechar caixa ou documento por mouse/teclado/rota: nenhum efeito de domínio, foco restaurado; origem ausente usa fallback. | DC-061/062; MOT-061–063 |
| CT-DC-04 | Selecionar/arrastar e cancelar: não atribui, não move, não gera evento de negócio; botão/teclado equivalentes. | DC-052/063; MOT-064 |
| CT-DC-05 | Duas sessões assumem a mesma caixa: apenas resultado autorizado confirmado aparece, concorrência tratada; segunda caixa regular incompatível não assumida. | RF-014/015/090; DOC-06 §5 |
| CT-DC-06 | Último documento concluído: progresso atualizado, caixa permanece na localização até encaminhamento explícito confirmado. | RN-071–075; DC-015/063 |
| CT-DC-07 | Conclusão direta não inventa início; interrompido exige retomada; lote respeita unidade e resultados oficiais. | RF-016/017/021/036; DOC-05 §10 |
| CT-DC-08 | Múltiplos selos e causas: manter todos; remover urgência não retorna documento; caixa não é reprovada; reprovação persiste até aceitação. | DC-019/026/030/051 |
| CT-DC-09 | Transferência compatível preserva etiqueta/origem; retirada e cancelamento não viram conclusão; correção não simula novo recebimento. | RF-009/024/044/047/050 |
| CT-DC-10 | Recebimento com geração de identificador falha: fato registrado preservado; quantidades desconhecidas distintas de zero; divergência não bloqueia genericamente. | DC-027; MOT-070/087 |
| CT-DC-11 | Preparar devolução não move; confirmação atômica mostra saldo oficial; saída excepcional não conclui etapas. | DC-028; FLO-037–042 |
| CT-DC-12 | Produção: seleção/reserva sem movimento; revalidação, confirmação e fechamento conforme permissões; histórico mantém quantitativos, sem etapa/selo. | DC-031/032; PER-150/151 |
| CT-DC-13 | Revogar acesso durante animação ou consulta: conteúdo e clones removidos imediatamente, sem deslocar atribuição; requisição direta não autorizada negada. | DC-053/070; RNF-004/007/035 |
| CT-DC-14 | Perda de resposta antes/depois do commit: estado incerto, reconciliação, sem sucesso fictício/repetição incompatível. | DC-060; FLO-057; RNF-032/033/037 |
| CT-DC-15 | HTTP+SSE correlacionados: um efeito; revisão nova cancela obsoleto; formulário dirty não sobrescrito; reconexão não reencena histórico. | DC-069; MOT §9 |
| CT-DC-16 | Mudança de tamanho, preferência ou rota durante efeito: limpeza de recursos e alternativa estática, sem cancelar comando. | VG-08; MOT §9/10 |
| CT-DC-17 | Testar formas VG em temas, escala e forced-colors; alinhamento de centro e tampa; ausência de âncora degrada sem trajetória. | VG-01–08 |
| CT-DC-18 | Leitor de tela, teclado, zoom, alvos e contraste: operar sem arraste, cor ou movimento; gráficos com tabela. | DC-071–073 |
| CT-DC-19 | Grandes volumes e Todos/Todas: totais oficiais completos, renderização limitada e sem cascata de efeitos; medir P95 e custo real. | DC-074; RNF-018–028 |
| CT-DC-20 | Indicadores, conectividade e histórico: sem rankings, vigilância, previsão ou alteração por desenho; recortes autorizados. | DC-022/033/037/039 |
| CT-DC-21 | Metadados versionados: zero/false válidos, campo gerado não editável, correção segue regra de etiqueta; conflito preserva entrada. | DC-018/036; RF-008/009/087 |
| CT-DC-22 | Perfis e escopos: negar individual prevalece; administração não confere acesso operacional; não criar escopo por projeto. | DC-038/070; DOC-04 §3 |

## 10. Decisões complementares aprovadas

| ID | Decisão técnica aprovada | Limite |
|---|---|---|
| DC-A01 | Catálogo DC-010–039, classificação e composição lógica. | Não cria entidades, rotas, permissões ou processos. |
| DC-A02 | Geometrias VG-01–07, vista frontal da caixa, folha, estante, posição e bancada; caminhão lateral; unidades normalizadas e tokens. | Nova especificação vetorial, não reprodução certificada do legado. Dimensões não físicas. |
| DC-A03 | Âncoras VG-08, contratos tipados e identidade serializada sem perda. | Contrato local de apresentação, não API ou esquema de banco. |
| DC-A04 | Composição responsiva de grade, alternativa equivalente e tratamento de seleção oculta. | Preserva numeração, ações e regras existentes. |
| DC-A05 | Critérios CT-DC e organização lógica de componentes/recursos. | Testes e organização física final dependem da implementação/DOC-11. |

## 11. Pendências, limitações e harmonização

- DC-P01: especificação vetorial e âncoras entregues documentalmente em VG-01–08; com a aprovação, a parcela de desenho atribuída pelo MOT-P02 ao DOC-10 fica atendida no nível de especificação. Fidelidade histórica, inspeção visual renderizada, contraste e comportamento real continuam pendentes. Protótipos, código legado e PDFs históricos integrais não fornecidos. Não declarar MOT-P02 integralmente encerrada.
- DC-P02: validar CT-DC/CT-MOT, DS-P01 e MOT-P01 em implementação, incluindo acessibilidade, responsividade, usabilidade, desempenho e concorrência. Nenhum teste prático executado.
- DC-P03: preservar DS-P02 (cores/ícones reais e legado), DS-P03 (sem nova prioridade documental), DS-P04/MOT-P03 (dependências e serviços, cursores SSE no DOC-11), DS-P05/06, MOT-P04, AI-P01–03, LD-01–08, L05-01–06 e DOC-14 §12.2. A especificação visual não encerra pendências operacionais ou de segurança.
- DC-P04: INC-01 (DOC-04 oficial 1.0 informado pelo DOC-06 versus emissão 1.1 no histórico DOC-05); situação oficial das reestruturações v2.0 a confirmar. INC-02 (remessa/recebimento singular no modelo versus múltiplos recebimentos no processo): projeção DC-027 admite múltiplos, sem definir cardinalidade de persistência; bloquear implementação relacional afetada até solução. Preservar Q02A, Q06A/P-RN-041, Q09A, Q12A, Q15A/B, Q16A, Q17D conforme DOC-06 §14; não preencher fórmulas, limites ou exceções ausentes.

| Documento | Harmonização a registrar |
|---|---|
| DOC-00 | Referenciar DOC-10 como fonte de componentes/representações, mantendo princípios e dimensões independentes. |
| DOC-08 | Referenciar fichas DC e VG como detalhamento de DS-D01–16, sem alterar tokens. |
| DOC-09 | Registrar especificação vetorial e âncoras entregues; manter limitações históricas/práticas de MOT-P02. |
| DOC-14 | Incorporar DC-A01–05 aprovadas expressamente, DC-P01–04 e referências; preservar decisões anteriores. |
| DOC-06/07 | Nenhuma alteração normativa nova identificada; INC-01/02 já registradas, manter dependências. |
| DOC-11 | Consumir contratos de apresentação, integração/autorização, identidade, eventos, movimento e organização lógica; definir serviços, dependências e arquitetura técnica sem mudar domínio. |
| Documentação de testes | Incorporar CT-DC-01–22 em conjunto com CT-MOT e critérios DS/RNF. |

Nenhum documento anterior modificado. Emissão oficial autorizada pela aprovação expressa de 18/12/2026. Não foi identificado impedimento novo à aprovação do contrato documental; implementação afetada por pendências anteriores permanece condicionada.

## 12. Auditoria documental dirigida

Fontes consideradas: DOC-00 (fundamentos, entidades, ambiente, fluxo, selos e limites); DOC-01 (identidade, consulta, atribuição, transições e impedimentos); DOC-02 (catálogo funcional, indicadores e critérios); DOC-03 (segurança, confirmação, concorrência, desempenho, acessibilidade); DOC-04 (ações e condições); DOC-05 (procedimentos e unidades); DOC-06 (entidades, tipos, projeções, histórico e revisão); DOC-07 (rotas, áreas, grade, inspeção e alternativas); DOC-08 (tokens e DS-D01–16); DOC-09 (contratos MOT, âncoras e modos); DOC-14 (decisões, precedência e limitações); registros de emissão 07–09 (vigência e harmonizações).

Conferência dirigida: cobertura das 16 famílias DS-D e dos objetos/áreas requeridos; geometria paramétrica e âncoras; separação seleção/atribuição, etapa/localização/custódia/produção; cinco status, seis situações e cinco selos; confirmação, incerteza e concorrência; preservação de limites de autorização; ausência de novos estados, entidade veículo, prioridade documental independente, estante de produção ou movimentação automática. Referências agrupadas indicam incidência contextual, não certificação de associação individual. A auditoria não comprova conformidade visual renderizada, testes de aplicação, acessibilidade, desempenho ou recuperação integral das decisões históricas. Não constitui homologação técnica ou certificação semântica integral.


---

# SROD — Registro de emissão e harmonização do DOC-10

**Data:** 18/12/2026 | **Aprovação expressa:** “Documento aprovado”.

- DOC-10 v1.0 oficial; destino `docs/SROD-DOC-10.md`. Conteúdo normativo preservado; ajustes exclusivamente editoriais de situação e vigência.
- DOC-14: incorporar DC-A01–05 aprovadas (catálogo e composição; geometrias VG-01–07; âncoras VG-08 e contratos tipados; responsividade e seleção; organização lógica e critérios CT-DC), conforme DOC-10 §10. Registrar DC-P01–04 conforme §11.
- DOC-00: referenciar DOC-10 como fonte normativa de componentes e representações.
- DOC-08: referenciar fichas DC e VG como detalhamento de DS-D01–16, sem alterar tokens.
- DOC-09: registrar atendimento documental da parcela vetorial e de âncoras de MOT-P02; preservar limitações históricas e práticas. Não declarar encerramento integral.
- DOC-06/07: nenhuma alteração normativa nova identificada; preservar INC-01/02.
- DOC-11 — Arquitetura Técnica: consumir contratos de apresentação, integração, autorização, identidade, eventos, movimento e organização lógica; consolidar serviços, dependências e cursores SSE sem alterar o domínio.
- Documentação de testes: incorporar CT-DC-01–22, CT-MOT e critérios DS/RNF.

## Pendências e limites

Preservar DC-P01–04, DS-P01–06, MOT-P01–04, AI-P01–03, LD-01–08, L05-01–06, DOC-14 §12.2, INC-01/02 e Q02A, Q06A/P-RN-041, Q09A, Q12A, Q15A/B, Q16A e Q17D, conforme DOC-10 §11. Fidelidade histórica e validação prática das geometrias, acessibilidade, responsividade, desempenho e concorrência permanecem pendentes. A cardinalidade remessa/recebimentos condiciona a implementação relacional afetada. DOC-00–05 e DOC-14 v2.0 permanecem com situação oficial a confirmar conforme seus cabeçalhos.

Nenhum documento anterior foi modificado. A aprovação encerra a etapa documental DOC-10, não constitui homologação técnica, certificação semântica integral ou autorização de implantação. A próxima etapa é DOC-11.
