# SROD-DOC-08 — Sistema de Design (Design System)

**Versão:** 1.0 | **Data:** 18/12/2026 | **Situação:** aprovado documentalmente — oficial | **Destino:** `docs/SROD-DOC-08.md`

## 1. Autoridade e aplicação

Especificação normativa de apresentação, componentes e interação do Design System SROD. Não altera negócio, permissões, persistência, rotas ou processos. Aplicar DOC-00 §§18–22, DOC-01, DOC-02, DOC-03, DOC-04, DOC-05, DOC-06 v1.0, DOC-07 v1.0 e DOC-14, inclusive complementações. DOC-00–05 e DOC-14 v2.0 fornecidos são reestruturações para aprovação conforme seus cabeçalhos; não presumir emissão oficial. O registro de emissão do DOC-07 confirma sua aprovação e as harmonizações pendentes. Decisões expressas prevalecem em seu escopo. `globals.css` é referência técnica histórica, não autoridade sobre decisões aprovadas (14.01: reconstrução).

**Convenções:** O = obrigatório; R = recomendado, desvio fundamentado; C = personalizável exclusivamente nos limites indicados. Salvo marcação R/C, contratos e valores deste documento são O. Valores novos constituem decisões técnicas aprovadas nesta edição, sem atribuição retroativa a decisões anteriores. IDs DS estáveis; nomes de propriedades são contratos de apresentação, não campos de banco nem concessões. Detalhamento de movimento pertence ao DOC-09.

## 2. Fundamentos e tokens (DS-001–009)

### 2.1 Identidade e arquitetura

Inter; aparência institucional sóbria, superfícies claras ou escuras consistentes, foco no documento e na operação. Primitivos `--palette-*` e escalas dimensionais; semânticos `--color-*`, `--text-*`, `--space-*`; componentes `--button-*`, `--field-*`, `--table-*` etc. Dependência unidirecional primitivo → semântico → componente. Valores literais apenas na definição central de tokens ou geometria intrínseca SVG; não duplicar hexadecimais em componentes. Nomes CSS kebab-case; TypeScript PascalCase para componentes e camelCase para propriedades. Temas substituem semânticos, não identidade primitiva; tokens de componentes referenciam semânticos, nunca escolhem tema por conta própria. Tokens não listados como contrato podem existir apenas como aliases documentados, sem significado concorrente.

### 2.2 Primitivos cromáticos

| Token `palette-` | Valor |
|---|---|
| primary | #002855 |
| secondary | #0077C2 |
| background | #F4F6F9 |
| text | #1A2530 |
| accent | #EAA800 |
| white / black | #FFFFFF / #000000 |

Escalas neutras (50,100,200,300,400,500,600,700,800,900): #F8FAFC, #F1F5F9, #E2E8F0, #CBD5E1, #94A3B8, #64748B, #475569, #334155, #1E293B, #0F172A. Demais valores hex da tabela semântica são primitivos auxiliares centralizados com nomes `palette-light-<papel>` e `palette-dark-<papel>` quando não houver primitivo idêntico; reutilizar valores iguais. Não exigir manutenção integral das famílias legadas sem consumidor.

### 2.3 Semânticos de tema

Prefixo `--color-`. Pares `on-*` são conteúdo sobre a superfície correspondente, não sobre fundo arbitrário. Branco sobre azul de interação institucional e dourado sobre branco não são combinações padrão para texto; usar os pares abaixo. Cor da marca permanece disponível para logotipo/faixas, sem substituir texto acessível.

| Papel | Claro | Escuro |
|---|---|---|
| background | #F4F6F9 | #0F172A |
| foreground / text-primary | #1A2530 | #F1F5F9 |
| surface / surface-container-lowest | #FFFFFF | #1E293B |
| surface-container-low | #F8FAFC | #172033 |
| surface-container | #EDF4FF | #27364A |
| surface-container-high | #E3EFFE | #334155 |
| surface-container-highest | #D8E4F3 | #3F5066 |
| surface-dim | #D0DBEA | #111827 |
| surface-bright | #FFFFFF | #334155 |
| on-surface / text | #1A2530 | #F1F5F9 |
| on-surface-variant / text-secondary | #475569 | #CBD5E1 |
| text-muted / text-placeholder | #475569 | #CBD5E1 |
| text-inverse | #FFFFFF | #0F172A |
| text-disabled | #64748B | #94A3B8 |
| primary / on-primary | #002855 / #FFFFFF | #A9CFFF / #002855 |
| primary-container / on-primary-container | #002855 / #FFFFFF | #183A60 / #E3EFFF |
| secondary / on-secondary | #0062A1 / #FFFFFF | #85C7FF / #002855 |
| secondary-container / on-secondary-container | #D0E4FF / #00426F | #143F60 / #E0F0FF |
| tertiary / on-tertiary | #805600 / #FFFFFF | #FFD16B / #382500 |
| tertiary-container / on-tertiary-container | #FFDEA8 / #593900 | #4A350C / #FFE3A8 |
| outline / border-strong | #64748B | #94A3B8 |
| outline-variant / border / divider | #CBD5E1 | #475569 |
| border-light | #E2E8F0 | #334155 |
| border-disabled | #E2E8F0 | #475569 |
| focus / border-focus / text-link | #0062A1 | #85C7FF |
| hover | #EDF4FF | #334155 |
| active | #D0E4FF | #3F5066 |
| selected | #E3EFFE | #143F60 |
| selected-border | #0062A1 | #85C7FF |
| disabled | #F1F5F9 | #27364A |
| disabled-content | #64748B | #94A3B8 |
| overlay | rgba(0,20,48,.45) | rgba(0,0,0,.65) |
| scrim | rgba(0,0,0,.50) | rgba(0,0,0,.70) |

Aliases `brand-primary`, `brand-secondary`, `brand-accent` apontam para os primitivos institucionais em ambos os temas. `background`/`foreground` são aliases de tema únicos, sem redefinição concorrente. Bordas decorativas podem ser discretas; limites necessários para reconhecer controles usam outline, não divider.

### 2.4 Feedback e categorias cromáticas

Cada célula apresenta `color / on-color / color-container / on-color-container`; prefixo semântico `--color-`. `color-background` da categoria = container e `color-border` = color, quando necessário. `status-<categoria>-color/background/text` referencia respectivamente color/container/on-container. Não aplicar opacidade ao conteúdo informativo obrigatório.

