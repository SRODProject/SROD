# SROD-DOC-09 — Sistema de Movimento (Motion System)

**Versão:** 1.0 | **Data:** 18/12/2026 | **Situação:** aprovado documentalmente — oficial | **Destino:** `docs/SROD-DOC-09.md`

## 1. Autoridade e finalidade

Especificação normativa de movimento do Design System SROD. Aplicar conjuntamente DOC-00–05 e DOC-14 v2.0 fornecidos, DOC-06–08 v1.0 e registros de emissão de DOC-07/08. Os arquivos v2.0 ainda apresentam cabeçalho de reestruturação para aprovação; não presumir sua emissão oficial. Prevalecem decisões expressas no próprio escopo. Movimento não cria operação, localização, estado, permissão, evento de negócio ou evidência de deslocamento físico. As condições de cada comando pertencem aos DOC-01/02/04/05; persistência ao DOC-06; navegação ao DOC-07; componentes ao DOC-08.

O = obrigatório; R = recomendado, desvio fundamentado; C = personalizável nos limites aprovados. Salvo marcação R/C, os contratos são O. Identificadores MOT são estáveis e não reutilizáveis. Valores complementares desta edição são decisões técnicas aprovadas conjuntamente, não transcrições de decisões antigas.

## 2. Fundamentos (MOT-001–005)

| ID | Princípio | Aplicação normativa |
|---|---|---|
| MOT-001 | Continuidade | Preservar identidade visual do objeto, origem/destino, contexto, foco e posição de leitura quando válidos. Não simular trajetos fora do contexto visível. |
| MOT-002 | Contextualização | Animar somente mudanças relevantes de interface ou fatos confirmados. A amplitude deve corresponder ao impacto; operações repetitivas recebem resposta breve. |
| MOT-003 | Confirmação | Distinguir intenção, processamento, resultado confirmado, rejeição e incerteza. Nunca usar término de animação como confirmação de negócio. |
| MOT-004 | Eficiência | A informação e a próxima ação segura devem estar disponíveis sem aguardar efeitos decorativos. Não criar introduções, pausas artificiais, celebrações ou animações em cascata de grandes conjuntos. |
| MOT-005 | Acessibilidade | Informação persistente em texto/semântica; alternativas sem arraste e sem movimento; respeitar preferências e não roubar foco. |

Hierarquia: feedback imediato de controle; transição contextual de painel; movimento operacional confirmado de objeto; atualização externa discreta. Em conflito, segurança, informação, acessibilidade e capacidade de operar prevalecem sobre continuidade estética. Sem sons, gamificação, ranking, flashes, parallax, saltos, elasticidade exagerada ou movimento ornamental contínuo. Não simular equipamento trabalhando, presença pessoal ou progresso físico não observado. A decisão de não animar não muda o resultado apresentado.

## 3. Tokens e resolução de movimento (MOT-010–019)

CSS custom properties centralizadas; aliases semânticos e de componentes referenciam os primitivos. Aplicar a escala aprovada em DOC-00 §20 e DOC-14 14.17, confirmada pelo DOC-08 §3. A escala histórica de globals.css 0/100/150/200/300/500 ms não prevalece; substituir referências legadas por finalidade, não arredondar indiscriminadamente.

| Token primitivo (prefixo `--motion-`) | Valor | Finalidade |
|---|---|---|
| duration-none | 0ms | imediato/desativado |
| duration-fast | 150ms | microinteração, seleção, atualização externa |
| duration-normal | 250ms | painéis e transições comuns |
| duration-context | 350ms | inspeção de caixa e mudança contextual |
| duration-transfer | 500ms | deslocamento operacional contextual |
| ease-enter | ease-out (0,0,.58,1) | entrada |
| ease-exit | ease-in (.42,0,1,1) | saída |
| ease-move | ease-in-out (.42,0,.58,1) | deslocamento/reversão |
| ease-linear | linear | progresso medido/indicador indeterminado |
| distance-none / xs / sm / md | 0 / 4 / 8 / 16px | deslocamentos locais |
| scale-rest / enter / pressed | 1 / .98 / .98 | superfície decorativa, nunca reduzir alvo |
| opacity-hidden / visible | 0 / 1 | entrada/saída de camada decorativa |
| delay-none | 0ms | nenhuma espera artificial |
| stagger-none | 0ms | itens simultâneos, sem cascata |

Curvas CSS são complementação técnica das curvas aprovadas. Distâncias locais referenciam `space-0/1/2/4` do DOC-08; deslocamentos de objetos compartilhados e drawer são calculados pela geometria real, não pela escala local. Opacidade de estado, cores, contraste, sombras e camadas continuam no DOC-08; nunca aplicar fade ao texto essencial a ponto de impedir leitura. Não animar tema global.

Aliases semânticos: `--motion-micro`=fast; `--motion-panel`=normal; `--motion-inspect`=context; `--motion-operational`=transfer; `--motion-external`=fast; `--motion-reject`=fast. Tokens de componente, se necessários, apontam a esses aliases. Tempo total máximo de uma transição finita por ação: 500ms, incluindo fases; entradas e saídas simultâneas compartilham o mesmo orçamento. Espera de rede, duração de mensagens e progresso real não são duração de transição. Indicador indeterminado pode repetir um ciclo linear de 500ms durante espera, apenas em modo padrão; sem aumento de velocidade ou pulso de luminância. Tooltip e outros tempos de permanência seguem interação do componente, não são delays de animação.

Sequências compostas usam frações do mesmo tempo: início 0%, fase intermediária até 60%, estabilização até 100%; não encadear 350+500ms para uma mesma ação. Nenhuma fase condiciona o envio de comando ou sua confirmação. Entrada e saída usam curvas respectivas; deslocamento compartilhado usa ease-move.

## 4. Preferências e regras comuns de contratos

### 4.1 Modos (MOT-020)

C: padrão, reduzido, desativado. Escolha explícita aplicável do usuário prevalece; na ausência dela, `prefers-reduced-motion: reduce` resolve para reduzido, caso contrário padrão. Ajuste local explícito de dispositivo, quando previsto, prevalece naquele dispositivo sobre preferência sincronizada; não inventar uma quarta opção. Restaurar preferência remove override pertinente e recalcula. Aplicar antes da primeira pintura quando possível, acompanhar mudanças do sistema sem escolha explícita e aplicar alteração durante animação imediatamente. PER-199/201 e RF-097/099 regem persistência/restauração; preferência não altera operação.

| Modo | Resolução |
|---|---|
| Padrão (P) | Usar contratos e tokens; degradação por contexto/desempenho permitida. |
| Reduzido (Rz) | Remover translação, escala, rotação, vibração, deslocamento compartilhado, scroll suave e loops; somente mudança local de decoração/cor ou opacidade não essencial até 150ms; texto e semântica imediatos. |
| Desativado (D) | Todas as transições/loops não essenciais em 0ms, sem scroll suave; estado final e feedback estático imediato. |

Nenhum modo remove progresso textual, rótulo, informação de erro, confirmação, seleção, notificação essencial ou operação. Sem animação contínua em fundos; indicador de espera estático com texto nos modos Rz/D. Não suprimir foco visível nem atrasar exposição de informação acessível. Movimento reduzido não significa encurtar um trajeto longo mantendo sua velocidade.

### 4.2 Herança obrigatória dos contratos (MOT-021)

As tabelas §§5–7 especificam gatilho, finalidade, origem/estado inicial, destino/estado final, sequência e tokens. As regras seguintes integram cada linha, dispensando repetição:

- **V (visual/consulta):** pré-condição = controle disponível, dados autorizados e contexto válido. Sem confirmação de mutação; consulta remota segue estado real de carregamento/erro. Falha mantém contexto seguro e apresenta erro, sem fingir resultado. Cancelável/reversível visualmente, respeitando edição não salva e diálogo crítico. Aceitação: não altera domínio, foco e informação coerentes.
- **C (comando):** pré-condição = intenção explícita e condições do processo concreto, revalidadas no servidor; sequência comum §8. O movimento final exige confirmação oficial, não resposta HTTP isolada. Falha/rejeição/incerteza e concorrência conforme §§8–9. Interromper efeito não cancela comando. Aceitação: uma única representação do efeito oficial, sem inventar transição; origem/destino confirmados coincidem com projeções autorizadas. A linha nunca autoriza operação adicional.
- **E (externo):** pré-condição = evento autorizado e projeção oficial atualizada; §9. Não há comando local. Falha de recuperação mantém indicação de dados não atualizados, não anima fato incerto. Interrompível; aceitação: convergência sem roubar foco ou sobrescrever edição.
- **Modos:** toda linha usa §4.1, inclusive falhas, entrada/saída, progresso e operações em lote. Em Rz, substituir trajetos por atualização estática imediata e destaque decorativo local até 150ms; D elimina também destaque animado. Nenhum contrato depende de evento `transitionend` para finalizar lógica, liberar acesso ou mover foco.

Abreviações de tokens nas tabelas: F=150ms, N=250ms, X=350ms, T=500ms, Z=0ms; EN=enter, EX=exit, MV=move, LN=linear. Durações são limites nominais, não atrasos obrigatórios.

## 5. Microinterações — catálogo normativo

| MOT | Componente/finalidade | Gatilho e sequência inicial → final | Classe / tokens | Aceitação específica |
|---|---|---|---|---|
| 030 | Botões, ícones, grupo DS-B01–03 | hover/press/soltar: camada de estado muda; escala .98 opcional só ícone decorativo; clique comunica intenção | V; F EN/EX | alvo e largura constantes; disabled não reage como ação |
| 031 | Campos e seletores DS §5 | foco/entrada/validação: borda e ajuda mudam; foco imediato; texto digitado sem animação | V; F para borda decorativa, Z foco/texto | valor preservado; erro associado e legível |
| 032 | Checkbox, radio, switch | seleção: marca/indicador muda, switch percorre trilho real; estado semântico imediato | V; F MV | sem trocar controle nativo por desenho inacessível; não usar switch para operação crítica |
| 033 | Seleção, chips, badges | selecionar/remover seleção: fundo/contorno e marca mudam; selo oficial só muda com projeção confirmada | V/C conforme ação; F EN | seleção não executa; selos coexistentes preservados |
| 034 | Foco e localização | foco por teclado ou navegação: anel imediato; localizar objeto autorizado, rolar somente se necessário, destaque local | V; Z foco, F EN destaque | foco não fica oculto; sem scroll automático em atualização externa |
| 035 | Loading, skeleton | solicitação → rótulo ocupado e espaço reservado; resultado → substituir conteúdo; skeleton estático por padrão técnico | V/C; Z estado, F decoração; LN para loop permitido | sem percentagem fictícia; largura do botão estável; aria-busy localizado |
| 036 | Progresso | quantidade confirmada nova → atualizar texto/semântica; interpolar somente preenchimento decorativo entre valores conhecidos | C/E; F LN | sem extrapolar, sem contagem animada de números, sem 100% antes do fato |
| 037 | Confirmação de resultado | confirmação oficial → mensagem e ícone/realce local uma vez | C; F EN | sem confete; resultado oficial já utilizável |
| 038 | Erro e rejeição | erro validado → mensagem imediata; contorno decorativo muda; se arraste rejeitado, retornar prévia à origem e discreto deslocamento local de até 4px uma vez | V/C; F MV | sem sacudir página/campo repetidamente; motivo persistente, sem falso sucesso |
| 039 | Alertas, toast, notificações DS-C14–16 | mensagem autorizada chega/é dispensada → texto imediato; camada local entra/sai até 8px | V/C/E; F EN/EX | sem som; toast informativo/sucesso 5s, pausa foco/hover; erro/incerteza conforme DS-C15; notificação não resolve evento |