| Categoria | Claro | Escuro |
|---|---|---|
| success | #15803D / #FFFFFF / #DCFCE7 / #166534 | #86EFAC / #052E16 / #14532D / #DCFCE7 |
| info | #0062A1 / #FFFFFF / #D0E4FF / #00426F | #93C5FD / #172554 / #1E3A5F / #DBEAFE |
| warning | #92400E / #FFFFFF / #FEF3C7 / #78350F | #FCD34D / #422006 / #49330B / #FEF3C7 |
| error | #BA1A1A / #FFFFFF / #FFDAD6 / #93000A | #FCA5A5 / #450A0A / #5C2020 / #FEE2E2 |
| neutral | #475569 / #FFFFFF / #E2E8F0 / #334155 | #CBD5E1 / #0F172A / #334155 / #F1F5F9 |

Cores operacionais C: catálogo controlado por administração autorizada, não cores livres individuais. Valores de acento por tema (claro/escuro): azul #0062A1/#85C7FF; índigo #4338CA/#A5B4FC; violeta #6D28D9/#C4B5FD; verde #166534/#86EFAC; teal #115E59/#5EEAD4; âmbar #92400E/#FCD34D; rosa #9D174D/#F9A8D4; cinza #475569/#CBD5E1. Tokens `--operational-<chave>-accent`; para faixa, borda ou ícone sobre surface; preenchimento neutro e texto on-surface. Fundo da caixa usa a cor de etapa como área predominante visual, mantendo placa de identificação neutra opaca e contorno perceptível. Sem cor configurada, cinza; não inventar atribuições de cores a projetos/etapas reais. Rótulo sempre explícito. Alteração visual não muda estado, histórico ou versão estrutural (PC-02.07); valores legados fora da paleta exigem mapeamento administrativo, sem alteração silenciosa. A cor histórica registrada não deve ser reescrita pela apresentação.

### 2.5 Tipografia

Famílias `--font-sans`: Inter, Arial, sans-serif; `--font-mono`: Consolas, Liberation Mono, monospace (somente conteúdo técnico pertinente); `--font-icon`: Material Symbols Outlined. Tamanhos em rem equivalentes a px abaixo na raiz 16px, altura de linha unitária proporcional, peso indicado; não reduzir texto ao mudar densidade. Identificadores usam números tabulares e peso 600, espaçamento .04em quando necessário, sem alterar valor copiado.

| Token `text-` | px / linha px | Peso | Uso |
|---|---:|---:|---|
| label-xs | 11/14 | 400 | legenda compacta não exclusiva |
| label-md | 12/16 | 400 | auxiliar |
| body-sm | 13/18 | 400 | dados densos |
| body-md | 14/20 | 400 | texto/campo |
| title-sm | 16/24 | 600 | componente |
| headline-md | 20/28 | 600 | seção |
| headline-xl | 24/32 | 600 | página |
| display-lg | 32/40 | 600 | métrica destacada |
| code-tracking | 13/18 | 600 | identificação |

Pesos 400,500,600,700 para usos regulares; `font-size-section-title` aponta para headline-md, não title-sm. Hierarquia semântica de headings independente da aparência. Não usar caixa alta generalizada; manter rótulos oficiais de status/selos. Números alinhados à direita em tabelas, tabulares; texto à esquerda.

### 2.6 Geometria, densidade e elevação

`--space-<n>` = n × 4px para n=0,1,2,3,4,5,6,7,8,9,10,12,16,20,24; `space-half`=2px somente microajuste. Aliases legados 2xs/xs/sm/md/lg/xl/2xl/3xl/4xl = 2/4/8/12/20/28/32/40/48px. `--radius-none/xs/sm/md/lg/xl/2xl/3xl/full`=0/2/4/6/8/12/16/24/9999px; padrão campo/botão 6, card 8, modal 12. Bordas 1px, destaque 2px, foco 2px com offset 2px; 3px reservado a faixa de destaque quando aplicável. Foco com cor focus; em fundo da mesma cor usar anel duplo com separador surface e cor contrastante. Não cortar por overflow.

| Token | Compacta | Padrão (inicial) | Confortável |
|---|---:|---:|---:|
| control-min-height (principal) | 44 | 44 | 48 |
| control-compact-height (secundário) | 32 | 40 | 44 |
| table-row-min-height | 36 | 44 | 52 |
| field-gap | 8 | 12 | 16 |
| content-gap | 12 | 16 | 24 |
| panel-padding | 12 | 20 | 24 |
| page-padding | 16 | 24 | 32 |

Valores px, mínimos e não alturas rígidas; texto ampliado pode crescer. Tamanhos de componente xs/sm/md/lg/xl (24/32/44/48/56px) quando pertinentes; xs/sm apenas controles secundários compactos com alternativa acessível, nunca ação principal. Área clicável principal 44×44. Ícones xs/sm/md/lg/xl/2xl/3xl = 12/16/20/24/32/40/48px.

Sombras `shadow-none` none; xs `0 1px 2px rgba(0,20,48,.05)`; sm `0 1px 3px rgba(0,20,48,.08)`; md `0 4px 8px rgba(0,20,48,.08)`; lg `0 8px 16px rgba(0,20,48,.10)`; xl `0 16px 32px rgba(0,20,48,.12)`. Escuro usa mesma geometria e rgba(0,0,0,.35), contorno outline-variant. Cards none/xs, dropdown md, drawer lg, modal xl; não empilhar sombras decorativas. Opacidade `disabled=.50`, `muted=.65`, `hover=.08`, `focus=.12`, `pressed=.16`, `selected=.10` apenas camadas decorativas; estados usam cores explícitas para texto. Filtro visual esmaece apenas fundo/decoração, preserva identificação legível.

Camadas `z-base=0`, sticky=10, header=20, dropdown=100, popover=200, overlay=300, drawer=400, modal=500, tooltip=600, toast=700. Sobreposições filhas renderizadas no contexto da sobreposição ativa, acima do pai, sem escapar da contenção de foco; não usar z-index arbitrário. Toast não cobre confirmação nem controles essenciais.

### 2.7 Tokens de componentes

Contrato mínimo (nomes prefixados `--`); outros aliases seguem a mesma resolução. Os estados compartilham tokens semânticos; variantes não introduzem cores próprias.

| Família | Tokens e referências |
|---|---|
| button | bg=primary, fg=on-primary, radius=radius-md, height=control-min-height, padding-x=space-4, gap=space-2 |
| field | bg=surface, fg=text-primary, border=outline, radius=radius-md, height=control-min-height, padding-x=space-3, error=error |
| selection | size=20px, hit-area=44px principal, checked=secondary, mark=on-secondary |
| badge/chip | radius=radius-full, gap=space-1, padding-x=space-2, min-height=24px (chip interativo conforme alvo) |
| table | row-height=table-row-min-height, cell-padding-x=space-3, header-bg=surface-container-low, divider=divider, selected=selected |
| card | bg=surface, border=border, padding=panel-padding, radius=radius-lg, shadow=shadow-xs |
| overlay | bg=surface, scrim=overlay, padding=panel-padding, radius=radius-xl (modal), shadow=shadow-xl |
| drawer | bg=surface, width=40rem, shadow=shadow-lg, radius=0 |
| navigation | expanded-width=16rem, collapsed-width=5rem, header-height=4rem, item-height=44px |
| shelf | slot-min-width=64px, slot-min-height=72px, gap=space-2, padding=space-3 |
| box | radius=radius-sm, stage=operational accent, label-bg=surface, label-fg=on-surface |
| progress | track=surface-container-high, fill=secondary, height=8px |
| focus | ring-width=2px, ring-offset=2px, ring-color=focus |

Valores `bg`, `fg`, etc. significam aliases `--button-bg`, `--field-fg` etc.; token de dimensão literal centralizado. Textos e controles crescem com conteúdo; truncamento nunca única forma de obter informação.

## 3. Temas, preferências e ícones (DS-010–019)

Claro inicial; escuro; automático resolve `prefers-color-scheme` e acompanha mudança do sistema somente nesse modo. Aplicar `data-theme` resolvido e `color-scheme` na raiz antes da primeira pintura quando possível; componentes nativos, menus, SVG e portais herdam tema. Sem modo adicional de alto contraste nem temas livres. Respeitar forced-colors do sistema com bordas/ícones reconhecíveis. Densidade global com escopo de preferências por módulo quando previsto; escala C de 100–150%, passo de 10%, via raiz/escala de texto sem impedir zoom. Não duplicar ampliação em componentes. Movimento C padrão/reduzido/desativado; ausência de escolha explícita respeita dispositivo. DOC-09 define durações e sequências; referência aprovada 0/150/250/350/500ms prevalece sobre escala legada. Não estabelecer curva ou tempo específico neste documento.

Preferências sincronizadas por conta, ajustes de dispositivo locais quando pertinentes; restauração individual/categoria/integral; aplicar imediatamente sem modificar dados oficiais, permissões ou entrada fixa. Mudança de preferência não dispara mutação operacional. Preferência de paginação/modo por módulo, contexto opcional revalidado, colunas essenciais protegidas. Não persistir conteúdo de pesquisa como preferência.

Material Symbols Outlined como biblioteca principal (já importada e configurada em globals.css). `FILL=0`, `wght=400`, `GRAD=0`, `opsz=24`; fill=1 somente seleção quando acompanhado de estado textual/semântico. Ícone em linha 16/20, ação 20/24, ilustração 32–48; alinhamento central, gap 8, `currentColor`. Sem misturar Lucide na nova implementação; SVG próprio somente objetos de domínio ou lacuna comprovada. Ícone decorativo aria-hidden; ícone isolado exige nome acessível, tooltip não substitui nome; não mostrar nome da ligatura se fonte falhar. Preferir distribuição local das fontes quando viável, sem depender de CDN para operação; fallback textual/ícone seguro. Mapeamento inicial: add, edit, save, close, search, filter_list, more_vert, chevron_left/right, expand_more, check_circle, info, warning, error, schedule, play_arrow, pause, inventory_2, description, local_shipping, move_to_inbox, undo, history, wifi, wifi_off, sync, person, lock, delete (somente exclusão realmente autorizada), block (cancelamento), priority_high (urgência). Não usar lixeira para cancelamento reversível. Validar disponibilidade de glifos na distribuição efetiva.

## 4. Contrato transversal de componentes (DS-020)

Todos recebem `id?`, `className?` restrita a composição/layout, nome acessível, descrição quando necessária; não admitir override de cor/estado oficial por estilo avulso. Campos controlados por `value/onChange`, seleção por `selectedIds/onSelectionChange`, comandos por `onAction`/`onClick`, sobreposição por `open/onOpenChange`. Dados tipados; variantes união fechada. Props opcionais não concedem ação. `disabled` impede ação e informa motivo quando autorizado; `readOnly` permite leitura/cópia e foco pertinente, não mutação; `loading` mantém rótulo/contexto, impede reenvio incompatível, usa aria-busy no escopo. `error` e `helperText` associados por aria-describedby; aria-invalid somente inválido; `required` comunica obrigatoriedade real. `success/warning` são feedback, não status persistido. Hover não exclusivo de informação; active é pressionamento transitório; selected usa marca visível e semântica própria; focus-visible independente de hover/erro. Precedência: indisponibilidade de ação > processamento > estado validado/selecionado > hover/active; foco permanece perceptível quando focalizável. Não aplicar estados sem pertinência. Usar HTML nativo quando possível; elementos customizados reproduzem semântica e teclado correspondente. Eventos expressam intenção; camada de aplicação decide, backend confirma.

## 5. Componentes básicos

Contratos abaixo herdam DS-020 e tokens §2.7. Tamanho md padrão; dimensões mínimas §2.6. Estados interativos comuns: padrão, hover, focus, active, disabled; acrescentar os indicados por linha. `label` visível salvo ícone isolado com nome acessível. Identificadores DS-Bxx.