## 6. Transições de interface — catálogo normativo

| MOT | Componente/finalidade | Gatilho e sequência inicial → final | Classe / tokens | Aceitação específica |
|---|---|---|---|---|
| 040 | Modal/dialog C11 | abrir: scrim e painel central, decoração .98→1; fechar: inverso; sem deslocar página | V; N EN/EX | fundo inerte quando modal; foco inicial seguro e retorno à origem/equivalente |
| 041 | Drawer C12/D06 | abrir documento: painel entra da direita pela largura real, scrim se modal; fechar inverso | V; N EN/EX | drawer direito, largura DS; edição não salva protegida; rota equivalente |
| 042 | Menu/dropdown C08, popover C13 | abrir ancorado ao trigger, até 4px de ajuste; fechar inverso | V; F EN/EX | reposicionamento sem animação longa; Escape e foco conforme DS |
| 043 | Tooltip | hover/foco permitido → auxílio local sem deslocamento; dispensa → remover | V; F EN/EX | não substituir nome acessível; não capturar foco; dispensável |
| 044 | Tabs C07 | mudar aba → indicador e painel autorizado atualizam; sem carrossel lateral | V; F MV | estado/teclado conforme DS; carregamento remoto explícito |
| 045 | Accordion C09 | expandir/recolher → revelar/ocultar seção; decoração acompanha expansão | V; N EN/EX | sem conteúdo focável oculto; altura real, sem max-height arbitrário |
| 046 | Cards/listas/tabelas C01/05/06 | selecionar/filtrar/paginar → resultado oficial por ID; destaque local em itens alterados | V/E; F EN ou Z | não animar cada linha; seleção válida e posição de leitura preservadas |
| 047 | Navegação lateral | recolher/expandir → largura DS 16rem/5rem; em tela pequena abrir camada apropriada | V; N MV | foco e nomes acessíveis preservados; sem transição em cada descendente |
| 048 | Modos visual/cartões/tabela | escolha explícita → nova representação dos mesmos IDs e filtros; destaque no equivalente quando disponível | V; N EN | não simular movimentação física; não perder operações acessíveis |
| 049 | Página/rota | navegação → conteúdo autorizado, título e foco apropriado; decoração local de entrada | V; N EN ou Z | não atrasar navegação por saída; sem slide de página inteira; histórico do navegador preservado |
| 050 | Gráficos/métricas C22/23 | filtro/atualização → valores e alternativa tabular atualizados; destaque local opcional | V/E; F EN | sem contagem progressiva fictícia, sem animação de eixos ou séries extensas |
| 051 | Preferências/tema/densidade | alteração explícita → tokens resolvidos e layout correspondente | V; Z | sem transição global de cores, medidas ou texto; operação intacta |

## 7. Objetos e fluxos operacionais — catálogo normativo

### 7.1 Representação e inspeção

Estantes regulares mantêm grade 5×8, lacunas e posição por número (AI-052); origem/destino da estação mantêm correspondência numérica (AI-051). Somente pendências admitem compactação. Bancada representa atribuição registrada, não equipamento físico; consulta de contexto não remove caixa atribuída. Cor do projeto/etapa e placa identificadora permanecem legíveis conforme DS-D01–D04. Documento é folha identificada, não preview de PDF. Abertura visual não altera localização, atribuição, responsabilidade, custódia, estado, etapa ou histórico operacional.

| MOT | Objeto/finalidade | Gatilho e sequência inicial → final | Classe / tokens | Aceitação específica |
|---|---|---|---|---|
| 060 | Caixa selecionada/localizada | clicar/teclado/pesquisa → contorno e identificação na posição atual | V; F EN | consultar não assumir; posição vazia não implica elegibilidade |
| 061 | Abrir caixa DS-D04/AI-053 | inspeção solicitada: capturar geometria do slot/bancada; réplica visual sai da origem até área central (0–60%); metáfora de abertura e estabilização do modal (60–100%) | V; X MV/EN | uma réplica decorativa, sem simular retirada; origem conserva ocupação e identidade; modal acessível desde abertura |
| 062 | Fechar caixa | fechar inspeção: metáfora de fechamento (0–40%); réplica volta à origem válida (40–100%) | V; X EX/MV | se origem mudou, usar localização atual autorizada visível; se indisponível, fechar sem trajeto e retornar foco equivalente; nunca voltar a posição obsoleta como fato |
| 063 | Consultar documento | selecionar folha/linha → drawer direito MOT-041; fechar → controle de origem | V; N EN/EX | não retirar documento fisicamente nem alterar atividade |
| 064 | Arraste preliminar | iniciar gesto autorizado → prévia decorativa acompanha ponteiro; realçar destinos candidatos; soltar → confirmação/validação; cancelar → descartar prévia | V até comando; Z acompanhamento, F MV retorno | original permanece registrado; botão/teclado/ponteiro único executam mesmo comando; destino candidato não garante autorização |
| 065 | Reorganização virtual | filtros/numeração/pendências → recalcular projeção; destacar posição atual e, apenas em pendências, compactar visualmente | V/C/E; F MV ou Z | alteração de número confirmada e reorganização física expressa quando exigida (PC-01.15); sem compactar regular, sem evento físico por reordenação visual |