| ID / componente | Estrutura, variantes e propriedades | Comportamento e acessibilidade específicos |
|---|---|---|
| B01 Button | label/children, variant=filled, outlined, tonal, text, danger; size=md; shape=rounded ou pill; leftIcon/rightIcon, fullWidth=false, loading, loadingText, type=button | filled primary/on-primary; outlined outline+secondary; tonal secondary-container/on; text secondary; danger error/on-error. Hover/active de filled por camada sobre fundo, validar contraste; loading mantém largura e nome; submit explícito; uma ação principal por grupo lógico. |
| B02 IconButton | icon, aria-label obrigatório, variant=text por padrão, size=md, shape=rounded, tooltip | botão nativo; alvo principal 44; estado toggle somente com aria-pressed; sem texto escondido necessário a compreensão. |
| B03 ButtonGroup | items, orientation=horizontal, selectionMode=none/single quando aplicável | agrupar ações relacionadas; seleção exclusiva com semântica radio quando apropriada; quebra responsiva. |
| B04 Input | label, value, type=text/email/password/search, placeholder, prefix/suffix, required, readOnly, error, helperText, maxLength conforme contrato | label acima; campo+ajuda; placeholder não substitui label; senha permite colagem e gerenciador, alternar visibilidade com nome; não alterar dado silenciosamente. |
| B05 NumberInput | B04 + min/max/step/precision conforme domínio, valor vazio distinto de 0 | entrada pt-BR e conversão tipada exata; não arredondar, aceitar sinal só quando válido; não bloquear colagem; spinner opcional. |
| B06 Textarea | B04 + rows=3, resize vertical | altura cresce, contador se limite real; preservar quebras e conteúdo válido. |
| B07 Select | options{id,label,disabled?}, value, placeholder, multiple=false, clearable conforme campo | seleção única/múltipla; não escolher primeiro item automaticamente; opções desativadas históricas identificáveis sem nova seleção; teclado nativo ou equivalente. |
| B08 Combobox | B07 + query/onQueryChange, loading, emptyText | autocomplete autorizado; setas, Enter, Escape, aria-expanded/controls/activedescendant; sugestão não confirma seleção nem expõe dados fora do escopo. |
| B09 Checkbox | checked, indeterminate=false, label | 20px visual, hit-area; Space; estado misto só agregado, não terceiro valor booleano; selecionar todos declara alcance. |
| B10 Radio/RadioGroup | options, value, name, orientation=vertical | grupo com legenda, escolha única, setas, Space; não usar para ações independentes. |
| B11 Switch | checked, label, onChange | trilho 40×24, indicador 16; preferência binária, aria-checked; não usar para transição operacional crítica. |
| B12 DatePicker | value, min/max conforme domínio, range=false | formato dd/mm/aaaa, digitação e calendário acessível; validação de data real; sem deslocar data de negócio por UTC. |
| B13 TimePicker/DateTimePicker | value, formato 24h, timezone de referência | entrada textual e seletor equivalente; data/hora exibida no fuso operacional; distinguir horário de fato e registro. |
| B14 Badge | label, tone=neutral, icon? | não interativo; conteúdo textual, tokens status; não usar para selo físico nem inferir ação. |
| B15 Chip/Tag | label, selected?, removable=false, onRemove? | filtro/seleção/remover quando aplicável; botão de remoção com nome específico; Tag não interativa; não confundir remoção de filtro com exclusão. |
| B16 Tooltip | content, trigger | aparece também por foco, dispensável por Escape, permanece ao mover ponteiro para conteúdo; sem controles internos; informação essencial fora dele. |
| B17 Avatar | name, image?, size=32/40/48 | iniciais como fallback, sem foto inventada; nome textual quando necessário; não indica conectividade por si. |
| B18 Divider | orientation=horizontal | linha divider 1px; role separator se estrutural; decorativo oculto de leitor. |
| B19 Progress | value/max ou indeterminate, label, unit | barra e valor textual; desconhecido não equivale a 0; aria-valuenow só determinado; não simular conclusão. |
| B20 Skeleton | shape, count, layout | reserva espaço, aria-hidden; região anuncia carregamento uma vez; estático no movimento desativado. |
| B21 Loading | label, size=20/24/32, inline=true | spinner/indicador estático alternativo; não substituir conteúdo disponível desnecessariamente; aria-live moderado. |

## 6. Componentes compostos

IDs DS-Cxx; estados e propriedades comuns DS-020. Componentes usam tokens de superfície, campo, botão e foco; tamanhos adicionais abaixo. Sem duplicar serviços por variante.

| ID / componente | Estrutura e propriedades | Contrato de interação |
|---|---|---|
| C01 Table | columns{id,label,essential,sortable,width}, rows, rowId, sort, selection, page, total, loading, error; header, body, footer | tabela semântica, th/scope, aria-sort; ações em célula com nome da linha; semântica grid só se interação celular exigir; cabeçalho fixo opcional, scroll local, colunas mín. 96px (ações 44px por alvo), reajuste por teclado/alternativa; preservar essenciais, seleção por ID, dados paginados no servidor. |
| C02 Pagination | page, pageSize, total, onChange, options; anterior/próxima, primeira/última quando útil, página atual e intervalo | tabelas/cartões 10,20,50,100,Todos; default técnico 20 quando sem preferência; estantes 1,2,4,8,Todas inicial 2. Todos/Todas carrega progressivamente/virtualiza, não limita silenciosamente; total autorizado; ao filtrar retorna à primeira página; manter foco. |
| C03 FilterBar | fields, values, onApply/onClear, favorites | filtros combináveis, chips de ativos, limpar explícito; favoritos guardam critérios, não resultados; aplicação por botão para grupos complexos e imediata para seleção simples; anunciar total; não apagar caixa atribuída. |
| C04 Search | query, scope, results, loading, onSelect | global/contextual; tipo e contexto para desambiguar; sugestões autorizadas, sem resultados é estado próprio; abrir localização efetiva/detalhe conforme AI-061; Enter pesquisa, Escape fecha sugestões. |
| C05 Card | title, description, content, actions, selected? | padding/card tokens; link ou botão explícito, evitar card clicável com controles aninhados; cards operacionais equivalentes à tabela. |
| C06 List | items, itemId, empty, selection? | ul/ol ou lista semântica; ações por item, virtualização com alternativa navegável e posição anunciada. |
| C07 Tabs | tabs, activeId, onChange | tablist/tab/tabpanel; setas, Home/End; ativação manual quando conteúdo remoto lento; não usar tabs para etapas editáveis; manter foco e estado. |
| C08 Menu/Dropdown | trigger, items{id,label,icon,disabled,action}, open | menu de ações; setas, Escape, retorno ao trigger; navegação usa links e não role menu indiscriminadamente; grupos e separadores; não revelar ações proibidas. |
| C09 Accordion | sections, expandedIds | botão com aria-expanded/controls, heading; conteúdo obrigatório não acessível somente por hover. |
| C10 Breadcrumbs | items, current | nav nomeada, lista de links, aria-current=page; colapsar intermediários em menu quando necessário, manter atual. |
| C11 Modal/Dialog | title, description, open, onOpenChange, actions, size=md; sm=28rem, md=40rem, lg=64rem, xl=80rem | central; max  viewport menos 32px, altura disponível, corpo scroll, cabeçalho/rodapé preservados; modal contém foco e torna fundo inerte, Escape quando seguro; confirmação crítica foco inicial na ação segura; título associado. |
| C12 Drawer | title, open, side=right, width=40rem, modal, actions | documento sempre direita; largura máx viewport, detalhes extensos em rota; modal contém foco, não modal não contém; fechar restaura foco, preserva edição conforme confirmação. |
| C13 Popover | trigger, content, open | informações/controles breves ancorados, reposicionar para não cortar; Escape e retorno foco; usar diálogo se tarefa extensa. |
| C14 Alert | tone, title, description, actions | inline persistente, ícone+texto; role alert só urgência real; aviso não equivale a bloqueio de regra. |
| C15 Toast | tone, message, action?, dismissible=true | feedback transitório, posição inferior direita desktop, inferior tela pequena; informativo/sucesso 5s, pausa em foco/hover, erro/resultado desconhecido persistem até resolução/dispensa segura; ações essenciais ficam também no contexto; sem som. |
| C16 Notification | id, category, priority, read, archived, timestamp, target, group | item com leitura/arquivo separados; prioridades Informativa/Atenção/Crítica; abrir objeto revalida acesso; notificação não resolve evento; agrupamento e retenção conforme DOC-05/07. |
| C17 Form | fields, values, errors, dirty, submitting, onSubmit | seções e fieldset, labels, resumo de erros com links, foco primeiro inválido após envio, preservar entradas; cancelar/fechar confirma descarte se dirty; campos gerados read-only, não enviar edição indevida. |
| C18 Toolbar | primaryAction, secondaryActions, selectionCount, filters | ação principal à direita no desktop, demais agrupadas; em tela pequena quebra ou menu com rótulos; seleção não executa. |
| C19 BulkSelection/BulkActions | selectedIds, scope, eligibleCount, action, results | declarar página ou conjunto filtrado explicitamente; seleção por IDs, revalidar no servidor; mostrar selecionados/elegíveis/impedidos, motivo e resultado individual; atomicidade DOC-05, não prometer sucesso geral. |
| C20 EmptyState | kind=empty/no-results, title, description, action? | distinguir ausência real de filtro sem resultado; limpar filtros ou criar apenas se autorizado. |
| C21 ErrorState | kind=error/denied/offline/conflict/unknown, message, retry? | mensagem segura, código técnico secundário; retry de consulta permitido, mutação desconhecida exige reconciliação; acesso negado não revela existência. |
| C22 MetricCard | label, value, unit, period, source, detailAction? | valor tabular, unidade, recorte; sem ranking; nulo/denominador zero mostra “Não disponível” ou “Não aplicável” conforme catálogo, não 0. |
| C23 ChartContainer | title, series, units, referenceDate, summary, tableData, legend | barras para comparação, linhas para evolução, composição somente se partes de total; eixos/unidade/legenda; barras iniciam zero, sem 3D, padrões/rótulos além de cor, tabela acessível equivalente; filtro/detalhe autorizados; não criar métricas. |
| C24 Container/Section | title?, description?, actions?, children | regiões semânticas, largura fluida, gap/content tokens; seção com heading correto, sem card em todo agrupamento. |

## 7. Estruturas de interface (DS-030–039)

Shell: sidebar esquerda 256px expandida, 80px recolhida, header 64px mínimo, main flexível `min-width:0`, sem largura máxima em consultas extensas; formulários de coluna única até 48rem, múltiplas até 72rem. Sidebar agrupa destinos AI-002, links autorizados, item ativo com fundo selected, faixa de 3px e aria-current; rótulos acessíveis mesmo recolhida. Header: contexto, pesquisa, notificações, conta/preferências; não duplicar destinos. Cabeçalho de página: breadcrumb quando contextual, título 24, descrição opcional, ações; filtros abaixo, conteúdo em seguida. Área de ações mantém ordem lógica do DOM; uma ação principal por tarefa. Layout de consulta: toolbar, filtros, contagem, modo, resultados, paginação. Formulário: grade 2 colunas quando espaço suficiente, campos longos em largura total, ajuda abaixo; ações salvar/cancelar no fim e persistentes apenas quando não ocultam conteúdo. Página administrativa: lista/detalhe, configuração versionada e impacto explícito, não inventar edição livre. Dashboard: grade fluida de métricas e gráficos, filtros comuns, alternativa tabular, data de referência; não misturar com acompanhamento operacional da sétima área. Ambiente e estação compõem objetos de domínio §8, respeitando AI-050/051; não reproduzir inventário de rotas. Tela de autenticação: formulário central até 28rem, sem autocadastro, recuperação aprovada, erros sem enumeração. Sessão: aviso previsto RNF-008 (5 min antes da expiração por inatividade conforme política aplicável); não contar SSE como atividade, não deslocar caixa ao sair.

## 8. Componentes de domínio (DS-D01–D16)

Todos recebem `entityId` estável, projeção autorizada, `allowedActions` e `onIntent` tipados quando interativos. Identidade, etapa, status, condição, localização, atribuição, custódia e produção são dados distintos; nenhuma inferência pelo desenho. A representação 2D usa HTML/CSS/SVG; SVG decorativo aria-hidden, ação em botão/link semântico. Estado de atualização não altera posição registrada. Alternativa tabela/cartão e ação por teclado/botão para toda movimentação aplicável. Usar tokens operacionais §2.4, nunca cor para autorização.