Na inspeção, usar overlay decorativo não focalizável, `aria-hidden`, sem duplicar IDs DOM. A origem pode manter placa/contorno com indicação de inspeção, nunca aparentar vaga operacional. Modal contém dados reais desde que disponíveis; skeleton quando consulta ainda não respondeu. A metáfora de abertura pode usar aba/tampa SVG 2D com transformação local; não requer 3D nem acesso a conteúdo físico. Quando falta origem visível (rota direta, filtro, virtualização), usar MOT-040. Se abrir outra caixa ou fechar durante entrada, cancelar efeito anterior e partir da apresentação atual, mantendo semântica correta.

### 7.2 Operações confirmadas

Todos os contratos C desta tabela usam §8. Origem e destino são projeções reais autorizadas, não posição inferida pelo frontend. Trajeto completo somente quando ambos os pontos são visíveis no mesmo contexto e sem expor dados; caso contrário, atualizar registro, texto de destino e destaque local F. Para transferência operacional T: 0–60% deslocar réplica entre âncoras; 60–100% estabilizar no destino (sem rebote), enquanto estado oficial já atualizado. Sem fase de viagem antes da confirmação. Quando a ação não registra deslocamento, não usar T nem mostrar transporte.

| MOT | Processo / finalidade | Gatilho confirmado; origem → destino e sequência visual | Tokens | Aceitação específica |
|---|---|---|---|---|
| 070 | FLO-006/007 — recebimento e disponibilização | registro de recebimento inicial/complementar: caminhão 2D entra na área de recebimento (X); atualizar remessa/quantidades. Disponibilização é confirmação separada, destaque dos materiais aptos | X EN; F EN | não presumir conferência, cadastro ou posição de caixa; sem GPS; falha de identificador não apaga recebimento registrado |
| 071 | FLO-010/011/012 — constituir, cadastrar, encerrar/corrigir | caixa/documento confirmado aparece na lista ou posição efetivamente registrada; cadastro encerrado atualiza indicação; encaminhamento usa 074 quando registrado | F EN; T MV só se deslocamento confirmado | não duplicar entrada física na correção; não encerrar remessa automaticamente |
| 072 | FLO-013/014 — assumir/atribuir | caixa disponível em estante → bancada/estação atribuída; após confirmação representar saída e chegada | T MV | uma caixa regular ativa por colaborador; exclusividade; consulta 061 não atribui |
| 073 | FLO-014/048 — redistribuir/assistir | atribuição anterior → estação efetiva nova somente quando registrada; assistência sem mudança de localização recebe destaque textual | T MV ou F EN | manter progresso, executor e registrador distintos; não simular login |
| 074 | FLO-019 — encaminhar | bancada → posição confirmada de destino conforme versão do fluxo; confirmação manual por comando único | T MV | último documento não desloca caixa; destino e impedimentos validados; não avançar atividades por deslocamento |
| 075 | FLO-015/016/017/018/022 — atividades | iniciar/concluir/interromper/retomar ou registrar páginas → atualizar status/progresso/quantidade; sem trajetos se localização não mudou | F EN | conclusão direta admitida; interrompida exige retomada antes de concluir; lote individualizado; sem início fictício |
| 076 | FLO-017/020/025 — pendências | encaminhamento físico registrado → caixa sai de origem para estante compartilhada de pendências; compactação local depois na mesma atualização | T MV | motivo visível; liberação da estação só após efeito confirmado; impedimentos independentes |
| 077 | FLO-018/021 — retomar/corrigir | pendências → estação autorizada quando atribuição/movimento registrado; realçar atividades aplicáveis | T MV ou F EN | preferência pelo executor previsto, redistribuição autorizada; manter progresso e demais impedimentos |
| 078 | FLO-020/021 — reprovação regular | documento avaliado → status/selo de reprovação; se movimento da caixa para pendências confirmado, usar 076; correção e reavaliação destacam tentativa real | F EN; 076 quando aplicável | caixa nunca reprovada; etapa anterior da versão; selo persiste até aceitação; sem retrabalho em cadeia |
| 079 | FLO-023 — selos/urgência | atribuição/remoção confirmada → rótulo e causas atualizados no documento e indicadores derivados | F EN | urgência não equivale a retirada física; sem piscar, sem nova prioridade de caixa |
| 080 | FLO-024/027/028 — retirar/encaminhar urgente | documento fisicamente retirado ou encaminhado mediante registro: caixa/estação atual → destino individual confirmado, área de urgentes quando pertinente | T MV | preservar vínculo e bloqueio por ausência; não mover caixa inteira por correção de urgente fora dela; turno não transfere automaticamente |
| 081 | FLO-026 — retornar urgente | documento ausente → caixa original após retorno registrado; atualizar presença e apenas impedimento correspondente | T MV | sem regressão de etapas; não retirar outros selos/causas; retirada definitiva usa 085 |
| 082 | FLO-036 — transferir documento | caixa de origem → caixa compatível de destino conforme transferência confirmada | T MV | ID, etiqueta, origem histórica e custódia preservados; consulta não transfere |
| 083 | FLO-029/030 — cancelar/reverter | condição anterior → condição confirmada, rótulo e histórico; sem efeito de destruição; localização só muda por fato registrado | F EN | cancelamento não é conclusão, nem exclusão física; sem cascata; reversão não apaga histórico |
| 084 | FLO-037/038 — preparar e devolver | preparação: seleção/estado de elaboração sem transporte; devolução regular confirmada: materiais registrados → saída, caminhão 2D sai localmente | F EN; X EX | conjunto indivisível da entrega; fluxo e produção confirmados quando exigidos; saldo oficial; sem GPS |
| 085 | FLO-039/042 — saída excepcional/correção/nova entrada | saída física confirmada → retirar representação de localização aplicável, mostrar custódia; correção atualiza registro; nova entrada real usa 070 | X EX ou F EN | retirada antecipada não conclui etapas; resolver obrigação de retorno somente quando formalizada; correção não simula transporte inverso |
| 086 | FLO-031–035 — produção | seleção/reserva/elaboração → realce virtual; confirmação/fechamento/correção → quantitativos e situação oficiais | F EN | não mover caixas, não criar etapa, estante ou selo; reserva não impede fluxo físico por si só |
| 087 | FLO-008/009/040/041 — divergências, saldo, encerramento | alteração confirmada → atualizar registro e rótulo no contexto | F EN | divergência aberta não bloqueia genericamente; encerramento cadastral distinto de definitivo; não animar saída inexistente |
| 088 | FLO-043–047/049 — equipe, acesso, sessão | projeção confirmada → indicadores separados; revogação/expiração oculta dados imediatamente | F EN; Z segurança | turno/conectividade não encerra atribuição; sem inferir produtividade |
| 089 | Demais comandos FLO-001–005/050–054/058–059 | configuração, organização de notificações, regularização ou correção confirmada → atualização textual/local | F EN | não inventar movimento de materiais; histórico não reescrito; consultar condições específicas |
| 090 | FLO-057 e eventos externos | projeção atual → nova projeção autorizada; realce localizado de origem/destino ou item modificado, sem trajeto detalhado | E; F EN ou Z | não roubar foco, não repetir animação própria, não confundir evento com autorização |