| ID / componente | Estrutura e variantes | Contrato |
|---|---|---|
| D01 Shelf | header projeto/setor/letra/etapa/intervalo, grid 5×8, ocupação e contagens, regular/pending | estrutura cor do projeto, pendências neutras; 40 posições; ordem/numeração e filtros AI-052; estante vazia oculta inicialmente, toggle; não compactar regular; paginação C02. |
| D02 ShelfSlot | position, box?, availability, reason?; empty/occupied/filtered | 64×72px mínimo, posição textual, vazio distinguível; consulta da ausência autorizada; esmaecer não correspondentes sem ocultar identificação, opção ocultar sem renumerar; não apresentar vazio como destino válido automaticamente. |
| D03 Box | identifier, stage, project, derivedSituation, indicators, location, progress; compact/operational/detail | frontal, cor predominante etapa, placa neutra, texto completo; compact 64×72 mínimo, operational 112×112, detail largura fluida; pendências faixa projeto; consulta abre modal, não assume; seleção e elegibilidade separadas. |
| D04 BoxInspection | box, documents, actions, history, custody | Modal central C11 lg; identidade, contexto, localização, etapa, condições, progresso, documentos; rota equivalente; retorno à origem/foco; movimento DOC-09. |
| D05 Document | identifier, metadataSummary, activityStatus, stage, seals, presence, urgentIndicator?; compact/list/detail | ícone folha sem simular conteúdo real, identificação acessível completa; status texto/ícone, selos independentes; abrir drawer; sem PDF armazenado ou preview inventado. |
| D06 DocumentDrawer | document, metadataSchema, derivedIdentifiers, history, activity, custody, production | Drawer direito C12; 40rem padrão; cabeçalho identidade e condições; seções dados/atividades/histórico/custódia/produção conforme autorização; campos gerados somente leitura, metadados editáveis por versão; rota própria. |
| D07 OperationalSeal | type, active, cause?, count?, detailLevel | etiqueta/carimbo retangular radius-sm, contorno e rótulo oficial; três níveis §8.2; não editar via badge; histórico de atribuição/remoção. |
| D08 Workstation | worker, context, assignedBox?, urgentDocuments, progress, connectivity, availability, occupancy | bancada neutra, nome, condições independentes; própria estação e acompanhamento autorizado; sem simular equipamento/local físico; uma caixa regular ativa, urgentes sem limite artificial. |
| D09 Workbench | assignedBox, documentList, actions, selection | área de trabalho da estação, destaca caixa atribuída independentemente de filtro; lista e progresso, ações individuais/lote; origem/destino mantêm posição numérica; não mover ao concluir último documento. |
| D10 StageLabel | stageId, label, icon, accent | texto, ícone de catálogo autorizado, faixa de etapa; não inferir ordem pela cor; versão aplicável. |
| D11 ProjectSectorLabel | project, sector, composition?, accent | identificação textual, faixa do projeto; setor/composição textuais; não gerar novo escopo de autorização por cor. |
| D12 WorkerIndicators | availability, connectivity, occupancy, registration | quatro rótulos independentes, ícones e textos; não fundir em único sinal verde/vermelho nem inferir produtividade. |
| D13 ShipmentTransport | direction, shipmentSummary, confirmedState, action | caminhão 2D com rótulo entrada/saída, acesso a remessas/devoluções; sem GPS, não animar confirmação fictícia. |
| D14 Environment/PendingArea | sections, context, counts, items | sete áreas AI-050 ou cinco AI-051 conforme ambiente; pendências compartilhadas por setor, ordem entrada mais antiga inicial, escolha livre elegível; composição responsiva. |
| D15 ProductionSummary/Eligibility | referenceDate, sector, projects, eligibility, reservation, totals, registrationState | consulta virtual de elegíveis, seleção manual, quantitativos caixas/documentos/páginas, distinguir elaboração/confirmado/fechado/correções conforme fonte; histórico autorizado; não criar estante, etapa ou selo de produção. |
| D16 OperationalPriority/Impediment | notificationPriority? (somente contexto de notificação), seal?, cause, presence, allowedActions | urgência documental oficial via selo, pendência e impedimento com motivo, ausência física separada; prioridade de notificação é outra dimensão; nenhum novo nível de prioridade documental sem decisão normativa. |

### 8.1 Status, situações e disponibilidade

| Dimensão / valor | Tom e ícone (texto obrigatório) |
|---|---|
| Atividade AGUARDANDO | neutral · schedule |
| Atividade EM EXECUÇÃO | info · play_arrow |
| Atividade INTERROMPIDO | warning · pause |
| Atividade CONCLUÍDO | success · check_circle |
| Atividade REPROVADO | error · error |
| Caixa DISPONÍVEL | neutral · inventory_2 |
| Caixa EM EXECUÇÃO | info · play_arrow |
| Caixa EM PENDÊNCIAS | warning · warning |
| Caixa APTA PARA ENCAMINHAMENTO | info · move_to_inbox |
| Caixa CONCLUÍDA | success · check_circle |
| Caixa DEVOLVIDA | neutral · local_shipping |
| Conectividade online / offline / sem acesso direto / reconectando | success wifi / neutral wifi_off / neutral person / info sync, com rótulos distintos |
| Disponibilidade, ocupação e situação cadastral | rótulo de fonte; neutral padrão; warning para impedimento confirmado, sem inferência por conectividade |

Precedência de situação da caixa exclusivamente PC-03.03 (DOC-01 §07); não calcular por prioridade cromática. Caixa não possui status REPROVADO. Cancelamento e retirada não são status de atividade. Produção exibe situação própria textual, sem selo adicional. Feedback de sucesso de ação não implica conclusão integral. Cor de etapa/projeto não determina tom de status.

### 8.2 Selos e indicadores

| Selo | Tom | Ícone |
|---|---|---|
| URGENTE | warning | priority_high |
| PENDENTE | warning | schedule |
| REPROVADO | error | error |
| CANCELADO | neutral | block |
| RETIRADA | info | local_shipping |

Compacto: ícone distinto, contagem quando agregado, nome acessível e legenda disponível; operacional: rótulo completo; detalhado: rótulo, causa, momento, estado e histórico autorizado. Não suprimir múltiplos selos compatíveis; se espaço insuficiente, resumo “+N” acessível e expansão com todos. Caixa mostra indicadores derivados dos documentos (ex.: “2 documentos reprovados”), nunca selo que atribua reprovação própria; cancelamento da entidade conforme regra específica. Urgência não implica ausência física ou prioridade de toda caixa. Resolver um impedimento não remove outros. Notificações: Informativa info, Atenção warning, Crítica error; não confundir com urgência documental ou resultado do comando. Indicadores de produção distinguem contabilizado, elegível, reservado e condições conforme projeção oficial, sem introduzir enumeração persistida por UI.

## 9. Responsividade (DS-040)

Desktop First em composição, CSS pode usar media queries min-width para implementação. Breakpoints legados 40/48/64/80/96rem (640/768/1024/1280/1536px a 16px), tokens `breakpoint-sm/md/lg/xl/2xl`. Acima de 1280: sidebar expandida conforme preferência, grade operacional ampla; 1024–1279: sidebar recolhida por padrão de dispositivo, grade adapta; 768–1023: navegação em painel acionável, duas colunas quando cabem; abaixo de 768: coluna única, header reorganiza ações, drawer/modal largura disponível, filtros expansíveis; abaixo de 640: padding 12px, ações quebram linhas. Preferência de menu não impede fallback responsivo. Estantes mantêm 8 colunas em região rolável local, com alternativa cartões/tabela, não deformar caixas nem mudar posições. Tabelas extensas scroll horizontal localizado, preservar colunas essenciais e alternativa de consulta; sem rolagem horizontal da página para conteúdo comum. Modal/drawer max-height viewport dinâmica, corpo rolável, foco nunca encoberto por cabeçalho/rodapé. Não impor largura mínima de viewport; testar 320px de largura/256px de altura conforme RNF-070 e desktop representativo. Não remover função autorizada por tamanho de tela. R: 1280×720 e 1920×1080 como casos de desenvolvimento, não capacidade homologada.

## 10. Acessibilidade (DS-050)

Objetivo WCAG 2.2 AA, RNF-064–074 e complementações DOC03:05.04/06/07. Contraste mínimo 4,5:1 texto comum, 3:1 texto grande e componentes/gráficos essenciais conforme critérios e exceções. Texto grande não é qualquer heading: respeitar tamanho e peso aplicáveis. Medir pares reais após composição de camadas, ambos temas, estados e paleta operacional. Alvos principais 44×44 CSS px (referência SROD), compactos com alternativa acessível e atendimento separado do critério 2.5.8 (24×24 ou exceções normativas). Zoom e ampliação de texto 200%, escala interna 100–150%, sem bloquear zoom do navegador; refluxo conforme §9. Ordem de foco segue ordem visual lógica; Tab/Shift+Tab, Enter/Space, setas conforme widget, Escape para dispensar; sem atalhos adicionais de produtividade. Skip link para conteúdo principal; foco visível e não encoberto; retorno à origem ou controle equivalente se origem removida. Sem depender de drag/drop, hover, cor, forma, movimento ou áudio. Rótulos e instruções persistentes, erros associados, regiões live polite para resultados e assertive apenas urgência efetiva; atualização externa não rouba foco. Gráficos com alternativa tabular e resumo. Testar NVDA/Narrador, VoiceOver, TalkBack e Orca quando aplicável conforme matriz RNF; usuários representativos quando viável; não coletar diagnósticos. Não declarar conformidade antes de evidências.

## 11. Interações e integração (DS-060)

| Situação | Contrato de apresentação |
|---|---|
| Consulta | Abrir detalhe sem atribuir/mover; preservar filtro, paginação, seleção, scroll, foco se válidos. |
| Preparação | Mostrar entidade, contexto, ação, destino e consequências; motivo/observação quando exigidos pelo FLO; não adicionar motivo obrigatório sem regra. |
| Confirmação | Ação explícita proporcional ao impacto; botão com verbo específico (“Encaminhar caixa”, “Confirmar produção”); ação segura cancelar/voltar; sem confirmação redundante de consulta. |
| Ação destrutiva/irreversível | Dialog, impacto, itens afetados, motivo conforme norma; danger apenas quando apropriado; cancelamento/estorno não significam exclusão. |
| Processamento | Desabilitar repetição incompatível, manter referência e feedback, permitir tarefas independentes; não simular percentual. |
| Sucesso | Só confirmação oficial RNF-037; atualizar projeção e histórico autorizado; toast complementar. |
| Rejeição | Preservar origem e entradas válidas, explicar condição corrigível; não revelar informações protegidas. |
| Resultado desconhecido | “Confirmação pendente — verificando resultado”; não declarar falha/sucesso, não reenviar sem FLO-057; apresentar reconciliação autorizada. |
| Lote | Resumo de escopo/contagens, resultado por unidade e sucesso parcial apenas quando permitido; não repetir itens já confirmados. |
| Conflito/revisão | Aviso contextual, dados atuais e edição preservada quando seguro; revalidar revisão, autorização e condições antes de nova confirmação; não sobrescrever silenciosamente. |
| Conexão perdida | Banner persistente, impedir confirmação sem backend; sem fila de mutações offline; reconectar e reconciliar; atribuição permanece. |
| Tempo real | Atualização autorizada via projeção/consulta, manter foco, seleção e edição, anunciar mudança pertinente sem duplicidade; sinal discreto, não substituir dados em edição. |
| Não autorizado | Ocultar ações/destinos; servidor nega e não envia dados; impedimento de ação autorizada pode ser explicado quando seguro. |
| Formulário | Validação auxiliar cliente e obrigatória servidor; mensagens junto ao campo e resumo; zero/falso válidos; metadados pela versão, campos gerados somente leitura. |
| Dados/formatos | pt-BR, data dd/mm/aaaa, hora 24h, America/Sao_Paulo; separar data efetiva/registro; números com separadores brasileiros, sem modificar precisão; desconhecido distinto de zero; copiar identificador integral. |

Operações utilizam os casos de uso DOC-05 e contratos DOC-06; nenhuma prop, animação, posição arrastada ou badge substitui autorização, elegibilidade, transação ou registro físico confirmado. Atualização de UI não cria evento de negócio. Não adicionar sons, gamificação, ranking, alerta por indicador ou previsão de conclusão.

## 12. Organização técnica (DS-070)

Next.js/React/TypeScript/Tailwind CSS conforme DOC-00 §22 e decisão 15.04. CSS custom properties como fonte de tokens; globals.css demonstra Tailwind 4 (`@theme static`), R manter integração compatível com versão instalada, sem fixar dependência nova neste documento. Tokens semânticos resolvidos em runtime por tema; utilitários Tailwind referenciam tokens, sem congelar valores claros em build. Organização conceitual `design-system/tokens`, `ui`, `patterns`, `domain`, `docs`, `playground`; movimento em módulo separado; estrutura definitiva DOC-11. Componentes base não importam serviços de domínio; compostos usam base; domínio recebe projeções e callbacks de aplicação; lógica operacional em serviços/backend. TypeScript estrito, unions de variantes, sem `any` para estado de domínio; documentar props, defaults, eventos, estados e exemplos. Não criar componente duplicado por página/perfil; extensão por composição, variante só quando recorrente e semanticamente equivalente. Novo componente exige necessidade, verificação de existente, contrato, tokens, acessibilidade, demonstração e testes. Playground próprio com controles de props, tema, densidade, escala, estados, código de uso copiável e dados fictícios; não expor dados ou operações reais, nem acesso operacional desnecessário. Markdown permanece fonte normativa; exemplos não substituem regra. Testes de regressão visual, interação, teclado, leitor, responsividade, contraste, desempenho, integração e E2E conforme DOC-03. Não impor ferramenta de testes ou biblioteca de animação antes do documento responsável. CSS de impressão legado (A4, grade de etiquetas, barcode) não é automaticamente contrato aprovado; especificações de impressão somente quando rastreadas a RF/decisão aplicável, sem introduzir funcionalidade por CSS histórico.

## 13. Auditoria, decisões e pendências

### 13.1 Rastreabilidade dirigida