Todos os contratos 070–089 são C quando representam comando, inclusive os efeitos não espaciais; 090 é E. Preparação/seleção local em 084/086 é V até que haja comando de persistência. Movimentações urgentes usam os mesmos limites, sem aceleração, pulsos ou fila prioritária de animações. Não introduzir prioridade documental além de URGENTE (DS-P03). Arquivamento opcional segue 074 quando aplicável: nenhuma animação autônoma de arquivar documento, gaveta ou etapa adicional é autorizada por este documento.

## 8. Estado real, falhas e confirmação (MOT-100–109)

Estados abaixo são estados transitórios de apresentação/solicitação, não status de domínio nem novo catálogo persistido. Aplicar FLO-055–057, DOC-06 §§11–12 e RNF-031–037/041–044.

| Estado de apresentação | Evento de entrada | Comportamento obrigatório |
|---|---|---|
| Pronto | projeção autorizada carregada | mostrar estado oficial e ações efetivamente disponíveis |
| Preparação | seleção, arraste ou diálogo | manter origem; prévia sem persistência; cancelar localmente se não enviado |
| Processando | comando enviado | bloquear reenvios incompatíveis e manter contexto/origem registrada; texto de processamento; não bloquear operações independentes autorizadas |
| Confirmado | resultado oficial correlacionado e reconciliado | atualizar dados e semântica imediatamente; iniciar efeito finito se contexto válido; disponibilizar próxima ação segura |
| Rejeitado | servidor confirma ausência do efeito solicitado | manter/recarregar estado oficial; descartar prévia; MOT-038 e motivo seguro; se outro usuário moveu objeto, mostrar posição real, não origem antiga |
| Resultado desconhecido | timeout, perda de resposta ou falha sem resultado conclusivo | manter último estado confirmado identificado como tal, informar incerteza, impedir repetições incompatíveis, consultar resultado efetivo |
| Recuperando | reconexão/reconsulta autorizada | reconciliar chave de operação, revisões e projeções; resultado confirmado/rejeitado somente por evidência oficial; se indeterminado, conservar incerteza e permitir reconciliação autorizada |

Comando HTTP usa chave de idempotência e revisão conforme DOC-06; réplica visual não pode enviar comando. Mesmo comando e entrada mantêm chave, nova ação legítima recebe nova chave. Não repetir mutação desconhecida automaticamente, nem declarar que falhou só porque a rede falhou. Sem fila offline. A confirmação de aceitação de tarefa longa não equivale a conclusão. Erro de consulta pode oferecer nova consulta; erro de mutação exige distinguir resultado conhecido/desconhecido. Mensagens em português sem dados protegidos ou código interno como texto principal.

A camada de aplicação entrega ao movimento somente resultado/projeção autorizada, ID estável, contexto, revisão e correlação disponíveis. Se resposta confirma operação mas a projeção já evoluiu, não reproduzir estado intermediário obsoleto; mostrar resultado do comando no contexto e estado atual reconciliado. A animação não é fonte de verdade e não gera histórico, notificação, contagem ou evento de domínio. A confirmação de movimento registrado não prova localização física por sensores. Não resolver divergência física por animação.

Lote: seguir unidade de integridade DOC-05 §10 e DOC-06. Cadastro/atividade independentes podem ter resultado por item; caixa em movimento, conjunto de devolução e demais unidades indivisíveis não podem ser fragmentadas por efeitos. Mostrar totais e resultados individuais oficiais; não dar sucesso geral quando parcial. Sem cascata ou atraso por quantidade. A representação pode realçar grupo e itens visíveis relevantes.

## 9. Concorrência e interrupção (MOT-110–119)

- Identidade de execução visual: entidade + contexto + revisão/resultado correlacionado. Uma animação espacial ativa por entidade no contexto. Atualização mais atual cancela efeito obsoleto; não usar ordem de ID de evento como ordem de commit. Deduplicar resposta HTTP e SSE do mesmo fato quando correlação oficial disponível; se ausente, reconciliar projeção e evitar repetição por igualdade do estado aplicado.
- SSE informa mudanças e recuperação conforme DOC-06; revalidar autorização e consultar projeção quando necessário. Eventos externos discretos somente em objetos visíveis, sem reprodução histórica em massa após reconexão ou abertura de página. Não sobrescrever formulário dirty: sinalizar conflito, preservar entrada válida, exigir revalidação. Atualização não altera filtros/seleção salvo invalidação real.
- Interromper visualmente ao trocar rota, contexto, filtro que elimina âncora, preferência, dimensão incompatível, desmontar componente ou receber revisão nova. Cancelar animações e limpar réplicas/listeners; não cancelar transação enviada nem inventar rollback. Em navegação, resultado posterior atualiza projeção autorizada e feedback contextual pertinente, sem forçar retorno de página. Não repetir animação por remontagem.
- Cancelamento antes de envio descarta intenção; após envio, só ação de cancelamento/reversão já prevista nas regras pode alterar domínio. Reversão visual em rejeição é retorno da prévia, nunca nova operação física. Se âncora não existe, remover réplica sem trajeto.
- Revogação, sessão inválida ou mudança de escopo: limpar imediatamente dados, réplicas, feedback sensível e animações correspondentes, sem fade de conteúdo proibido. Não deslocar atribuições por perda de acesso.
- R: no máximo três efeitos espaciais detalhados simultâneos por viewport; excedentes degradam para atualização local/estática, sem fila de animações. Camadas modal/drawer mantêm ordem DS; um efeito não cobre controle crítico. Operações independentes não esperam outras animações. Sem dependência exclusiva de callback de término: limpeza também por cancelamento/desmontagem e limite temporal de segurança.

## 10. Acessibilidade e desempenho (MOT-120–129)

Objetivo WCAG 2.2 AA conforme DOC-03 e DOC-08 §10. Não declarar conformidade antecipada. Controles principais 44×44 CSS px e alternativas acessíveis para objetos compactos. Tab/Shift+Tab, Enter/Space, setas e Escape conforme widget; sem atalhos próprios novos. Arraste sempre com alternativa por botão/ponteiro único sem arrastar e teclado, mesmas confirmações e validações. Foco sem animação, modal contém foco quando aplicável, fechamento restaura origem ou equivalente; não esperar fim do efeito. Atualizações externas não roubam foco. `aria-live` polite para resultado relevante, assertive só urgência efetiva; não anunciar cada frame, cada item de lote ou cada pulso. Progresso mensurável com valor real, indeterminado com texto; decoração aria-hidden e pointer-events none.

Não produzir flashes intencionais, oscilações repetidas ou grandes áreas piscantes. Não usar movimento como único sinal de sucesso, erro, urgência, estado ou localização. Manter identificação, contraste, escala de texto e leitura em todos os frames relevantes; alternativa estática é parte do contrato. Sem scroll suave obrigatório. Em redução/desativação, toda informação e ação permanece equivalente; testar também forced-colors e ambos temas conforme DS.

Desktop First responsivo; calcular âncoras em coordenadas do mesmo viewport e revalidar após scroll/resize. Em tela estreita, zoom ou layout em que origem/destino não coexistem, usar atualização local, sem scroll forçado para exibir trajeto. Drawer respeita largura máxima e lado direito; modal cabe na viewport; não encolher alvo para acomodar animação. Reservar espaço de skeleton/conteúdo, evitar mudança inesperada de layout, preservar altura/posição de leitura quando possível. Não manter clones de listas virtualizadas fora de vista.

Preferir `transform` e `opacity` em camadas decorativas, transição de cor/borda localizada; evitar `transition: all`, filtros pesados, sombras animadas, leituras/escritas alternadas de layout e animação de largura/altura em grandes árvores. Exceções: navegação/accordion podem animar geometria medida em região limitada; degradar para Z se causar custo elevado. Agrupar medidas DOM antes das escritas; liberar `will-change` após efeito, não aplicar globalmente. Sem motor 3D ou Canvas inicialmente (DOC-00 §21). Não renderizar todas as estantes/linhas para animar; seguir paginação e virtualização DOC-08.

R: meta técnica de fluidez de 60fps em equipamento representativo a 60Hz (orçamento aproximado 16,7ms por frame), não SLA nem requisito institucional de hardware. Medir frames perdidos, tarefas longas e custo de renderização; se orçamento não atendido, reduzir efeitos/complexidade, não atrasar estado oficial. Metas preliminares RNF-018–023 permanecem P95 ponta a ponta nas condições homologadas: consulta 1s, confirmação 2s, atualização operacional 2s, carregamento inicial 3s, notificação 3s, indicador 5s. Não somar artificialmente 500ms a esses limites. Resultado utilizável e acessível deve contar independentemente da decoração; medir também o efeito até término. Testar volume, concorrência e equipamentos reais antes de estabelecer capacidade definitiva.

## 11. Organização técnica (MOT-130–139)

Preservar Next.js, React, TypeScript, Tailwind CSS, HTML/CSS/SVG e backend Supabase/PostgreSQL conforme DOC-00/06/08. R: CSS transitions/keyframes para microinterações e painéis; Web Animations API ou CSS com geometria medida para deslocamento compartilhado (FLIP: medir origem/destino, aplicar transformação inversa à réplica, animar ao destino). Não impor biblioteca adicional; avaliar somente se requisitos não forem atendidos com solução nativa, documentando acessibilidade, tamanho, manutenção e desempenho antes de adoção. Fallback imediato se API/efeito indisponível.

Organização conceitual, a consolidar no DOC-11:

| Módulo | Responsabilidade |
|---|---|
| `design-system/tokens` | primitivos e aliases CSS; resolução de modo na raiz e portais |
| `motion/preferences` | resolver modo efetivo, observar alteração do sistema, expor política compartilhada |
| `motion/presets` | catálogo MOT, duração/curva/transformação e fallback por modo |
| `motion/runtime` | medição de âncoras, réplicas, cancelamento, dedup visual e limpeza |
| `design-system/ui` e `patterns` | componentes DS consomem presets, sem importar backend/domínio |
| `design-system/domain` e módulos | recebem projeções e emitem intenção; escolhem contrato conforme resultado real, sem recalcular regra |
| aplicação/servidor | autorizar, validar, correlacionar, persistir e reconciliar; nenhuma dependência de animação |
| playground/testes | exemplos e estados fictícios, modos, interrupções e regressões; sem comando real |