| Bloco | Fontes / critérios a executar |
|---|---|
| DS-001–019 | DOC-00 §§18–20; DOC-14 13,14.01–15,14.17; globals.css §§1–16; RNF-065,070,071,074. Validar tokens, temas, tipografia, controles e contraste. |
| DS-020/B/C | DOC-00 §19; DOC-07 AI-060–064,081–083; DOC-03 RNF-025,064–074; testar variantes, teclado, filtros, paginação, estados. |
| DS-030–039 | DOC-07 AI-001–004,050–054,070–072,080–083; verificar entradas por perfil, menu, rotas e layouts sem novos destinos. |
| DS-D01–D16 | DOC-00 §§6–12,21; DOC-01 RN-010,035–080,081–082,105–106 e complementações; DOC-06 §§3–7; DOC-07 AI-050–055,071; DOC-14 04,05,09,14.26–38,17; conferir lacunas, 40 posições, consulta sem atribuição, selos independentes e produção separada. |
| DS-040/050 | DOC-03 RNF-064–074 e DOC03:05.04/06/07; AI-083; teste de zoom, foco, alvos, leitor e refluxo. |
| DS-060 | DOC-04 §§3–4; DOC-05 FLO-055–057 e §10; DOC-03 RNF-031–043; DOC-06; AI-063–064,080,090; teste de perda de resposta, rejeição, lote, revogação e reconexão. |
| DS-070 | DOC-00 §§19,21–22; DOC-14 14.14–15,14.35–38,15.04–07; verificar separação e playground. |

Referências por domínio, não certificação individual de todos os vínculos normativos. Antes de implementar comando, consultar regra, RF, PER, FLO e complementações específicas.

**Conferência efetivamente realizada:** leitura dos arquivos fornecidos e confronto dirigido das disposições de interface; contagem de IDs únicos (21 básicos, 24 compostos, 16 de domínio). Cálculo de luminância relativa dos 32 pares explícitos de cor/conteúdo das tabelas §§2.3–2.4 (12 pares de identidade/interação e 20 de feedback): mínimo 5,02:1, acima de 4,5:1 para esses pares estáticos. Não abrange combinações de estados, camadas, bordas, textos sobre outras superfícies ou renderização. Nenhum teste de aplicação executado.

### 13.2 Decisões técnicas aprovadas nesta edição

DS-A01: Material Symbols Outlined principal, SVG próprio de domínio; fundamentado no CSS fornecido e 14.11. DS-A02: paleta semântica claro/escuro completa, paleta operacional controlada e fallback neutro; identidade original preservada. DS-A03: geometria, densidade, alvos, tipografia e aliases; prioridade à referência 44px para principais. DS-A04: default 20 em tabelas/cartões sem preferência, valores já aprovados mantidos; tamanhos de painéis, sidebar e breakpoints. DS-A05: mapeamento visual de status/selos, contratos de componentes, feedback, organização e playground. DS-A06: passo 10% para escala, toast 5s não essencial, fallback responsivo; decisões reversíveis de apresentação. Nenhuma amplia permissão ou cria regra operacional.

### 13.3 Inconsistências tratadas

- CSS anterior tem `font-size-section-title` de 16px; DOC-00 exige 20px para seção. Corrigido no contrato; componente permanece 16px.
- CSS usa altura md 40px e controles xs/sm menores; referência SROD 44px para ações principais prevalece. Compactos limitados a contexto com alternativa.
- CSS possui apenas `color-scheme: light`; completado tema escuro e automático. Pares de cor revistos; não presumir contraste de todo uso legado.
- CSS contém duração 0/100/150/200/300/500ms, divergente da escala preliminar aprovada 0/150/250/350/500; encaminhar ao DOC-09, não importar automaticamente.
- CSS contém aliases de fontes/cores e escalas paralelas; centralizar por hierarquia §2, preservar somente aliases compatíveis. Impressão legada não comprova decisão funcional.

### 13.4 Pendências e limites

DS-P01: validar contraste em componentes renderizados, estados, zoom e tecnologias assistivas; auditoria documental não é homologação. DS-P02: valores reais de cores/ícones de cada projeto/etapa e eventual mapeamento legado dependem da configuração autorizada; paleta e fallback definidos. DS-P03: prioridade documental independente do selo URGENTE não confirmada nas fontes normativas; não implementar novo campo/nível a partir de referência histórica de UI. DS-P04: contratos específicos de movimento ao DOC-09; versões e dependências finais ao DOC-11. DS-P05: preservar AI-P01–P03, LD-01–08, L05-01–06 e demais limitações DOC-14 §12.2; em particular INC-01 (versão oficial DOC-04) e INC-02 (cardinalidade remessa/recebimentos), sem resolver por interface. DS-P06: arquivos v2.0 identificados como reestruturações; confirmar situação na harmonização. Referências históricas originais não anexadas integralmente; não certificar recuperação de todas as decisões ou vínculos. Nenhuma pendência de apresentação acima impede aprovação do contrato, mas implementação afetada depende da respectiva resolução quando impeditiva.

Emissão oficial v1.0 em 18/12/2026, mediante aprovação expressa “Documento aprovado”. Registrar decisões DS-A01–06, pendências e referências no DOC-00/14 conforme registro de emissão; DOC-09 recebe movimento e divergência da escala CSS; DOC-11 recebe organização técnica. Não alterar fontes nesta etapa. Não autoriza implantação nem declara testes executados.

## 14. Registro de emissão e harmonização

**Data:** 18/12/2026. **Aprovação expressa:** “Documento aprovado”.

- DOC-08 v1.0 oficial; destino `docs/SROD-DOC-08.md`. Preservado o conteúdo normativo aprovado; alterações editoriais exclusivamente de situação e vigência.
- DOC-00 §§18–22: referenciar DOC-08 como fonte normativa de identidade, tokens, componentes, responsividade, acessibilidade e interação.
- DOC-14: incorporar DS-A01–06 como aprovadas, conforme DOC-08 §13.2; preservar DS-P01–06 (§13.4), AI-P01–03, LD-01–08, L05-01–06, INC-01 e INC-02 e demais limitações anteriores.
- DOC-09: detalhar movimento, respeitando preferências e estados do DOC-08; considerar divergência da escala legada 0/100/150/200/300/500 ms em relação à referência aprovada 0/150/250/350/500 ms.
- DOC-11: incorporar contratos de organização técnica, tokens, componentes e Playground, sem antecipar versões de dependências.

Nenhuma fonte anterior foi modificada. DOC-00–05 e DOC-14 v2.0 continuam com situação a confirmar conforme seus cabeçalhos. Este registro não constitui homologação técnica, certificação de acessibilidade ou autorização de implantação. Não resolve pendências impeditivas por decisão de interface.