Contratos de apresentação tipados (nomes técnicos propostos, não esquema de API/banco): `MotionMode = 'standard' | 'reduced' | 'off'`; `MotionRequest` contém `contractId`, `entityId?`, `contextKey`, `revision?`, `operationCorrelation?`, `sourceAnchor?`, `targetAnchor?`, `originKind: 'local' | 'external'`. Âncoras são referências locais a elementos; não persistir coordenadas DOM. `play` retorna controle cancelável; conclusão apenas limpa decoração. Contrato C exige resultado confirmado fornecido pela camada de aplicação; não aceitar booleano inventado por componente. Sem `any`, sem timer para sucesso, sem chamada de serviço no runtime. Componentes sem montagem no cliente renderizam estado correto sem esperar hidratação; evitar discrepância visual de preferências.

Documentar cada novo MOT com finalidade, fonte, gatilho, estados, tokens, modos, falha, interrupção e testes; reaproveitar contrato existente quando equivalente. Alteração de token central exige revisão de consumidores e testes; não criar nova variante por página/perfil sem necessidade. Playground demonstra também rede simulada, rejeição, incerteza e evento externo com dados fictícios. Não registrar telemetria comportamental individual; medições técnicas conforme DOC-03.

## 12. Critérios de aceitação e rastreabilidade

Cenários a executar, não resultados de testes. Cada contrato deve passar seus critérios específicos e os comuns correspondentes. Vínculos por domínio não substituem consulta às condições completas de RN/RF/PER/FLO.

| CT-MOT | Cenário verificável | Base |
|---|---|---|
| 01 | Inspecionar caixa, fechar, alternar modo/rota: nenhum comando de atribuição/movimento; foco restaurado; modal/drawer equivalentes em rota direta | MOT-060–063; RN-060; RF-014; AI-053/054; DS-D04/06; 14.19 |
| 02 | Arrastar, usar botão/ponteiro único e teclado: mesmo comando/condições; cancelar prévia não altera estado; destino proibido rejeitado | MOT-064/072–074; RN-071–077; AI-055; RNF-075 |
| 03 | Atrasar confirmação, rejeitar, perder resposta antes/depois de commit: nenhum sucesso prematuro, incerteza e reconciliação corretas, sem efeito duplicado | MOT-100–109; RNF-031–037; FLO-055–057; DOC-06 |
| 04 | Duas sessões disputam caixa: apenas atribuição oficial; evento externo discreto; revogação remove clones imediatamente | MOT-090/110–119; RN-057/058; DOC-04 §3; RNF-004/007; 14.24 |
| 05 | Concluir último documento, encaminhar manualmente, interromper e retomar: progresso preservado, sem deslocamento automático | MOT-074–077; RN-064–079; FLO-015–019 |
| 06 | Reprovação regular e urgente fora da caixa, correção e aceitação: sem reprovar caixa, sem retorno distante, selo preservado até aceitação | MOT-078/080; DOC-00 §09; FLO-020/021/027 |
| 07 | Aplicar urgência, retirar, remover selo, retornar ou destinar: ausência e vínculo independentes; resolver apenas causa aplicável | MOT-079–081/085; FLO-023–028; DOC-06 §5 |
| 08 | Recebimento parcial, falha de identificador, saída regular/excepcional e correção: sem transporte fictício, saldos e registros corretos | MOT-070/084/085/087; FLO-006/007/037–042; INC-02 |
| 09 | Produção reserva/confirma/retifica e transferência/cancelamento: sem etapa/estante nova; históricos e contabilização preservados | MOT-082/083/086; FLO-029–036; AI-071 |
| 10 | Alterar modo durante trajeto/loop; simular preferência do SO, override e restauração: efeitos interrompidos e informação idêntica | MOT-020/021; RF-097/099; PER-199/201; RNF-074 |
| 11 | Teclado/leitor/zoom/tema/forced-colors: foco imediato, nomes, alertas, progresso e contraste; sem elemento duplicado acessível | MOT-030–051/120–129; RNF-064–075; DS §10 |
| 12 | Filtrar/paginar/virtualizar/renumerar estantes; compactar pendências; mudar viewport durante movimento: lacunas regulares e foco preservados, fallback seguro | MOT-046/065/110; AI-051/052; PC-01.15 |
| 13 | Lote misto e eventos em rajada: resultado por unidade, nenhuma cascata, sem estado obsoleto; edição concorrente preservada | MOT-100–119; RNF-041/042; FLO-056/057 |
| 14 | Perfil de renderização em carga representativa, com e sem movimento: medir metas RNF, ausência de bloqueio visual e limpeza de recursos | MOT-120–139; RNF-018–028 |
| 15 | Testar todos os componentes, abertura/fechamento rápido, navegação e desmontagem: tokens corretos, sem callback de negócio vinculado ao efeito | MOT-030–051/130–139; DS-020; 14.23/25 |

Matriz de preservação de decisões DOC-14: 01.06 → §§2/8; 14.16 → §2; 14.17/18 → §3; 14.19 → MOT-061/062; 14.20 → §7.2; 14.21/22 → §§5/8; 14.23 → §6; 14.24 → MOT-090/§9; 14.25/37 → §11; preferência e acessibilidade DOC-00 §§18–20, RNF-074/075 e DS §3 → §§4/10. Todas as dez decisões 14.16–25 são preservadas em conteúdo recuperável nas fontes fornecidas.

## 13. Decisões complementares, pendências e auditoria

### 13.1 Decisões técnicas aprovadas nesta edição

| ID | Decisão |
|---|---|
| MOT-A01 | Canonicalizar a escala aprovada em tokens e aliases; curvas CSS explícitas, distâncias 0/4/8/16px, escala .98, sem stagger e limite finito de 500ms. |
| MOT-A02 | Resolver modos e fallback conforme §4; ajuste local explícito quando previsto, sem nova preferência; skeleton estático e progresso textual. |
| MOT-A03 | Inspeção com réplica decorativa e fases no orçamento de 350ms; deslocamento confirmado até 500ms, fallback sem âncoras visíveis; não animar retorno a origem obsoleta. |
| MOT-A04 | Catálogo compartilhado V/C/E, controle por identidade/revisão, correlação, cancelamento visual e ausência de fila de efeitos; destaque externo até 150ms. |
| MOT-A05 | Implementação nativa recomendada, organização conceitual e degradação por desempenho; recomendação inicial de até três efeitos espaciais simultâneos e meta técnica de fluidez, sujeitas a testes. |

### 13.2 Pendências e limitações preservadas

- MOT-P01: testar durações/curvas, fluidez, contraste em transição, tecnologias assistivas e usabilidade real; escala permanece preliminar aprovada, sem homologação. Rastrear CT-MOT no documento de testes.
- MOT-P02: especificação histórica integral das animações originais e código legado não anexados; decisões recuperáveis nos documentos foram preservadas. Não certificar reprodução visual exata de protótipos. Desenho vetorial definitivo dos objetos no DOC-10, sem mudar contratos de movimento.
- MOT-P03: política final de cursores SSE, contratos de serviços e versões de dependências ao DOC-11, sem inventar ordem de commit. Preservar INC-01 (versão oficial DOC-04) e INC-02 (cardinalidade remessa/recebimentos); bloquear implementação afetada quando necessário, não resolver por animação.
- MOT-P04: preservar DS-P01–06, AI-P01–03, LD-01–08, L05-01–06 e DOC-14 §12.2. DS-P04 recebe especificação de movimento nesta edição, mas dependências e validação permanecem abertas. Não presumir emissão das reestruturações v2.0. Não criar prioridade documental independente de URGENTE.

### 13.3 Auditoria documental dirigida

Confrontadas as fontes fornecidas por domínio: DOC-00 §§03/08–09/11/18–22 (princípios, movimentação, preferências e arquitetura); DOC-01 (consulta/atribuição, encaminhamento e independência de estados); DOC-02 (RF-014/097 e interação contextual); DOC-03 (confirmação, concorrência, desempenho e acessibilidade); DOC-04 (autorização e preferências próprias); DOC-05 (catálogo FLO-001–059 e condições transversais); DOC-06 (localização, revisão, idempotência, eventos e unidades); DOC-07 (estação, estantes, inspeção, drawer, rotas e alternativas); DOC-08 (tokens, componentes, estados e emissão); DOC-14 (decisões 14.16–25 e limitações). Registros de emissão 07/08 considerados. Conferência dirigida, não certificação individual de todos os vínculos RN/RF/PER nem recuperação integral das fontes históricas.

Inconsistências evitadas/corrigidas na especificação: escala legada substituída pela aprovada; abertura visual separada de atribuição; rejeição não força posição obsoleta; movimento externo não duplica resposta própria; produção sem estante/etapa; urgência sem prioridade adicional; encerramento de atividade sem avanço automático; duração de mensagem separada de duração de animação. Não foram alterados documentos de origem. Nenhum teste de aplicação, desempenho ou acessibilidade foi executado nesta elaboração.

### 13.4 Harmonização após aprovação

DOC-00 §20: referenciar DOC-09 como fonte normativa de movimento, preservando escala e princípios. DOC-14: registrar MOT-A01–05 e pendências, mantendo decisões anteriores. DOC-08: referenciar contratos/aliases e registrar resolução documental de DS-P04 quanto à especificação de movimento. DOC-10: consumir contratos de objetos e âncoras; DOC-11: organização técnica e integração de eventos; documentação de testes: incorporar CT-MOT. Não há alteração proposta de negócio, permissão, fluxo, entidade ou rota. Nenhuma fonte oficial foi modificada. DOC-09 v1.0 emitido após aprovação expressa, acompanhado do registro de emissão, com ajustes exclusivamente editoriais de situação/vigência.

---

## 14. Registro de emissão e harmonização

**Data:** 18/12/2026. **Aprovação expressa:** “Documento aprovado”.

- DOC-09 v1.0 oficial; destino `docs/SROD-DOC-09.md`. Preservado o conteúdo normativo aprovado; ajustes exclusivamente editoriais de situação e vigência.
- DOC-14: registrar MOT-A01–05 como aprovadas, conforme DOC-09 §13.1: tokens e escala; modos e alternativas; inspeção e deslocamento confirmado; concorrência e deduplicação; organização técnica e desempenho. Preservar MOT-P01–04 (§13.2), DS-P01–06, AI-P01–03, LD-01–08, L05-01–06, INC-01, INC-02 e demais limitações anteriores.
- DOC-00 §20: referenciar DOC-09 como fonte normativa de movimento.
- DOC-08: referenciar contratos e aliases do DOC-09; DS-P04 recebe especificação documental de movimento, sem encerrar dependências ou validação prática.
- DOC-10: consumir contratos de objetos e âncoras, incluindo especificação vetorial definitiva.
- DOC-11: consolidar organização técnica, integração de eventos, cursores SSE e dependências.
- Documentação de testes: incorporar CT-MOT-01–15.

Nenhuma fonte anterior foi modificada. DOC-00–05 e DOC-14 v2.0 permanecem com situação oficial a confirmar conforme seus cabeçalhos. A aprovação não constitui homologação técnica, certificação integral de acessibilidade, validação de desempenho ou autorização de implantação. A auditoria foi documental e dirigida; as fontes históricas integrais das animações não estavam disponíveis. Pendências impeditivas continuam condicionando a implementação afetada.
