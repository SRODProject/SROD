# SROD-DOC-02 — Requisitos Funcionais

**Versão:** 2.0 | **Data:** 18/12/2026 | **Situação:** reestruturação para aprovação; não substitui a edição oficial até aprovação expressa.

**Fonte:** SROD-DOC-02_v1.1.md. **Destino:** `docs/SROD-DOC-02.md`.

Capacidades observáveis e critérios de aceitação. RF-001–102 estáveis. Aplicar integralmente as RN referenciadas no DOC-01, as condições posteriores e DOC-04/DOC-05. Cenários não executados.

Aplicar o conjunto DOC-00 a DOC-05 e DOC-14. IDs preservados; decisões posteriores expressas prevalecem no próprio escopo. Não inferir autorização, regra ou requisito a partir de associação editorial. Conflitos e pendências impeditivas devem ser resolvidos antes de implementar a parte afetada. As limitações anteriores permanecem (DOC-14 §12.2). Menções a emissões, auditorias e versões anteriores são históricas, não certificações desta reestruturação. Referências a seções suprimidas devem ser consultadas na versão-fonte identificada no cabeçalho.

## 06. Catálogo funcional por domínio e módulo

### 06.01. Estrutura institucional

**Módulo:** Clientes, setores, projetos e composições

#### RF-001 — Configurar contextos institucionais

**Cenário verificável de aceitação:** Cadastrar documento avulso sem caixa ou com projeto incompatível: rejeitar; com vínculos válidos, preservar cliente, setor, projeto e caixa.

**Descrição funcional:** O SROD deverá permitir administrar clientes, setores, projetos e composições e selecionar vínculos compatíveis no cadastramento de materiais.

**Rastreabilidade:** RN-001, RN-002, RN-003, RN-004, RN-005, RN-006.

**Atos complementares — referências de consulta:** PC-01.04, PC-04.04, PC-04.11, EF-01.

**Harmonização de escopo e aceitação:** A configuração institucional não substitui a validação da remessa (RF-038), da composição da etiqueta (RF-006) nem da versão do fluxo (RF-010/012).

#### RF-002 — Preservar identidade e vínculos

**Cenário verificável de aceitação:** Transferir documento entre caixas compatíveis: manter ID, etiqueta e origem; novo recebimento real: gerar nova identidade e etiqueta.

**Descrição funcional:** O SROD deverá manter identidade interna imutável e relações de origem e atuais consultáveis, distinguindo novo recebimento de correção ou transferência e as dimensões operacionais independentes.

**Rastreabilidade:** RN-007, RN-008, RN-009, RN-010, RN-011, RN-012.

**Atos complementares — referências de consulta:** PC-01.11, PC-02.05, PC-04.12, PC-04.13, PC-04.21, EF-01.

**Cenário de aceitação complementar:** Novo recebimento físico real no mesmo setor ou em outro: criar novo registro e etiqueta; vínculo histórico facultativo quando identificado (PC-04.21). Transferência compatível: preservar origem e identidade.

### 06.02. Identificação e cadastro

**Módulo:** Caixas, documentos e geração

#### RF-003 — Atribuir identidade interna

**Cenário verificável de aceitação:** Criar entidades sucessivas com lacuna de sequência: IDs distintos e imutáveis, sem exigir preenchimento da lacuna.

**Descrição funcional:** O SROD deverá gerar identificadores numéricos sequenciais únicos para entidades de domínio com identidade própria, admitindo lacunas e distinguindo identificadores técnicos.

**Rastreabilidade:** RN-013, RN-014.

**Atos complementares — referências de consulta:** PC-01.11.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.11:** Entidades com identificadores internos numéricos: B — Entidades de domínio com identidade própria e persistente, preservando a independência dos identificadores técnicos.

#### RF-004 — Numerar caixas

**Cenário verificável de aceitação:** Cadastrar F001 e F1000 no mesmo contexto: aceitar números válidos; repetir F001 no mesmo setor/projeto: rejeitar.

**Descrição funcional:** O SROD deverá permitir definir número positivo autorizado, formatar com pelo menos três dígitos e validar unicidade e sequência por setor, projeto e composição.

**Rastreabilidade:** RN-015, RN-016, RN-017, RN-018, RN-019.

**Atos complementares — referências de consulta:** PC-01.04.

#### RF-005 — Alterar identificação de caixa

**Cenário verificável de aceitação:** Renumerar caixa não devolvida com autorização: manter ID e etiquetas; tentar reutilizar número cancelado ou alterar letra ordinariamente após primeiro documento: rejeitar.

**Descrição funcional:** O SROD deverá permitir alteração autorizada de número até devolução, preservar identificadores e histórico, bloquear alteração ordinária de composição após primeiro documento e reservar números cancelados.

**Rastreabilidade:** RN-020, RN-021, RN-022.

**Atos complementares — referências de consulta:** PC-01.04, PC-01.07, PC-01.08, PC-01.15.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.15:** Reposicionamento após alteração do número da caixa: B — Recalcular a posição virtual pela numeração vigente e registrar expressamente a reorganização física quando necessária, preservando etapa, atribuição, ID e histórico.

#### RF-006 — Emitir etiqueta documental

**Cenário verificável de aceitação:** Emitir etiqueta com código setorial de largura configurada: concatenar projeto, composição, cinco dígitos e ano, sem número de caixa; impedir reutilização histórica.

**Descrição funcional:** O SROD deverá gerar etiqueta sem separadores com código setorial configurável, projeto 01–99, composição A–Z, sequencial de cinco dígitos e ano AAAA no fuso operacional; reiniciar sequência por escopo e ano, sem reutilização.

**Rastreabilidade:** RN-023, RN-024, RN-025, RN-026, RN-027.

**Atos complementares — referências de consulta:** PC-01.01, PC-01.02, PC-01.03, PC-01.04, PC-01.05, PC-01.07, PC-06.01, EF-02.

**Especificação/aceitação complementada nesta auditoria:** Na RN-023, interpretar a expressão histórica “letra do setor” conforme PC-01.02 e PC-06.01: código setorial configurável, não vazio, único entre setores e sem largura global fixa; validar segundo configuração autorizada (limites técnicos no DOC-06). Aplicar EF-02: reservar códigos setoriais, de projeto e composição utilizados em etiquetas; impedir reutilização por outra entidade no mesmo escopo. Testar unicidade dos códigos e emissão concorrente; não reutilizar etiqueta cancelada.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.01:** Formato do ano na etiqueta: B — Quatro dígitos (AAAA).
- **PC-01.02:** Código operacional do setor: C — Código configurável sem formato global.
- **PC-01.03:** Código operacional do projeto na etiqueta: A — Dois dígitos, de 01 a 99, com unicidade dentro do setor.
- **PC-01.04:** Código da composição documental: A — Uma letra maiúscula de A a Z, única dentro do projeto no setor.
- **PC-01.05:** Separadores da etiqueta: A — Sem separadores, conforme os exemplos do DOC-00.
- **PC-01.07:** Alteração dos códigos de setor, projeto e composição já utilizados: B — Bloquear alterações ordinárias após a primeira emissão, admitindo procedimento excepcional autorizado e rastreável sem edição direta de etiquetas.
- **PC-06.01:** Validade e unicidade dos códigos setoriais: B — Exigir códigos não vazios, únicos entre setores e validados conforme configuração autorizada, sem largura global fixa. Detalhar caracteres, normalização e limites técnicos no DOC-06.
- **EF-02:** Reserva histórica dos códigos institucionais: Impedir a reutilização de códigos de setor, projeto e composição já utilizados em etiquetas para identificar outras entidades dentro do mesmo escopo.

**Harmonização de escopo e aceitação:** O código setorial configurável substitui a expressão histórica “letra do setor” da RN-023; reserva histórica e alteração excepcional são obrigações distintas. A correção de etiqueta segue RF-009.

#### RF-007 — Controlar exaustão de etiquetas

**Cenário verificável de aceitação:** Alcançar 95000: comunicar alerta; após emissão de 99999, impedir nova etiqueta no escopo até configuração autorizada.

**Descrição funcional:** O SROD deverá alertar responsáveis quando a sequência alcançar 95000 (95%) e bloquear novas emissões após a emissão de 99999 até configuração autorizada.

**Rastreabilidade:** RN-028.

**Atos complementares — referências de consulta:** AJ-01, PC-01.06.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.06:** Limiar de alerta de exaustão: C — 95% da capacidade.
- **AJ-01:** Alerta de exaustão do sequencial (RN-028): RN-028 · DOC-00 §07 A regra determina o bloqueio da emissão quando atingir 99999, mas não explicita a emissão do alerta. Proposta Acrescentar: “A exaustão deverá ser comunicada aos responsáveis autorizados, exigindo nova configuração autorizada.” O limiar de alerta antecipado permanecia pendente no momento do AJ-01; posteriormente definido em 95% (PC-01.06).

#### RF-008 — Configurar identificadores derivados

**Cenário verificável de aceitação:** Alterar fórmula de ID GPE: validar prévia e publicar versão; registros anteriores não mudam automaticamente; edição direta rejeitada.

**Descrição funcional:** O SROD deverá gerar ID GPE Interno e nomenclatura PDF conforme fórmulas versionadas por projeto, com prévia, validação e histórico, sem edição direta nem regeneração automática de registros anteriores.

**Complementação funcional aprovada:** 06.05, 06.08 (§10.8): prévia e validação de dependências das fórmulas; transformações derivadas não exigem alteração do metadado original.

**Rastreabilidade:** RN-029, RN-030, RN-031.

**Atos complementares — referências de consulta:** AJ-02, PC-01.07, PC-01.09, PC-01.10.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.09:** Fórmulas do ID GPE Interno e nomenclatura PDF: B — Fórmulas configuráveis por projeto, com definição concreta durante sua preparação cadastral.
- **AJ-02:** Configuração das regras de geração (RN-030): RN-030 · DOC-00 §07 O Documento Mestre prevê também a prévia dos identificadores gerados. Proposta Manter a regra de configuração e versionamento. Encaminhar a funcionalidade de prévia ao DOC-02, vinculada à RN-030, sem acrescentar obrigação de interface à regra de negócio.

#### RF-009 — Corrigir dados e identificadores

**Cenário verificável de aceitação:** Corrigir campo sem impacto na etiqueta: preservar etiqueta; correção que altera composição da etiqueta: substituir cadastro com vínculo histórico.

**Descrição funcional:** O SROD deverá cancelar e substituir registro quando a etiqueta for afetada, vinculando históricos e validando atividades aproveitáveis; preservar etiqueta em correções e transferências compatíveis, permitindo regeneração controlada dos demais campos gerados.

**Complementação funcional aprovada:** 06.05, 06.07 (§10.8): preservar valores históricos e aplicar correção conforme impacto na etiqueta.

**Rastreabilidade:** RN-032, RN-033, RN-034.

**Atos complementares — referências de consulta:** PC-01.07, PC-01.08, PC-01.10, PC-03.14, PC-03.22, PC-04.11, PC-04.16, PC-05.13.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.08:** Correção excepcional da composição de caixa com documentos: C — Aplicar cancelamento e novo registro aos documentos cuja etiqueta seja afetada, com vínculo histórico e análise das dependências operacionais.
- **PC-01.10:** Correção de metadados utilizados em campos gerados: C — Preservar a etiqueta conforme suas regras específicas; permitir regeneração controlada do ID GPE Interno e nomenclatura PDF mediante configuração aplicável, validação e histórico.
- **PC-03.14:** Correção cadastral com substituição de registro: B — Vincular os registros, reconciliar a identidade física e exigir validação expressa das atividades aproveitáveis; tratar produção e devoluções pelas regras específicas.
- **PC-03.22:** Falha identificada no Cadastramento: B — Utilizar validação e correção cadastral, incluindo cancelamento e novo registro quando a etiqueta for afetada.

**Harmonização de escopo e aceitação:** A substituição é cadastral, não nova entrada física; não duplica custódia nem produção. A regeneração de campos derivados que não afetem etiqueta deve preservar a etiqueta. Consultar RF-048/058.

### 06.03. Fluxos operacionais

**Módulo:** Etapas e versões

#### RF-010 — Configurar sequência operacional

**Cenário verificável de aceitação:** Tentar publicar fluxo sem CQ ou com Validação antes de Digitalização: rejeitar; fluxo anterior continua determinando adjacências dos materiais vinculados.

**Descrição funcional:** O SROD deverá permitir configurar fluxo ordenado por setor, com cadastramento inicial, seis etapas obrigatórias, arquivamento opcional e dependências aprovadas; calcular adjacências pela versão aplicável e separar logística e produção do fluxo.

**Rastreabilidade:** RN-035, RN-036, RN-037, RN-038, RN-039, RN-040, RN-041, RN-042, RN-043, RN-044.

**Atos complementares — referências de consulta:** PC-02.01, PC-02.02.

**Especificação/aceitação complementada nesta auditoria:** Aplicar matriz PC-02.02: Higienização após Cadastramento; Digitalização após Higienização; Validação e Remontagem após Digitalização; CQ após Digitalização e Validação; Arquivamento após Remontagem e CQ. Cadastramento inicial e dependências de etapas adicionais configuradas. Rejeitar configuração incompatível.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.01:** Flexibilidade de ordenação das etapas: B — Ordem configurável por setor, respeitando uma matriz obrigatória de dependências.
- **PC-02.02:** Matriz mínima de dependências: A — Adotar integralmente a matriz proposta na seção 5.1.

**Harmonização de escopo e aceitação:** A matriz mínima tem os seis estágios obrigatórios; Arquivamento opcional depende de Remontagem e CQ. Cadastramento é inicial; Higienização sucede Cadastramento; Digitalização sucede Higienização; Validação e Remontagem sucedem Digitalização; CQ sucede Digitalização e Validação. Não impor paralelismo.

#### RF-011 — Administrar catálogo de etapas

**Cenário verificável de aceitação:** Desativar etapa utilizada: impedir nova inclusão, preservar versões anteriores; excluir etapa com histórico: rejeitar.

**Descrição funcional:** O SROD deverá permitir criar, configurar, desativar e excluir etapas conforme autorização e dependências, preservando execução em versões anteriores e histórico.

**Rastreabilidade:** RN-045, RN-046, RN-047.

**Atos complementares — referências de consulta:** PC-01.14, PC-02.03, PC-02.08.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.03:** Inclusão de etapas adicionais: B — Permitir etapas adicionais provenientes do catálogo central, mediante autorização, definição de dependências e nova versão do fluxo.
- **PC-02.08:** Desativação de etapa utilizada por versões anteriores: B — Impedir sua inclusão em novas configurações, preservando sua execução nas versões anteriores em que permaneça aplicável, salvo migração autorizada.

#### RF-012 — Versionar e migrar fluxos

**Cenário verificável de aceitação:** Publicar versão estrutural: caixas anteriores mantêm versão; migração autorizada preserva somente atividades equivalentes válidas.

**Descrição funcional:** O SROD deverá criar versão para alterações estruturais, aplicar versão vigente a novas caixas e preservar versão existente; permitir migração autorizada com análise de compatibilidade e preservação de atividades válidas.

**Rastreabilidade:** RN-048, RN-049, RN-050, RN-051, RN-052.

**Atos complementares — referências de consulta:** PC-02.03, PC-02.04, PC-02.05, PC-02.06, PC-02.07, PC-02.08, PC-02.10.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.06:** Preservação de atividades durante migração: B — Preservar atividades reconhecidas como equivalentes e válidas; registrar as novas obrigações e eventuais incompatibilidades, sem conclusões fictícias.
- **PC-02.07:** Alterações que exigem nova versão estrutural: B — Alterações de ordem, composição de etapas, dependências ou significado operacional; mudanças exclusivamente visuais não exigem nova versão estrutural.

### 06.04. Execução documental

**Módulo:** Cadastro, atribuição e atividades

#### RF-013 — Cadastrar documentos e encerrar caixa

**Cenário verificável de aceitação:** Encerrar cadastramento de caixa: exigir ação explícita; reabrir sem autorização: rejeitar; não encerrar remessa automaticamente.

**Descrição funcional:** O SROD deverá permitir cadastrar documentos por operador autorizado, confirmar encerramento cadastral da caixa e reabrir mediante autorização e análise de dependências; disponibilizar para etapa seguinte conforme encaminhamento aplicável.

**Complementação funcional aprovada:** 06.01–06.08 (§10.8): apresentar campos aplicáveis à versão do projeto/composição e impedir confirmação incompleta.

**Rastreabilidade:** RN-053, RN-054.

**Atos complementares — referências de consulta:** PC-02.04, PC-02.09, PC-02.10.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.04:** Documento incluído em caixa de versão anterior: B — Adotar a versão aplicável à caixa, quando a inclusão for autorizada.
- **PC-02.09:** Encerramento do cadastramento da caixa: B — Exigir confirmação expressa da finalização do conjunto documental da caixa, independentemente do encerramento de toda a remessa.
- **PC-02.10:** Inclusão de documentos após encerramento cadastral da caixa: B — Exigir reabertura autorizada, análise da situação operacional e tratamento das atividades aplicáveis, sem regressão automática dos documentos existentes.

**Harmonização de escopo e aceitação:** Encerrar cadastro da caixa não encerra a remessa; novo documento autorizado em caixa de versão anterior adota a versão da caixa. A reabertura não provoca regressão automática.

#### RF-014 — Consultar e assumir caixa

**Cenário verificável de aceitação:** Consultar caixa disponível: não atribuir; assumir uma segunda caixa regular ativa: rejeitar; urgentes não integram esse limite.

**Descrição funcional:** O SROD deverá listar caixas elegíveis e permitir escolha livre sem FIFO obrigatório; validar exclusividade da caixa e uma caixa regular ativa por colaborador, sem limitar urgentes individuais; consultar sem atribuir.

**Rastreabilidade:** RN-055, RN-056, RN-057, RN-058, RN-059, RN-060.

**Atos complementares — referências de consulta:** PC-02.11, PC-03.16, PC-03.26.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.11:** Critérios de elegibilidade para atribuição: A — Adotar as condições mínimas da seção 5.6, incluindo elegibilidade específica para correção e retomada.

**Harmonização de escopo e aceitação:** A elegibilidade deve observar as condições vigentes de autorização, atribuição, disponibilidade física, etapa, impedimentos e finalidade da operação; correção e retomada têm elegibilidade específica. Não usar consulta como atribuição.

#### RF-015 — Atribuir e redistribuir trabalho

**Cenário verificável de aceitação:** Redistribuir caixa autorizadamente: trocar responsável, preservar atividades já concluídas e registrar histórico.

**Descrição funcional:** O SROD deverá permitir atribuição e redistribuição autorizadas com confirmação da responsabilidade, validação de setor, etapa e ação e preservação de progresso.

**Rastreabilidade:** RN-061, RN-062.

**Atos complementares — referências de consulta:** PC-02.11, PC-02.12, PC-02.15, PC-03.16.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.12:** Redistribuição de caixa em execução: B — Exigir ação autorizada, confirmação da nova responsabilidade e tratamento das atividades em andamento, preservando progresso e autoria.
- **PC-02.15:** Encerramento da atribuição regular: B — Encerrar mediante encaminhamento, interrupção, redistribuição ou outra operação autorizada aplicável e confirmada, sem liberação automática pela simples conclusão.

#### RF-016 — Registrar atividades individuais

**Cenário verificável de aceitação:** Concluir atividade aguardando sem início: registrar conclusão com duração indeterminada; concluir interrompida sem retomada: rejeitar.

**Descrição funcional:** O SROD deverá permitir iniciar, concluir, interromper e retomar por documento, etapa e tentativa; aceitar conclusão direta de aguardando, com duração indeterminada sem início válido.

**Rastreabilidade:** RN-063, RN-064, RN-065.

**Atos complementares — referências de consulta:** PC-02.13, PC-03.25.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.13:** Duração de atividade concluída diretamente: B — Preservar a conclusão e registrar duração indeterminada quando não houver início válido, excluindo-a de cálculos que dependam dessa duração.

#### RF-017 — Concluir atividades em lote

**Cenário verificável de aceitação:** Concluir lote de documentos com um item inválido: confirmar válidos independentemente, identificar rejeitado e preservar seu estado.

**Descrição funcional:** O SROD deverá permitir conclusão de itens independentes com validação indivisível por documento, sucesso parcial e resultado individual, preservando progresso válido.

**Rastreabilidade:** RN-066, RN-067.

**Atos complementares — referências de consulta:** PC-02.06, PC-02.12, PC-02.14.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.14:** Conclusão de atividades independentes em lote: B — Admitir sucesso parcial, com validação e confirmação indivisível por documento e resultado individualizado.

#### RF-018 — Registrar execução assistida

**Cenário verificável de aceitação:** Supervisor registra atividade de trabalhador sem acesso: distinguir executor e registrador na consulta e nos indicadores.

**Descrição funcional:** O SROD deverá permitir supervisor autorizado registrar por executor efetivo, inclusive sem acesso direto, distinguindo registrador e executor.

**Rastreabilidade:** RN-068, RN-069, RN-070.

**Atos complementares — referências de consulta:** PC-02.12.

#### RF-019 — Encaminhar caixa

**Cenário verificável de aceitação:** Concluir último documento: não movimentar caixa automaticamente; encaminhamento autorizado só confirma com condições e destino válidos.

**Descrição funcional:** O SROD deverá permitir encaminhamento manual autorizado após validação de conclusão, presença ou destinação dos urgentes, impedimentos e destino; não mover automaticamente ao concluir último documento nem regredir etapas válidas.

**Rastreabilidade:** RN-071, RN-072, RN-073, RN-074, RN-075, RN-076, RN-077, RN-078.

**Atos complementares — referências de consulta:** PC-02.09, PC-02.10, PC-02.15, PC-02.17, PC-03.17, PC-03.26, PC-04.15, PC-06.03.

#### RF-020 — Apurar conclusão operacional

**Cenário verificável de aceitação:** Caixa com documento regular ainda pendente: não classificar como integralmente concluída; produção confirmada não substitui etapas.

**Descrição funcional:** O SROD deverá determinar conclusão regular de caixa conforme documentos aplicáveis e impedimentos, sem confundir conclusão com produção ou retirada antecipada.

**Rastreabilidade:** RN-079, RN-080.

**Atos complementares — referências de consulta:** PC-02.16.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.16:** Tratamento de caixa sem documentos ativos: B — Não atribuir conclusão ou produção fictícia; permitir tratamento administrativo autorizado, considerando custódia e histórico.

### 06.05. Condições operacionais

**Módulo:** Status, selos e cancelamentos

#### RF-021 — Controlar status das atividades

**Cenário verificável de aceitação:** Consultar atividade: mostrar status vigente único; tentativa de transição incompatível não altera estado confirmado.

**Descrição funcional:** O SROD deverá apresentar status vigente único e efetivar somente transições autorizadas da matriz aprovada, exigindo retomada antes da conclusão de interrompido.

**Rastreabilidade:** RN-081, RN-082, RN-083, RN-084, RN-085, RN-086, RN-087, RN-088.

**Atos complementares — referências de consulta:** PC-02.13, PC-03.01, PC-03.02, PC-03.21, PC-03.25.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.01:** Matriz de transições de status: A — Adotar a matriz proposta na seção 5.1, mediante operações autorizadas e preservação das tentativas.
- **PC-03.02:** Conclusão de atividade interrompida: B — Exigir retomada autorizada antes da conclusão, preservando os intervalos registrados.

**Harmonização de escopo e aceitação:** Transições por operações: AGUARDANDO admite início ou conclusão direta autorizada; EM EXECUÇÃO admite interrupção ou conclusão; INTERROMPIDO exige retomada antes da conclusão; CONCLUÍDO pode ser objeto de reprovação autorizada; preservar REPROVADO e tentativas anteriores, sem edição livre de status. A especificação integral da matriz histórica é dependência do DOC-05, sem inferir transições adicionais.

#### RF-022 — Derivar situação da caixa

**Cenário verificável de aceitação:** Caixa com situações simultâneas: apresentar situação derivada conforme precedência; reprovação pertence à atividade/documento, não à caixa.

**Descrição funcional:** O SROD deverá calcular situação pela localização, atribuição, progresso e custódia, aplicar precedência aprovada apenas na apresentação e nunca reprovar caixa.

**Rastreabilidade:** RN-089, RN-090, RN-091, RN-092, RN-093, RN-094, RN-095, RN-096.

**Atos complementares — referências de consulta:** PC-03.03, PC-03.04.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.03:** Precedência das situações derivadas da caixa: A — Adotar a ordem DEVOLVIDA, CONCLUÍDA, EM PENDÊNCIAS, APTA PARA ENCAMINHAMENTO, EM EXECUÇÃO e DISPONÍVEL, apenas para apresentação principal.
- **PC-03.04:** Representação do cancelamento da caixa: B — Preservar CANCELADO como condição cadastral separada, impedindo operações incompatíveis e mantendo a situação derivada aplicável.

#### RF-023 — Gerenciar selos e causas

**Cenário verificável de aceitação:** Resolver uma de duas causas de pendência: manter a outra e o impedimento aplicável; selo não altera status por si.

**Descrição funcional:** O SROD deverá exibir cinco selos oficiais independentes de status; permitir atribuição e resolução autorizada de causas, preservar coexistência compatível, histórico e indicadores derivados nas caixas sem propagar prioridade automática.

**Rastreabilidade:** RN-097, RN-098, RN-099, RN-100, RN-101, RN-102, RN-103, RN-104, RN-105, RN-106, RN-107, RN-108.

**Atos complementares — referências de consulta:** PC-03.05, PC-03.06, PC-03.18, PC-03.28.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.05:** Origem do selo PENDENTE: B — Permitir origem manual autorizada ou derivação de condição prevista, com identificação da causa e de seu tratamento.
- **PC-03.06:** Múltiplas causas do selo PENDENTE: B — Registrar cada causa independentemente, mantendo o selo enquanto existir causa aplicável não resolvida.

#### RF-024 — Representar condições terminais

**Cenário verificável de aceitação:** Cancelar documento ainda fisicamente presente: conservar custódia e histórico; retirada não equivale a cancelamento.

**Descrição funcional:** O SROD deverá registrar cancelamento e retirada como condições distintas, permitir coexistência válida, encerrar demandas incompatíveis sem eliminar histórico e obrigações de custódia.

**Rastreabilidade:** RN-109, RN-110, RN-111, RN-112.

**Atos complementares — referências de consulta:** PC-03.04, PC-03.07, PC-03.08, PC-03.12.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.07:** Selos operacionais após cancelamento ou retirada: B — Encerrar as demandas incompatíveis com a condição terminal, preservando os selos e causas anteriores no histórico e as obrigações de custódia ainda existentes.
- **PC-03.08:** Coexistência de CANCELADO e RETIRADA: B — Admitir coexistência quando representarem fatos cadastrais e de custódia distintos, validamente registrados, sem reativação automática.

#### RF-025 — Cancelar documentos e caixas

**Cenário verificável de aceitação:** Cancelar caixa com documentos ativos: rejeitar; cancelar documento autorizado com motivo: manter identidade reservada.

**Descrição funcional:** O SROD deverá permitir cancelamento justificado de documento e de caixa somente sem documentos ativos, sem cascata, preservando custódia e identificadores.

**Rastreabilidade:** RN-113, RN-114, RN-115.

**Atos complementares — referências de consulta:** PC-02.16, PC-03.04, PC-03.09, PC-03.10, PC-03.18, PC-04.19, PC-05.10, PC-06.05.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.09:** Destinação física de material cancelado: B — Preservar a custódia até destinação formal autorizada, sem presumir descarte, destruição ou saída física.
- **PC-03.10:** Cancelamento após produção confirmada: B — Preservar a produção originalmente confirmada e exigir análise e tratamento por retificação autorizada, quando aplicável.

#### RF-026 — Reverter cancelamento

**Cenário verificável de aceitação:** Reativar cadastro cancelado com substituto ativo incompatível: rejeitar; reativação válida registra novo acontecimento.

**Descrição funcional:** O SROD deverá permitir reversão autorizada após validação de substitutos, duplicidade, disponibilidade física, vínculo, progresso e impedimentos, com novo evento histórico.

**Rastreabilidade:** RN-116.

**Atos complementares — referências de consulta:** PC-03.10, PC-03.11, PC-03.13, PC-03.14.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.11:** Reativação quando existe cadastro substituto: B — Impedir a reativação incompatível até que o cadastro substituto receba tratamento autorizado e a unicidade operacional seja validada.
- **PC-03.13:** Condições operacionais após reativação: B — Revalidar progresso, vínculos, impedimentos e elegibilidade, preservando atividades válidas e exigindo atribuição autorizada quando necessária.

### 06.06. Urgências

**Módulo:** Processamento individual

#### RF-027 — Retirar e acompanhar urgente

**Cenário verificável de aceitação:** Atribuir selo urgente sem saída: não inferir ausência; registrar saída temporária: manter origem e rastrear processamento individual.

**Descrição funcional:** O SROD deverá registrar separadamente selo e saída física temporária; permitir acompanhamento e encaminhamento manual individual conforme fluxo aplicável, sem exigir estante física exclusiva.

**Rastreabilidade:** RN-117, RN-118, RN-119, RN-120, RN-121, RN-122, RN-123.

**Atos complementares — referências de consulta:** PC-03.15, PC-03.16.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.15:** Elegibilidade para retirada temporária de urgente: A — Adotar as condições mínimas propostas na seção 5.5.1.
- **PC-03.16:** Atribuição e redistribuição de urgentes individuais: B — Permitir atribuição e redistribuição individual autorizada, sem duplicidade de responsabilidade sobre a mesma atividade e sem limite quantitativo artificial.

**Harmonização de escopo e aceitação:** A retirada temporária exige autorização e condições físicas e operacionais aplicáveis. Não inferir elegibilidade apenas do selo URGENTE. As condições da matriz original PC-03.15 não estão integralmente transcritas na fonte Markdown; detalhar no DOC-05 sem ampliar o escopo.

#### RF-028 — Encaminhar caixa que aguarda urgente

**Cenário verificável de aceitação:** Caixa com presentes concluídos e urgente ausente: encaminhar às pendências mediante confirmação; liberar estação somente após operação válida.

**Descrição funcional:** O SROD deverá permitir encaminhar caixa às pendências e liberar estação após confirmação quando documentos presentes estiverem concluídos e houver ausência de urgente.

**Rastreabilidade:** RN-124, RN-125.

**Atos complementares — referências de consulta:** PC-02.15, PC-03.15, PC-03.18, PC-03.20.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.18:** Cancelamento de urgente fisicamente ausente: B — Preservar o impedimento de ausência até retorno físico ou destinação definitiva formalmente registrada.

#### RF-029 — Retornar ou destinar urgente

**Cenário verificável de aceitação:** Confirmar retorno de urgente: resolver ausência correspondente, preservar etapas e demais impedimentos; retirada definitiva exige registro próprio.

**Descrição funcional:** O SROD deverá registrar retorno explícito ou retirada definitiva, preservar etapas válidas e resolver apenas a ausência correspondente; preferir operador original na retomada e não simular conclusão.

**Rastreabilidade:** RN-126, RN-127, RN-128, RN-129, RN-130.

**Atos complementares — referências de consulta:** PC-03.16, PC-03.17, PC-03.18, PC-03.20, PC-06.03.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.17:** Retorno de urgente em etapa mais avançada: B — Preservar atividades válidas e ajustar expressamente atribuições individuais incompatíveis no retorno, sem regressão automática.
- **PC-03.20:** Retorno parcial de múltiplos urgentes: B — Resolver individualmente cada ausência, preservando as obrigações restantes e admitindo outras atividades compatíveis sem avanço irregular.
- **PC-06.03:** Retorno de urgente atrasado em relação à caixa: B — Registrar retorno efetivo, preservar atividades válidas, tratar individualmente as atividades faltantes mediante autorização e impedir avanço regular incompatível, sem regressão automática dos demais documentos.

#### RF-030 — Corrigir urgente fora da caixa

**Cenário verificável de aceitação:** Reprovar urgente fora da caixa: encaminhar correção individual sem mover a caixa inteira nem resolver ausência automaticamente.

**Descrição funcional:** O SROD deverá permitir retrabalho individual sem movimentar a caixa inteira, mantendo impedimento por ausência até resolução física formal.

**Rastreabilidade:** RN-131, RN-132.

#### RF-031 — Destinar urgente no fim do turno

**Cenário verificável de aceitação:** Encerrar turno com urgente atribuído: não movimentar automaticamente; permitir destinação individual autorizada conforme situação.

**Descrição funcional:** O SROD deverá permitir continuidade, interrupção, encaminhamento, retorno ou redistribuição individual autorizada.

**Rastreabilidade:** RN-133.

**Atos complementares — referências de consulta:** PC-03.19.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.19:** Destinação dos urgentes no encerramento do turno: B — Permitir continuidade, interrupção, encaminhamento, retorno ou redistribuição individual mediante ação autorizada e condições aplicáveis.

#### RF-032 — Contabilizar urgente retirado após CQ

**Cenário verificável de aceitação:** Urgente retirado após CQ: contar uma vez com referência à caixa original nas modalidades autorizadas; antes de CQ não contabilizar.

**Descrição funcional:** O SROD deverá vincular contabilização à caixa original, aplicando exceções autorizadas e evitando dupla contagem.

**Rastreabilidade:** RN-134.

**Atos complementares — referências de consulta:** PC-05.05, PC-05.06.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.06:** Urgente retirado após CQ cuja caixa original não será contabilizada: B — Admitir contabilização excepcional autorizada do documento, vinculada à caixa original, sem gerar nova unidade de caixa e sem duplicidade.

### 06.07. Qualidade e retrabalho

**Módulo:** Reprovação, interrupção e pendências

#### RF-033 — Reprovar documentos

**Cenário verificável de aceitação:** Reprovar documento elegível sem motivo ou observação: rejeitar; reprovação válida preserva tentativa e autoria.

**Descrição funcional:** O SROD deverá permitir reprovação individual ou em lote de atividades elegíveis, com motivo catalogado e observação obrigatória por documento, admitindo motivo comum aplicável.

**Rastreabilidade:** RN-135, RN-136, RN-137, RN-138.

**Atos complementares — referências de consulta:** PC-03.22, PC-03.23, PC-03.29.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.23:** Catálogos de motivos de reprovação e interrupção: B — Manter catálogos configuráveis por natureza e contexto aplicável, com valores iniciais definidos e validados nos DOC-05 e DOC-06.
- **PC-03.29:** Motivo e observação em reprovação em lote: B — Permitir aplicação de motivo e observação comuns quando verdadeiramente aplicáveis, preservando registros individuais e possibilidade de especificação por documento.

**Complementação funcional aprovada no DOC-05 — CF05-01:** O sistema deverá disponibilizar catálogo centralizado de reprovação com seis categorias e 38 motivos iniciais aprovados, aplicabilidade por etapa avaliada e contexto; selecionar um motivo principal por ocorrência e observação obrigatória por documento. Permitir consulta e configuração administrativa conforme PER-259/260 e desativação/reativação conforme PER-284/285, independentes, com escopo válido, impacto, justificativa, auditoria e preservação histórica. Mudança semântica exige novo motivo; não admitir exclusão. Motivo genérico exige descrição; categoria inativa impede novas seleções mesmo com motivo reativado.

**Referências complementares:** DOC05:03.01–03.08, 03.14–03.21; CA05-02–07; consultar DOC-05 e DOC-04 v1.1 em consolidação.

**Cenário complementar de aceitação (não executado):** Desativar motivo utilizado: impedir novas seleções sem cancelar reprovações existentes; tentar reativar sem PER-285: rejeitar; selecionar motivo incompatível com etapa avaliada: rejeitar.

#### RF-034 — Encaminhar correção

**Cenário verificável de aceitação:** Falha referente a etapa distante: registrar pendência excepcional, sem retorno distante ou em cadeia; correção imediata só dos documentos afetados.

**Descrição funcional:** O SROD deverá determinar exclusivamente etapa imediatamente anterior; movimentar caixa regular às pendências e limitar retrabalho aos documentos reprovados; registrar falha tardia como pendência excepcional sem retorno distante ou em cadeia.

**Rastreabilidade:** RN-139, RN-140, RN-141, RN-142, RN-143.

**Atos complementares — referências de consulta:** PC-03.01, PC-03.21, PC-03.22, PC-03.24, PC-06.11.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.21:** Falha identificada em etapa distante: B — Registrar pendência excepcional de qualidade e encaminhar para análise autorizada, impedindo avanço incompatível e sem retorno direto ou em cadeia; eventual alteração dessa restrição exige revisão normativa expressa.
- **PC-06.11:** Encaminhamento de falhas tardias sem solução normativa disponível: A — Preservar a decisão PC-03.21, manter a lacuna expressamente registrada e impedir implementação de retorno a etapa distante sem revisão normativa específica. Permitir a aprovação documental com essa limitação.

**Harmonização de escopo e aceitação:** Falha tardia (PC-03.21/PC-06.11): registrar a limitação e não implementar retorno a etapa distante nem cadeia automática. Falha cadastral com impacto em etiqueta segue RF-009.

#### RF-035 — Gerenciar tentativas e reavaliação

**Cenário verificável de aceitação:** Registrar nova tentativa de correção: preservar tentativas anteriores; manter reprovação até aceitação expressa.

**Descrição funcional:** O SROD deverá permitir correção preferencial pelo executor anterior e reavaliação pelo operador que reprovou, com redistribuição autorizada, múltiplas tentativas e exclusividade da caixa; resolver reprovação somente após aceitação expressa.

**Rastreabilidade:** RN-144, RN-145, RN-146, RN-147, RN-148, RN-149, RN-150, RN-151.

**Atos complementares — referências de consulta:** PC-03.01, PC-03.24, PC-03.25, PC-03.28.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.24:** Múltiplas reprovações que exigem correções diferentes: B — Organizar as correções por etapa e documento afetado, com sequência autorizada e sem atribuições regulares simultâneas para a caixa.
- **PC-03.25:** Registro das tentativas de retrabalho: B — Registrar novas tentativas de correção e avaliação, vinculadas à reprovação correspondente, preservando os resultados anteriores.
- **PC-03.28:** Momento de resolução da reprovação: B — Resolver exclusivamente após aceitação expressa em nova avaliação autorizada, preservando o selo até esse momento.

#### RF-036 — Interromper atividades

**Cenário verificável de aceitação:** Interromper atividade em execução com motivo válido: registrar interrupção; não solicitar justificativa pessoal sensível.

**Descrição funcional:** O SROD deverá exigir motivo catalogado e observação quando aplicável, sem justificativas pessoais sensíveis; interromper apenas atividades em execução abrangidas e registrar encaminhamento às pendências.

**Rastreabilidade:** RN-152, RN-153, RN-154, RN-155.

**Atos complementares — referências de consulta:** PC-02.15, PC-03.23, PC-03.27.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.27:** Interrupção coletiva das atividades da caixa: B — Interromper somente atividades efetivamente em execução abrangidas pela operação, preservando as demais condições e os urgentes independentes.

**Complementação funcional aprovada no DOC-05 — CF05-01:** O sistema deverá disponibilizar catálogo próprio de interrupção com quatro categorias e 25 motivos iniciais aprovados, aplicabilidade por contexto e um motivo principal; exigir observação conforme configuração ou motivo genérico, sem informações pessoais sensíveis. Consulta e configuração administrativas seguem PER-261/262; desativação e reativação seguem PER-286/287 com condições CA05, sem exclusão, preservando ocorrências, significado e identidade. Perda de conexão ou desativação de motivo não interrompe ou encerra automaticamente atividade.

**Referências complementares:** DOC05:03.09–03.21; CA05-02–07; consultar DOC-05 e DOC-04 v1.1 em consolidação.

**Cenário complementar de aceitação (não executado):** Interromper com motivo genérico sem descrição: rejeitar; desativar motivo de interrupção em uso: preservar atividade e histórico; tentar reativar sem privilégio específico: rejeitar.

#### RF-037 — Retomar e resolver impedimentos

**Cenário verificável de aceitação:** Resolver causa de pendência e retomar: manter outras causas abertas e impedir avanço incompatível.

**Descrição funcional:** O SROD deverá permitir retomada autorizada compatível com impedimentos restantes, controlar cada causa e impedir avanço incompatível até resolução das condições aplicáveis.

**Rastreabilidade:** RN-156, RN-157, RN-158.

**Atos complementares — referências de consulta:** PC-02.11, PC-03.02, PC-03.06, PC-03.20, PC-03.21, PC-03.26, PC-03.27, PC-06.03, PC-06.11.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.26:** Elegibilidade para retomada com impedimentos simultâneos: B — Permitir tratamento e retomada específicos quando compatíveis com os impedimentos restantes, sem autorizar avanço regular incompatível.

### 06.08. Recebimento

**Módulo:** Remessas e conferência

#### RF-038 — Registrar remessa e recebimentos

**Cenário verificável de aceitação:** Registrar recebimento parcial: manter identidade da remessa; ausência de configuração válida de identificador não apaga entrada física efetiva.

**Descrição funcional:** O SROD deverá emitir identificador operacional configurado por projeto ou cliente, preservar identidade e registrar acontecimentos parciais de entrada de forma indivisível, com dados disponíveis e responsáveis autorizados.

**Rastreabilidade:** RN-159, RN-160, RN-161, RN-162.

**Atos complementares — referências de consulta:** PC-04.01, PC-04.02, PC-04.03, PC-04.04, PC-04.11, PC-06.02, PC-06.08.

**Especificação/aceitação complementada nesta auditoria:** Aplicar EF-01 e PC-06.02: unicidade do identificador operacional no cliente/setor/projeto; priorizar configuração do projeto, herdar a do cliente na ausência daquela; sem configuração válida, impedir emissão sem negar reconhecimento da entrada física real.

**Cenário de aceitação complementar:** Duas remessas no mesmo contexto cliente/setor/projeto não podem compartilhar identificador operacional; aplicar primeiro a configuração do projeto e, na ausência, a do cliente. Sem configuração válida, impedir emissão do identificador sem negar reconhecimento da entrada física (EF-01, PC-06.02).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.01:** Formato do identificador operacional da remessa: B — Identificador configurável por cliente ou projeto.
- **PC-04.02:** Imutabilidade da identificação da remessa: B — Preservar ID interno e identificador operacional após emissão, permitindo correção autorizada da referência externa e demais campos compatíveis, com histórico.
- **PC-04.03:** Informações obrigatórias do recebimento: B — Exigir cliente, projeto, setor, data efetiva, responsável e identificação dos materiais conforme disponíveis; admitir referência externa, quantidades ainda não informadas e observações quando aplicável.
- **PC-04.04:** Entregas parciais da mesma remessa: B — Permitir múltiplos acontecimentos de recebimento vinculados à mesma remessa, quando corresponderem à mesma origem planejada e ao mesmo contexto institucional.
- **PC-04.11:** Correção de vínculos institucionais da remessa: B — Permitir correção autorizada antes de existirem dependências incompatíveis. Após cadastramento de materiais, exigir análise individual das identidades, vínculos, custódia e produção, sem alterar diretamente etiquetas protegidas.
- **PC-06.02:** Precedência das configurações de identificação da remessa: B — Priorizar configuração específica do projeto e, na sua ausência, herdar a configuração do cliente. Sem configuração válida, impedir emissão do identificador operacional, preservando o reconhecimento da entrada física real.
- **PC-06.08:** Atomicidade dos recebimentos: B — Confirmar de maneira indivisível cada acontecimento de recebimento e seus registros constitutivos, permitindo acontecimentos independentes de entrega parcial. Não presumir individualização ou quantidades ainda desconhecidas.
- **EF-01:** Unicidade dos identificadores de remessa: Exigir unicidade do identificador operacional dentro do contexto cliente, setor e projeto, preservando o ID interno como identidade global.

**Harmonização de escopo e aceitação:** Recebimento físico real é reconhecido mesmo se não houver configuração válida de identificador; a emissão fica bloqueada até regularização. Isso não autoriza inventar quantidade ou referência externa.

#### RF-039 — Disponibilizar material recebido

**Cenário verificável de aceitação:** Disponibilizar parte recebida e identificada com conferência geral em curso: permitir se autorizado, mantendo situação restante.

**Descrição funcional:** O SROD deverá permitir disponibilização autorizada de materiais recebidos e identificados, mesmo com conferência geral em andamento, e comunicar nova remessa aos destinatários autorizados.

**Rastreabilidade:** RN-163, RN-164.

**Atos complementares — referências de consulta:** PC-04.06.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.06:** Disponibilidade para cadastramento: B — Permitir disponibilização autorizada dos materiais efetivamente recebidos e identificados, mesmo com conferência geral ou entregas complementares em andamento, respeitando as condições independentes de integridade.

#### RF-040 — Controlar quantidades recebidas

**Cenário verificável de aceitação:** Consultar quantidade desconhecida: não apresentar zero; cadastrar material já recebido: não aumentar recebimento físico.

**Descrição funcional:** O SROD deverá manter quantidades informadas, recebidas e cadastradas distintas, diferenciar zero de desconhecido, caixas recebidas, avulsos e constituídas internamente, sem presumir divergência pelo cadastro em andamento.

**Rastreabilidade:** RN-165, RN-166, RN-167, RN-168, RN-169.

**Atos complementares — referências de consulta:** PC-04.04, PC-04.05, EF-01.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.05:** Quantidades desconhecidas: B — Distinguir quantidade não informada de zero, permitindo complementação autorizada e rastreável. As medidas calculadas devem sinalizar ausência de base válida quando necessário.

#### RF-041 — Tratar divergências

**Cenário verificável de aceitação:** Registrar divergência aberta: preservar valores e histórico; não bloquear operação exclusivamente por sua existência.

**Descrição funcional:** O SROD deverá identificar e registrar divergências individuais com valores originais, tipos, motivos, situações, análise, resolução e reabertura; permitir continuidade da operação respeitando regras independentes de integridade.

**Rastreabilidade:** RN-170, RN-171, RN-172, RN-173, RN-174, RN-175, RN-176.

**Atos complementares — referências de consulta:** AJ-03, PC-04.02, PC-04.05, PC-04.06, PC-04.07, PC-04.08.

**Cenário de aceitação complementar:** Divergência aberta não bloqueia por si só o processamento geral ou seletivo. Encerramento cadastral após conferência e tratamento formal pode coexistir com esclarecimento pendente; encerramento definitivo exige resolução integral (AJ-03, PC-04.09).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.07:** Catálogo de divergências de recebimento: B — Manter catálogo configurável de tipos e motivos, incluindo diferenças quantitativas, identificação e incompatibilidades documentais; preservar observações e valores originais.
- **PC-04.08:** Transições e reabertura de divergências: B — Permitir análise, esclarecimento, resolução e retorno autorizado à análise, inclusive reabertura justificada de divergência resolvida, com histórico dos acontecimentos.
- **AJ-03:** Continuidade com divergências abertas (RN-175): RN-175 · DOC-00 §09.4 É necessário evitar interpretações que permitam bloqueio seletivo exclusivamente pela existência de divergência. Proposta Explicitar: “A existência de divergência aberta não deve, por si só, provocar bloqueio geral ou seletivo da operação, permanecendo aplicáveis as restrições independentes de integridade.”

**Complementação funcional aprovada no DOC-05 — CF05-01:** O sistema deverá manter catálogo centralizado com três tipos e 17 motivos iniciais aprovados, aplicabilidade por contexto, um tipo e motivo por divergência individual, observação conforme configuração ou motivo genérico. Identificar automaticamente quando os dados forem conclusivos e permitir registro manual autorizado; comparar conjuntos equivalentes, distinguir entrega parcial de diferença efetiva e quantidade desconhecida de zero. Consulta/configuração administrativas seguem PER-263/264; desativação/reativação seguem PER-288/289 com condições CA05; preservar ocorrências e identidade, exigir novo motivo para mudança semântica e não admitir exclusão.

**Referências complementares:** DOC05:02.01–02.13; CA05-02–07; consultar DOC-05 e DOC-04 v1.1 em consolidação.

**Cenário complementar de aceitação (não executado):** Recebimento parcial inferior ao total esperado não gera divergência exclusivamente pela diferença transitória; quantidade desconhecida não equivale a zero; desativação impede nova seleção sem encerrar divergência aberta.

#### RF-042 — Encerrar ou reabrir cadastro de remessa

**Cenário verificável de aceitação:** Encerrar cadastro de remessa após tratamento formal: manter divergências aguardando esclarecimento separadas; reabertura registra autoria.

**Descrição funcional:** O SROD deverá permitir confirmação manual após conferência e tratamento formal, mesmo aguardando esclarecimento, e reabertura autorizada com preservação de histórico e dependências; exibir dimensões de acompanhamento separadamente.

**Rastreabilidade:** RN-177, RN-178, RN-179, RN-180.

**Atos complementares — referências de consulta:** PC-04.09, PC-04.10.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.09:** Divergências abertas no encerramento cadastral: B — Permitir encerramento cadastral após conferência e tratamento formal das divergências, mesmo quando alguma aguardar esclarecimento; exigir resolução integral no encerramento definitivo.
- **PC-04.10:** Reabertura cadastral de remessa com processamento realizado: B — Permitir reabertura autorizada, justificada e rastreável, preservando atividades válidas e registros de produção e devolução; analisar dependências e realizar nova conferência.

#### RF-043 — Restringir registro de comprovantes

**Cenário verificável de aceitação:** Registrar referência externa de comprovante: permitir metadado pertinente, não anexar arquivo comprobatório.

**Descrição funcional:** O SROD deverá registrar referências externas pertinentes sem armazenar anexos comprobatórios; manter comprovação fora do SROD.

**Rastreabilidade:** RN-181, RN-182.

### 06.09. Custódia e devolução

**Módulo:** Transferências e saídas

#### RF-044 — Transferir documentos

**Cenário verificável de aceitação:** Transferir entre remessas compatíveis: preservar etiqueta, origem e custódia; rejeitar composição ou fluxo incompatível.

**Descrição funcional:** O SROD deverá permitir transferência autorizada entre caixas compatíveis, inclusive remessas distintas do mesmo cliente, setor, projeto e composição; validar fluxo e disponibilidade e preservar etiqueta, origem e histórico.

**Rastreabilidade:** RN-183, RN-184, RN-185, RN-186.

**Atos complementares — referências de consulta:** PC-02.05, PC-04.12, PC-04.13, PC-04.14, PC-04.15, PC-04.16, PC-05.11.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.05:** Transferência entre caixas de versões diferentes: B — Permitir mediante análise de compatibilidade e adequação autorizada à versão de destino, preservando atividades válidas, etiqueta e histórico.
- **PC-04.12:** Transferências entre remessas diferentes: B — Permitir transferências autorizadas entre caixas do mesmo cliente, setor, projeto e composição, respeitando compatibilidade de fluxo, disponibilidade e demais condições operacionais.
- **PC-04.13:** Preservação da remessa de origem documental: B — Preservar a remessa de recebimento original e registrar separadamente a caixa atual e sua remessa correspondente.
- **PC-04.15:** Elegibilidade das caixas para transferência: B — Exigir disponibilidade física, custódia válida, compatibilidade institucional e de fluxo, autorização e inexistência de conflitos de atribuição, impedimento ou condição terminal.
- **PC-04.16:** Transferências e substituições após produção confirmada: B — Preservar a contabilização histórica, registrar a transferência ou substituição autorizada e encaminhar eventuais efeitos quantitativos ao procedimento de retificação definido no Bloco 05.

#### RF-045 — Preparar devolução

**Cenário verificável de aceitação:** Confirmar saída consolidada de mesmo cliente: registrar conjunto efetivamente entregue e vínculos por remessa indivisivelmente.

**Descrição funcional:** O SROD deverá permitir registrar eventos próprios de saída, parciais, em lote ou consolidados por cliente, identificar materiais efetivamente entregues e preservar registros por remessa; confirmar conjunto entregue indivisivelmente.

**Rastreabilidade:** RN-187, RN-188, RN-189, RN-190, RN-191, RN-192, RN-193.

**Atos complementares — referências de consulta:** PC-04.17, PC-04.22.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.17:** Conferência anterior à devolução: B — Conferir a identificação e a presença efetiva dos materiais envolvidos, distinguir retiradas anteriores, validar as condições da modalidade de saída e registrar a confirmação autorizada.
- **PC-04.22:** Atomicidade das devoluções consolidadas: B — Permitir preparação e validação individual dos itens, mas exigir confirmação indivisível do conjunto efetivamente entregue, após ajuste expresso da seleção.

#### RF-046 — Confirmar devolução regular

**Cenário verificável de aceitação:** Solicitar devolução regular sem produção confirmada: rejeitar; com conclusão, conferência, produção e autorização válidas, confirmar.

**Descrição funcional:** O SROD deverá validar conclusão operacional, produção confirmada, conferência e autorização antes de confirmar saída regular.

**Rastreabilidade:** RN-194, RN-195, RN-196, RN-197.

**Atos complementares — referências de consulta:** PC-04.17, PC-05.27.

#### RF-047 — Formalizar saídas excepcionais

**Cenário verificável de aceitação:** Retirada definitiva antecipada autorizada: registrar saída e etapas não realizadas, sem simular conclusão ou exigir produção regular.

**Descrição funcional:** O SROD deverá permitir retirada individual e devolução antecipada autorizada, validar destinação de ausentes, registrar custódia e etapas não executadas sem exigir produção regular nem simular conclusão.

**Rastreabilidade:** RN-198, RN-199, RN-200, RN-201, RN-202, RN-203.

**Atos complementares — referências de consulta:** PC-04.18, PC-04.19, PC-05.05, PC-05.07, PC-05.08.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.18:** Documentos ausentes em devolução antecipada: B — Exigir retorno físico, retirada definitiva já formalizada ou outra destinação individual autorizada e registrada, compatível com a devolução da caixa.
- **PC-04.19:** Saída física de documentos cancelados: B — Permitir destinação ou devolução autorizada, registrando os itens efetivamente entregues e preservando cancelamento e histórico, sem considerar conclusão regular fictícia.

#### RF-048 — Controlar saldos de custódia

**Cenário verificável de aceitação:** Transferir 20 documentos entre remessas: manter saldos por origem e alterar distribuição física; quantidade desconhecida gera saldo parcial.

**Descrição funcional:** O SROD deverá apurar saldos distintos de caixas e documentos por eventos efetivos, preservar origem documental e distribuição física atual e impedir saídas duplicadas.

**Complementação funcional aprovada:** 04.01–04.03 (§10.6): saldos por origem e distribuição atual independentes; quantidades desconhecidas sinalizadas; reconstrução histórica corrigida e originalmente conhecida.

**Rastreabilidade:** RN-204, RN-205, RN-206, RN-207, RN-208.

**Atos complementares — referências de consulta:** PC-04.14, PC-04.21, PC-04.23, PC-04.25.

**Cenário de aceitação complementar:** Receber 100 documentos e transferir 20 a outra remessa: saldo de origem permanece 100, distribuição nas caixas de origem passa a 80 se todos estavam presentes. Devolver os 20 reduz saldo de origem para 80; cancelamento sem saída não reduz saldo. Quantidades desconhecidas não geram saldo definitivo (§10.6).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.14:** Atribuição dos saldos após transferência: B — Manter o saldo documental vinculado à origem de recebimento e a distribuição física vinculada à caixa atual; baixar a custódia da origem quando ocorrer saída efetiva.
- **PC-04.23:** Cálculo dos saldos de custódia: B — Calcular saldos distintos de caixas e documentos a partir dos acontecimentos efetivos de entrada, constituição, transferência, correção e saída, distinguindo origem e localização atual, sem duplicar materiais.

**Harmonização de escopo e aceitação:** Saldo de origem e distribuição atual são medidas independentes; transferência não é entrada ou saída. As fórmulas e tratamento de desconhecidos em §10.6 prevalecem.

#### RF-049 — Encerrar remessa definitivamente

**Cenário verificável de aceitação:** Encerrar definitivamente remessa com documento originário ainda sob custódia em outra caixa: rejeitar.

**Descrição funcional:** O SROD deverá permitir confirmação autorizada após cadastro encerrado, divergências resolvidas e obrigações de custódia originárias integralmente resolvidas, inclusive materiais transferidos.

**Rastreabilidade:** RN-209, RN-210.

**Atos complementares — referências de consulta:** PC-04.09, PC-04.24, PC-04.25.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-04.24:** Reabertura de remessa definitivamente encerrada: B — Admitir reabertura excepcional autorizada e auditada para correção de acontecimento ou obrigação de custódia indevidamente encerrada. Novas entregas físicas independentes devem constituir novo recebimento.
- **PC-04.25:** Encerramento com documentos transferidos ainda sob custódia: B — Exigir resolução de todas as obrigações de custódia originárias da remessa, inclusive documentos acondicionados em caixas de outras remessas.

#### RF-050 — Corrigir saídas e registrar nova entrada

**Cenário verificável de aceitação:** Estornar saída incorreta após validação física: registrar ajuste vinculado; nova entrada física real exige novo cadastro e etiqueta.

**Descrição funcional:** O SROD deverá permitir estorno ou correção vinculada após conferência física e análise de dependências; novo recebimento real exige novo cadastro e etiqueta; admitir reabertura excepcional auditada da remessa.

**Rastreabilidade:** RN-211, RN-212, RN-213, RN-214.

**Atos complementares — referências de consulta:** PC-02.17, PC-03.09, PC-03.12, PC-04.10, PC-04.20, PC-04.21, PC-04.24, PC-05.27.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.12:** Reversão da condição RETIRADA: B — Permitir correção somente quando o evento de saída tiver sido registrado incorretamente; nova entrada física real constitui novo recebimento.
- **PC-04.20:** Estorno ou correção de devolução: B — Registrar correção ou estorno vinculado ao acontecimento original, com justificativa, autoria, conferência física e análise das dependências de produção, custódia e encerramento.
- **PC-04.21:** Novo recebimento físico no mesmo setor: B — Criar novo recebimento e novo registro documental com nova etiqueta quando o material for efetivamente recebido novamente, permitindo vínculo histórico com o cadastro anterior quando identificado.

### 06.10. Produção oficial

**Módulo:** Seleção, quantitativos e contabilização

#### RF-051 — Consultar elegibilidade de produção

**Cenário verificável de aceitação:** Caixa com CQ concluído e arquivamento pendente: não excluir apenas por esse motivo; validar modalidade e impedimentos aplicáveis.

**Descrição funcional:** O SROD deverá listar caixas elegíveis em área virtual independente, sem mover material; validar CQ, impedimentos, quantitativos e ausência de contabilização ativa, incluindo modalidades excepcionais aprovadas.

**Rastreabilidade:** RN-215, RN-216, RN-217, RN-218, RN-219, RN-220.

**Atos complementares — referências de consulta:** AJ-04, AJ-05, PC-02.16, PC-05.02, PC-05.06, PC-05.07, PC-05.08, PC-05.09, PC-05.11, PC-05.12, PC-05.13, PC-05.14, PC-05.15, PC-05.16, PC-05.21, PC-05.26, PC-06.06, EF-04.

**Especificação/aceitação complementada nesta auditoria:** Aplicar EF-04 e AJ-04: Arquivamento pendente não impede por si só produção; validar todos os documentos aplicáveis na modalidade regular e somente documentos elegíveis expressamente selecionados na excepcional, sem exclusão arbitrária. Não adicionar unidade de caixa em exceção parcial.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.07:** Caixa devolvida antecipadamente com todos os documentos aplicáveis aprovados no CQ: B — Permitir contabilização posterior quando todas as demais condições de elegibilidade forem satisfeitas, preservando a saída excepcional e as etapas não executadas.
- **PC-05.08:** Caixa devolvida antecipadamente com CQ parcialmente concluído: B — Admitir contabilização excepcional dos documentos com CQ concluído e imagens válidas, sem considerar os demais documentos concluídos.
- **PC-05.15:** Quantidade ausente ou inválida: B — Impedir a contabilização enquanto existir quantidade ausente ou inválida entre os documentos aplicáveis, exigindo regularização autorizada.
- **AJ-04:** Elegibilidade para produção após CQ (RN-217): RN-217 · DOC-00 §08.2 A regra não explicita que o Arquivamento ainda pendente não impede a produção isoladamente. Proposta Acrescentar: “A não conclusão do Arquivamento, quando aplicável, não constitui, por si só, impedimento para a produção oficial.”
- **EF-04:** Validação da produção excepcional: Distinguir a validação integral dos documentos aplicáveis à produção regular da validação dos documentos selecionados em produção excepcional autorizada, sem exclusão arbitrária de materiais.

**Harmonização de escopo e aceitação:** Regular: validar integralmente documentos aplicáveis; excepcional autorizada: validar itens selecionados sem excluir arbitrariamente documentos; complementar: não repetir unidade de caixa. Arquivamento pendente, isoladamente, não impede produção. A elegibilidade não se confunde com autorização de devolução regular.

#### RF-052 — Elaborar produção diária

**Cenário verificável de aceitação:** Elaborar produção de um setor com dois projetos: permitir seleção sucessiva; impedir segundo registro principal para mesma data/setor.

**Descrição funcional:** O SROD deverá permitir produção principal por setor e data, abrangendo múltiplos projetos, inclusão sucessiva e seleção manual com filtros, ordenação e metas consultivas por usuários autorizados.

**Rastreabilidade:** RN-221, RN-222, RN-223, RN-224, RN-225, RN-226.

**Atos complementares — referências de consulta:** PC-05.04, PC-05.12, PC-05.22, PC-05.30.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.30:** Autorizações e acontecimentos de produção: B — Manter permissões específicas para elaboração, seleção, confirmação, cancelamento, complementação, retificação, estorno e consulta; registrar acontecimentos individualizados e encaminhar as matrizes de permissões e notificações aos DOC-04 e DOC-02.

#### RF-053 — Apurar documentos e páginas válidas

**Cenário verificável de aceitação:** Somar páginas válidas de documentos elegíveis: excluir descartes e retrabalho acumulado; quantidade obrigatória inválida impede confirmação pertinente.

**Descrição funcional:** O SROD deverá registrar páginas por documento na digitalização, conferir e corrigir na validação e CQ, somar por caixa e contar documentos válidos; excluir descartes, retrabalho acumulado, cancelados e retirados antes do CQ.

**Rastreabilidade:** RN-227, RN-228, RN-229, RN-230, RN-231, RN-232, RN-233, RN-234, RN-235.

**Atos complementares — referências de consulta:** PC-05.05, PC-05.06, PC-05.08, PC-05.09, PC-05.10, PC-05.14, PC-05.16, PC-05.17, PC-06.06, EF-04.

**Especificação/aceitação complementada nesta auditoria:** Aplicar PC-05.14–18: exigir páginas válidas inteiras positivas por documento contabilizado; rejeitar ausência, zero, fração ou valor inválido, sem máximo institucional arbitrário. Correção pós-CQ antes da confirmação exige autorização, auditoria e revalidação; após confirmação, retificação vinculada se afetar resultado.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.05:** Documento não urgente retirado após CQ: B — Permitir sua contabilização com a caixa de origem, quando elegível, preservando a retirada e impedindo duplicidade.
- **PC-05.09:** Quantidade de caixas em produção excepcional parcial: B — Contabilizar somente documentos e imagens elegíveis, mantendo a referência à caixa original e identificando separadamente a ocorrência excepcional, sem somá-la como caixa integralmente elegível.
- **PC-05.14:** Quantidade de imagens igual a zero: B — Exigir quantidade inteira positiva de páginas válidas para cada documento contabilizado.
- **PC-05.16:** Limites e validação das quantidades: B — Exigir inteiros positivos e coerência com o resultado válido, sem estabelecer limite institucional máximo arbitrário; detalhar capacidades técnicas e eventuais validações adicionais.
- **PC-05.17:** Correção quantitativa após CQ e antes da produção: B — Permitir correção autorizada e auditada, com revalidação da quantidade e da elegibilidade, distinguindo erro de registro de falha real de qualidade.

**Harmonização de escopo e aceitação:** Páginas inteiras positivas, válidas, registradas e verificadas; não incluir imagens descartadas ou retrabalho. O limite técnico é dependência, não limite institucional arbitrário.

#### RF-054 — Definir data de referência

**Cenário verificável de aceitação:** Selecionar data anterior ao CQ ou futura: permitir se demais condições satisfeitas, preservando instante efetivo de registro.

**Descrição funcional:** O SROD deverá permitir livre data inclusive futura ou anterior ao CQ, sem justificativa exclusivamente pela data, preservando instante real e autoria.

**Rastreabilidade:** RN-236, RN-237, RN-238.

**Atos complementares — referências de consulta:** PC-05.01, PC-05.02, PC-05.03, EF-03.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.01:** Datas futuras de produção: B — Permitir datas futuras, preservando o instante real de confirmação e exigindo elegibilidade no momento da confirmação.
- **PC-05.02:** Data de referência anterior ao CQ: B — Permitir, desde que o material esteja elegível no momento da confirmação, sem alterar datas históricas de execução ou exigir justificativa exclusivamente pela data escolhida.
- **PC-05.03:** Apresentação de produção confirmada com referência futura: B — Reconhecer a contabilização como confirmada imediatamente, utilizando a data de referência nos relatórios e preservando a data efetiva de confirmação.

#### RF-055 — Reservar e revalidar seleção

**Cenário verificável de aceitação:** Reservar caixa em elaboração: impedir reserva incompatível concorrente; perda de elegibilidade exige tratamento antes de confirmar.

**Descrição funcional:** O SROD deverá manter reservas até confirmação, remoção, cancelamento ou liberação autorizada, sem expiração automática inicial; revalidar elegibilidade e exigir tratamento de itens incompatíveis antes de confirmar.

**Rastreabilidade:** RN-239, RN-240, RN-241.

**Atos complementares — referências de consulta:** PC-05.15, PC-05.17, PC-05.19, PC-05.20, PC-05.21, PC-05.22, PC-05.23.

**Cenário de aceitação complementar:** Reserva em elaboração não expira automaticamente. Se item perder elegibilidade, impedir confirmação até tratamento ou remoção expressa; manter movimentações compatíveis (PC-05.19–21).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.19:** Duração e liberação das reservas: B — Manter as reservas vinculadas à elaboração até confirmação, remoção, cancelamento ou liberação autorizada, sem expiração automática inicialmente.
- **PC-05.20:** Perda de elegibilidade após seleção: B — Impedir confirmação da seleção incompatível, identificar os itens afetados e exigir tratamento ou remoção expressa antes de nova tentativa.
- **PC-05.21:** Reserva e continuidade do fluxo físico: B — Permitir atividades e movimentações compatíveis, revalidando alterações que afetem a composição, os quantitativos ou a elegibilidade.

#### RF-056 — Confirmar produção

**Cenário verificável de aceitação:** Falhar confirmação indivisível da produção: não consolidar parcialmente itens; confirmação válida passa a integrar totais oficiais.

**Descrição funcional:** O SROD deverá confirmar manualmente de forma indivisível itens, quantitativos, reservas e histórico, impedir dupla contabilização e incluir apenas confirmadas nos resultados oficiais com efeito imediato.

**Rastreabilidade:** RN-242, RN-243, RN-244.

**Atos complementares — referências de consulta:** PC-05.03, PC-05.06, PC-05.09, PC-05.11, PC-05.12, PC-05.13, PC-05.20, PC-05.22, PC-05.23, PC-05.24, PC-05.26, PC-06.06.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.11:** Transferência de documento anteriormente contabilizado: B — Preservar a contabilização histórica e impedir nova contabilização ativa do documento na caixa de destino, permitindo contabilizar os demais documentos elegíveis.
- **PC-05.24:** Atomicidade das contabilizações e ajustes: B — Exigir confirmação indivisível de cada produção, complementação, retificação ou estorno, incluindo itens, quantitativos, reservas afetadas e registros históricos correspondentes.
- **PC-06.06:** Contabilização da unidade de caixa após reorganização documental: B — Exigir ausência de contabilização ativa da própria caixa e existência de documentos elegíveis ainda não contabilizados para acrescentar unidade de caixa em produção regular. Não gerar unidades por mera reorganização física e preservar as exceções de produção parcial.

**Harmonização de escopo e aceitação:** A confirmação e seus registros constitutivos são indivisíveis; não aplicar sucesso parcial por documento a essa operação. Reserva e seleção não equivalem a confirmação.

#### RF-057 — Preservar quantitativos confirmados

**Cenário verificável de aceitação:** Alterar metadado cadastral depois de confirmar produção: manter quantitativos históricos até ajuste autorizado.

**Descrição funcional:** O SROD deverá consolidar referências e valores históricos por caixa e documento sem recalcular silenciosamente por alterações cadastrais posteriores.

**Rastreabilidade:** RN-245, RN-246.

**Atos complementares — referências de consulta:** PC-05.10, PC-05.18, PC-05.25, PC-06.05.

#### RF-058 — Complementar, retificar e estornar produção

**Cenário verificável de aceitação:** Complementar produção confirmada: manter CONFIRMADA; retificar: registrar RETIFICADA; estorno integral: ESTORNADA, sem apagar original.

**Descrição funcional:** O SROD deverá criar registros vinculados com autoria e justificativa quando aplicável, sem reabrir confirmação original; permitir nova contabilização após estorno válido e reconstrução histórica, preservando custódia.

**Rastreabilidade:** RN-247, RN-248, RN-249.

**Atos complementares — referências de consulta:** PC-03.10, PC-04.16, PC-05.10, PC-05.12, PC-05.13, PC-05.18, PC-05.22, PC-05.25, PC-05.26, PC-05.27, PC-05.28, PC-06.05, PC-06.07, EF-03, EF-05.

**Especificação/aceitação complementada nesta auditoria:** Aplicar EF-03 e EF-05: corrigir data por ajuste vinculado, sem apagar confirmação nem duplicar produção; somente complementação mantém CONFIRMADA, correção resulta RETIFICADA, reversão integral dos efeitos resulta ESTORNADA. Se afetar condição de devolução já realizada, preservar saída física e registrar análise da inconsistência (PC-05.27).

**Cenário de aceitação complementar:** Complementação válida isolada mantém CONFIRMADA; correção gera RETIFICADA; reversão integral gera ESTORNADA. Corrigir referência temporal por ajuste vinculado, sem apagar confirmação e sem duplicidade ativa (EF-03/05).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.10:** Documento cancelado após produção confirmada: B — Preservar o resultado originalmente confirmado e avaliar a validade do trabalho contabilizado. Retificar ou estornar quando constatada incorreção, mediante autorização.
- **PC-05.12:** Documentos novos ou transferidos para caixa já contabilizada: B — Admitir contabilização complementar dos documentos ainda não contabilizados e posteriormente elegíveis, vinculada à caixa real, sem repetir sua unidade de caixa.
- **PC-05.13:** Substituição de cadastro após produção confirmada: B — Reconciliar a identidade física e os vínculos entre registros, preservando o histórico e impedindo nova contabilização do mesmo trabalho; realizar retificação quando necessária.
- **PC-05.18:** Correção das quantidades após produção confirmada: B — Preservar os valores originais e efetuar retificação oficial vinculada quando a correção afetar o resultado contabilizado.
- **PC-05.22:** Complementação de produção diária já confirmada: B — Permitir complementação por novo registro vinculado à produção diária existente, com seleção, reserva, confirmação e histórico próprios.
- **PC-05.25:** Reabertura versus registros corretivos: B — Manter a confirmação original e realizar complementações, retificações ou estornos por novos registros vinculados.
- **PC-05.26:** Estorno e nova contabilização do material: B — Permitir nova contabilização quando os efeitos anteriores correspondentes tiverem sido validamente estornados e as condições atuais forem satisfeitas, preservando os vínculos históricos.
- **PC-05.27:** Retificação de produção utilizada em devolução regular: B — Preservar a saída física registrada, corrigir a produção mediante autorização e registrar análise da inconsistência quando a retificação afetar a condição que fundamentou a devolução.
- **PC-06.05:** Cancelamento de caixa após produção confirmada: B — Preservar a produção originalmente confirmada, avaliar a validade dos itens contabilizados e realizar retificação ou estorno somente quando necessário e autorizado, sem alterar automaticamente a custódia.
- **EF-03:** Correção da data de produção: Corrigir referências temporais incorretas mediante registros vinculados de ajuste, preservando a confirmação original, a unicidade diária e a não duplicidade ativa.
- **EF-05:** Situação após complementação: Manter a produção CONFIRMADA quando houver somente complementações válidas. Utilizar RETIFICADA para correções e ESTORNADA quando houver reversão integral dos efeitos oficiais aplicáveis.

**Harmonização de escopo e aceitação:** Aplicar ajuste vinculado, não reabrir produção confirmada. A correção da data preserva confirmação original, unicidade diária e não duplicidade. Complementação isolada mantém CONFIRMADA; retificação e estorno seguem EF-05. Devolução já efetivada não é revertida automaticamente.

#### RF-059 — Consultar situação de contabilização

**Cenário verificável de aceitação:** Consultar documento contabilizado: exibir referência de produção e histórico sem alterar status, selo ou localização.

**Descrição funcional:** O SROD deverá exibir estado e histórico de produção de caixas e documentos independentemente de status, selo e localização.

**Rastreabilidade:** RN-250.

**Atos complementares — referências de consulta:** PC-05.23, EF-05.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.23:** Situações da entidade Produção: A — Adotar EM ELABORAÇÃO, CONFIRMADA, CANCELADA, RETIFICADA e ESTORNADA, sendo as duas últimas derivadas dos registros corretivos.

### 06.11. Ambientes operacionais

**Módulo:** Estantes, estações e turnos

#### RF-060 — Representar estantes regulares

**Cenário verificável de aceitação:** Exibir caixas 1, 40 e 41: posições 1 e 40 da primeira estante e 1 da segunda; lacunas preservadas.

**Descrição funcional:** O SROD deverá organizar por setor, projeto, composição e etapa, com 40 posições em cinco prateleiras e oito colunas, calcular posição fixa pela numeração e preservar lacunas e contexto durante filtros.

**Rastreabilidade:** RN-251, RN-252, RN-253, RN-254, RN-255, RN-256, RN-257.

**Atos complementares — referências de consulta:** PC-01.15.

**Especificação/aceitação complementada nesta auditoria:** Para n positivo, estante = piso((n−1)/40)+1; prateleira = piso(((n−1) mod 40)/8)+1; coluna = ((n−1) mod 8)+1. Verificar F081 → estante 003/prateleira 1/coluna 1 e F1000 → 025/5/8. Aplicar PC-01.15 no reposicionamento.

#### RF-061 — Organizar estantes de pendências

**Cenário verificável de aceitação:** Remover caixa das pendências: compactar posições; ordenar inicialmente por entrada sem impor FIFO.

**Descrição funcional:** O SROD deverá compartilhar pendências por setor, compactar e expandir posições, ordenar por antiguidade como padrão e permitir filtros e escolha livre autorizada.

**Rastreabilidade:** RN-258, RN-259, RN-260, RN-261.

**Atos complementares — referências de consulta:** PC-03.30, PC-06.04.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-03.30:** Data de entrada nas pendências e reingressos: B — Preservar a data de entrada durante a permanência contínua nas pendências, registrar datas individuais de cada causa e estabelecer nova entrada após saída efetiva e posterior reingresso.
- **PC-06.04:** Ordenação complementar das caixas em pendências: B — Manter a antiguidade da permanência como ordenação padrão, com filtros e ordenações complementares por causa, etapa e elegibilidade; preservar a livre seleção autorizada, sem FIFO obrigatório.

#### RF-062 — Operar estação personalizada

**Cenário verificável de aceitação:** Abrir estação em outra sessão da mesma pessoa: manter identidade única e cinco áreas, sem assumir caixa somente pela consulta.

**Descrição funcional:** O SROD deverá vincular estação única à pessoa, selecionar contexto autorizado e separar consulta de execução, sincronizar estantes origem/destino e permitir acompanhamento assistido sem apropriar identidade.

**Rastreabilidade:** RN-262, RN-263, RN-264, RN-265, RN-266, RN-267.

**Especificação/aceitação complementada nesta auditoria:** Exibir cabeçalho contextual e as cinco áreas aprovadas: estante de origem, bancada, estante de destino, pendências e urgentes. Alterar contexto de consulta sem liberar atribuição ativa (DOC-00 §12).

#### RF-063 — Configurar turnos e equipe

**Cenário verificável de aceitação:** Aplicar flexibilização autorizada de turno: calcular equipe pelo horário individual aplicável, independentemente de conexão.

**Descrição funcional:** O SROD deverá administrar turnos globais, disponibilidade semanal e flexibilizações autorizadas, determinar equipe por horário aplicável independentemente da conexão.

**Rastreabilidade:** RN-268, RN-269, RN-270, RN-271, RN-272, RN-273.

**Complementação funcional aprovada no DOC-05 — CF05-01:** O sistema deverá permitir cadastro manual autorizado do calendário global e exceções setoriais, com nove classificações e três efeitos aprovados, data, período ou recorrência anual; aplicar precedência global, setorial, programação ordinária e exceção individual autorizada. Separar consulta e configuração administrativa (PER-290–293) das consultas operacionais de equipe programada (PER-171) e própria programação (PER-172), nos respectivos escopos; estas não concedem consulta administrativa do calendário. Admitir inclusão, alteração futura, encerramento de vigência futura e cancelamento ainda não aplicado conforme CA05-11; não admitir exclusão definitiva, importação externa ou alteração retroativa ordinária. Apresentar e revalidar impacto; preservar atribuições e atividades. Alterações globais de turno têm vigência definida, aplicam-se às ocorrências ainda não iniciadas, preservam histórico e exceções válidas; distinguir associação ao turno de horário próprio. Turnos especiais autorizados podem atravessar uma mudança de data, com início/fim definidos e duração inferior a 24 horas; referência na data inicial, eventos em datas efetivas, sem sobreposição incompatível. Notificar no término individual quando aplicável, não à meia-noite por si só. Dias sem expediente não bloqueiam operações autorizadas; distinguir equipe programada e atuação fora do horário.

**Referências complementares:** DOC05:04.01–04.23; CA05-08–13; consultar DOC-05 e DOC-04 v1.1 em consolidação.

**Cenário complementar de aceitação (não executado):** Alterar calendário setorial com PER-293: não alterar calendário global nem atribuições; alterar turno já iniciado: preservar ocorrência; turno especial 22h–02h: manter ocorrência única e notificar apenas no término quando aplicável.

#### RF-064 — Tratar passagem de turno

**Cenário verificável de aceitação:** Encerrar turno com atividade em curso em duas sessões: gerar uma ocorrência sincronizada, sem mover material.

**Descrição funcional:** O SROD deverá notificar encerramento com trabalho em andamento sem mover automaticamente; mostrar atribuições remanescentes e permitir atribuição fora do horário e passagem por interrupção/retomada.

**Complementação funcional aprovada:** 02.06 (§10.4): ocorrência única no encerramento do horário individual aplicável, sincronizada entre sessões.

**Rastreabilidade:** RN-274, RN-275, RN-276, RN-277.

**Atos complementares — referências de consulta:** PC-03.19.

#### RF-065 — Apresentar conectividade operacional

**Cenário verificável de aceitação:** Desconectar usuário com caixa atribuída: mostrar conectividade correspondente e preservar responsabilidade.

**Descrição funcional:** O SROD deverá distinguir online, offline, sem acesso direto e reconectando, preservar atribuições e não inferir presença física ou produtividade.

**Rastreabilidade:** RN-278, RN-279, RN-280.

### 06.12. Pessoas e autorização

**Módulo:** Usuários, perfis e permissões

#### RF-066 — Administrar perfis

**Cenário verificável de aceitação:** Adicionar perfil administrativo autorizado: manter perfil operacional e escopos independentes.

**Descrição funcional:** O SROD deverá manter cinco perfis oficiais e coexistência de perfil operacional e administrativo adicional, com responsabilidades e privilégios independentes.

**Rastreabilidade:** RN-281, RN-282, RN-283, RN-284, RN-285, RN-286, RN-287.

#### RF-067 — Gerenciar trabalhadores e acesso

**Cenário verificável de aceitação:** Cadastrar trabalhador sem credenciais: manter registro válido e distinguir habilitação de acesso da situação cadastral.

**Descrição funcional:** O SROD deverá cadastrar trabalhadores independentemente de credenciais, criar contas administrativamente e controlar habilitação e situação cadastral separadamente.

**Rastreabilidade:** RN-288, RN-289, RN-290, RN-291.

#### RF-068 — Configurar permissões

**Cenário verificável de aceitação:** Configurar regra Herdar, Permitir ou Negar: aplicar matriz e escopo vigentes sem presumir permissões não definidas.

**Descrição funcional:** O SROD deverá administrar perfil, setores, etapas e ações, escopo administrativo independente, padrões por perfil e ajustes Herdar, Permitir e Negar, conforme matriz competente.

**Rastreabilidade:** RN-292, RN-293, RN-294, RN-295, RN-296, RN-297, RN-298, RN-299, RN-300.

#### RF-069 — Validar e revogar privilégios

**Cenário verificável de aceitação:** Revogar autorização enquanto caixa está atribuída: bloquear nova ação não autorizada, preservar progresso e responsabilidade até operação válida.

**Descrição funcional:** O SROD deverá negar por padrão, validar menor privilégio e autoridade de concessão, manter permissões até alteração, auditar mudanças e preservar progresso após revogação, sem dispensar regras de negócio.

**Rastreabilidade:** RN-301, RN-302, RN-303, RN-304, RN-305, RN-306, RN-307.

**Atos complementares — referências de consulta:** PC-02.12, PC-03.13.

#### RF-070 — Proteger identidade e informações

**Cenário verificável de aceitação:** Consultar dado fora do escopo por interface ou cache: impedir exposição; atuação assistida não assume identidade do executor.

**Descrição funcional:** O SROD deverá impedir falsa identidade na atuação assistida, manter atribuições após encerramento de sessão e restringir dados operacionais e individuais ao escopo autorizado.

**Rastreabilidade:** RN-308, RN-309, RN-310.

**Atos complementares — referências de consulta:** AJ-06.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **AJ-06:** Proteção das informações autorizadas (RN-310): RN-310 · DOC-00 §§14 e 22.5 A restrição é transversal e alcança também os dados disponibilizados por cache. Proposta Explicitar a aplicação da regra às informações recuperadas por mecanismos de cache, mantendo sua implementação no DOC-11.

### 06.13. Comunicação e histórico

**Módulo:** Eventos, notificações e auditoria

#### RF-071 — Registrar acontecimentos

**Cenário verificável de aceitação:** Confirmar operação em lote: registrar acontecimentos individuais pertinentes; notificar somente conforme catálogo.

**Descrição funcional:** O SROD deverá manter catálogo central e registrar acontecimentos confirmados distinguindo evento, histórico e necessidade de notificação.

**Complementação funcional aprovada:** 02.01 (§10.4): aplicar catálogo aprovado de acontecimentos.

**Rastreabilidade:** RN-311, RN-312, RN-313, RN-314.

#### RF-072 — Distribuir notificações autorizadas

**Cenário verificável de aceitação:** Gerar reprovação: distribuir aos destinatários efetivamente responsáveis e autorizados conforme matriz e essencialidade aprovadas.

**Descrição funcional:** O SROD deverá aplicar matriz de destinatários e prioridades Informativa, Atenção e Crítica, exclusivamente por canal interno e com autorização revalidada.

**Complementação funcional aprovada:** 02.02–02.07 (§10.4), 03.01–03.05 (§10.5): aplicar matrizes de destinatários, prioridade, essencialidade e agrupamento.

**Rastreabilidade:** RN-315, RN-316, RN-317, RN-318.

**Cenário de aceitação complementar:** A mesma ocorrência de encerramento do horário individual gera uma notificação por destinatário, não uma por sessão; agrupar apenas mesma operação, tipo, contexto e destinatário com prioridade/essencialidade compatíveis (§§10.4–10.5).

**Harmonização de escopo e aceitação:** Aplicar conjuntamente matrizes aprovadas §§10.4–10.5 e autorização vigente. PC-05.30 distingue permissões de produção dos destinatários de notificações; a concessão é tratada em RF-068/DOC-04.

#### RF-073 — Consultar e organizar notificações

**Cenário verificável de aceitação:** Agrupar cinco reprovações da mesma operação: preservar registros individuais; arquivar sem resolver reprovação; essencial não desativável.

**Descrição funcional:** O SROD deverá persistir para offline, apresentar central não bloqueante, agrupar sem perder rastreabilidade, respeitar preferências sem suprimir essenciais e separar leitura/arquivamento de resolução operacional.

**Complementação funcional aprovada:** 03.06–03.07 (§10.5): leitura e arquivamento independentes; operações da central sincronizadas, sem modificar impedimentos.

**Rastreabilidade:** RN-319, RN-320, RN-321, RN-322, RN-323, RN-324.

#### RF-074 — Administrar retenção de notificações

**Cenário verificável de aceitação:** Notificação nunca lida nem arquivada: não expirar inicialmente; primeira leitura inicia prazo de 90 dias configurável; remoção não apaga histórico.

**Descrição funcional:** O SROD deverá permitir política configurável, inicialmente 90 dias para lidas ou arquivadas, independente da retenção do histórico operacional.

**Complementação funcional aprovada:** 03.08–03.10 (§10.5): preservar nunca lidas nem arquivadas; prazo inicial de 90 dias a partir da primeira leitura ou arquivamento, sem reinício; remover expiradas preservando histórico.

**Rastreabilidade:** RN-325, RN-326.

**Cenário de aceitação complementar:** Notificação nunca lida nem arquivada não expira inicialmente. Primeira leitura ou arquivamento inicia prazo configurado (inicialmente 90 dias); marcar não lida ou desarquivar não reinicia prazo. Remoção por expiração preserva acontecimentos históricos (§10.5).

#### RF-075 — Registrar histórico e correções

**Cenário verificável de aceitação:** Corrigir registro operacional: preservar acontecimento original e vincular correção, autoria e datas.

**Descrição funcional:** O SROD deverá individualizar eventos inclusive em lote, preservar dados aplicáveis, datas de execução e registro, executor e registrador, tentativas, eventos administrativos e excepcionais; corrigir por novos registros vinculados.

**Rastreabilidade:** RN-327, RN-328, RN-329, RN-330, RN-331, RN-332, RN-333, RN-334.

**Atos complementares — referências de consulta:** PC-03.25, PC-03.29.

**Complementação funcional aprovada no DOC-05 — CF05-01:** O sistema deverá permitir regularização individual excepcional de atividade mediante PER-116 efetiva e hipótese aprovada: indisponibilidade comprovada do SROD, falha de registro após reconciliação, omissão comprovada ou ausência constatada em conferência com evidência suficiente. Verificar executor identificado, elegibilidade histórica, autorização atual do registrador, coerência temporal, dependências, tentativas, duplicidade e dados obrigatórios. Preservar executor, registrador, datas efetivas e momento real da regularização; não inventar horários nem admitir lote. Corrigir datas e autoria comprovadas mediante registro vinculado, justificativa e evidências; sem prazo fixo inicial, condicionado à análise. Preservar estado atual salvo correção específica autorizada, produção confirmada e fórmulas dos indicadores; analisar impactos, reapurar indicadores afetados conforme critérios vigentes e aplicar ajustes de produção próprios quando necessários.

**Referências complementares:** DOC05:05.01–05.17, 05.21, 05.24–05.26; CA05-14; consultar DOC-05 e DOC-04 v1.1 em consolidação.

**Cenário complementar de aceitação (não executado):** Registro posterior sem executor identificável, evidência suficiente ou dado temporal obrigatório: rejeitar; registro válido preserva original e autoria; falha de confirmação exige reconciliação anterior; produção confirmada não muda automaticamente.

#### RF-076 — Consultar e preservar auditoria

**Cenário verificável de aceitação:** Consultar auditoria sem autorização: rejeitar; consulta autorizada permite rastrear ajustes de produção conforme política aplicável.

**Descrição funcional:** O SROD deverá restringir acesso, permitir arquivamento e recuperação conforme política institucional e consultar histórico de produção e seus ajustes.

**Rastreabilidade:** RN-335, RN-336, RN-337.

**Atos complementares — referências de consulta:** PC-05.30.

#### RF-077 — Sincronizar acontecimentos

**Cenário verificável de aceitação:** Reprocessar comunicação já distribuída: evitar duplicidade; revogação impede recuperar conteúdo não autorizado.

**Descrição funcional:** O SROD deverá impedir duplicidades, detectar conflitos sem sobrescrita silenciosa e revalidar autorização ao distribuir ou recuperar informações.

**Complementação funcional aprovada:** 02.06 (§10.4), 03.07 (§10.5): sincronizar ocorrência única e operações da central entre sessões.

**Rastreabilidade:** RN-338, RN-339, RN-340.

**Atos complementares — referências de consulta:** PC-05.30, PC-06.09.

### 06.14. Análise e relatórios

**Módulo:** Dashboard, indicadores e exportações

#### RF-078 — Administrar catálogo de indicadores

**Cenário verificável de aceitação:** Consultar indicador em dois módulos com mesmos filtros e versão: resultados conciliáveis; definição e registros constitutivos acessíveis conforme autorização.

**Descrição funcional:** O SROD deverá manter fórmulas versionadas, unidades, fontes, datas de referência, recortes autorizados e acesso aos registros constitutivos.

**Complementação funcional aprovada:** 01.01, 01.05, 01.08 (§08.2.1): sete dimensões, datas por natureza e fórmulas versionadas.

**Rastreabilidade:** RN-341, RN-342, RN-343, RN-344, RN-345.

**Atos complementares — referências de consulta:** AJ-05.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **AJ-05:** Abrangência da dimensão de produção oficial (RN-366): RN-366 · DOC-00 §17.2 Os relatórios confirmados estão previstos, mas a dimensão analítica também deve acompanhar estoque elegível e comparação com CQ. Proposta Preservar a regra de relatórios oficiais. Vincular estoque elegível, evolução da produção e comparação com CQ às RN-216, RN-341 e RN-343 e aos indicadores específicos do DOC-02.

**Harmonização de escopo e aceitação:** ESC-01 restringe o catálogo às medidas existentes. AJ-05 exige estoque elegível, evolução e comparação com CQ já previstos; não autoriza novo indicador.

#### RF-079 — Apurar atividades e retrabalho

**Cenário verificável de aceitação:** Concluir duas atividades originais e uma correção no mesmo documento: contar um documento distinto, duas originais, um retrabalho e três atividades de esforço.

**Descrição funcional:** O SROD deverá distinguir documentos distintos, atividades originais, retrabalho e esforço total, atribuindo medidas ao executor efetivo.

**Complementação funcional aprovada:** 01.04–01.05 (§08.2.1): originais e retrabalho formalmente vinculado separados; retomada não é retrabalho por si.

**Rastreabilidade:** RN-346, RN-347, RN-348.

#### RF-080 — Apurar progresso e conclusão

**Cenário verificável de aceitação:** Conjunto de 100 documentos, 10 excluídos por retirada/cancelamento e 72 aplicáveis concluídos: conclusão 80%, sem contabilizar os 10 como concluídos.

**Descrição funcional:** O SROD deverá exibir separadamente progresso das atividades, conclusão integral, retirada e cancelamento, com documentos e páginas como medidas complementares.

**Complementação funcional aprovada:** 01.03 (§08.2.1): denominadores do conjunto aplicável; condições históricas separadas.

**Rastreabilidade:** RN-349, RN-350, RN-351.

**Cenário de aceitação complementar:** Conjunto de 100 documentos, 8 retirados antecipadamente e 2 cancelados, com 72 dos 90 aplicáveis integralmente concluídos: exibir 80% e contagens históricas separadas. Não contar saída excepcional como conclusão (§08.2.1).

#### RF-081 — Apurar recebimento e custódia

**Cenário verificável de aceitação:** Receber, cadastrar e devolver material: apresentar quantidades independentes e saldo efetivo por origem, sem dupla entrada por cadastro.

**Descrição funcional:** O SROD deverá apresentar quantidades e saldos independentes por eventos e dimensões válidas.

**Complementação funcional aprovada:** 04.01–04.03 (§10.6): aplicar fórmulas e tratamento histórico e de quantidades desconhecidas.

**Rastreabilidade:** RN-352.

**Atos complementares — referências de consulta:** PC-04.05, PC-04.23.

#### RF-082 — Apurar qualidade

**Cenário verificável de aceitação:** Primeiras avaliações de duas etapas: calcular taxas separadas por etapa e versão, sem taxa global; denominador zero não produz 0%.

**Descrição funcional:** O SROD deverá apresentar avaliações, reprovações, correções e tentativas; calcular taxa pela primeira avaliação no recorte e sinalizar ausência de denominador válido.

**Complementação funcional aprovada:** 01.02 (§08.2.1): primeira avaliação por documento, etapa e versão, sem reinício por recorte. AUD-01-A: apresentar taxa exclusivamente por etapa avaliadora e versão do fluxo, sem taxa global entre etapas/versões. Verificar que 10/100 na Validação e 5/100 no CQ resultam em 10% e 5% separados; não apresentar 7,5% como taxa global. Denominador zero: resultado indeterminado.

**Rastreabilidade:** RN-353, RN-354, RN-355.

**Atos complementares — referências de consulta:** PC-04.05.

**Harmonização de escopo e aceitação:** AUD-01 restringe taxa à etapa avaliadora e versão; quantidades desconhecidas e denominador inválido não são zero. Não somar taxas de etapas.

#### RF-083 — Apurar urgências, tempos e gargalos

**Cenário verificável de aceitação:** Permanência de 150 minutos com 30 de espera inicial, 90 de execução, 15 de interrupção e 15 de espera final: distinguir medidas; marco ausente não gera duração fictícia.

**Descrição funcional:** O SROD deverá distinguir condições dos urgentes, permanência e intervalos de execução, causas e antiguidade de pendências; analisar gargalos conjuntamente, sem monitorar trabalho ativo.

**Complementação funcional aprovada:** 01.06–01.07 (§08.2.1): intervalos válidos sem pausas, dados incompletos sinalizados e análise consultiva conjunta. AUD-02-B: distinguir espera para início, interrupção e espera para encaminhamento pelos acontecimentos válidos. Intervalos fechados: fim menos início; abertos com início conhecido: até a referência, com indicação provisória; insuficientes: duração indeterminada. Exibir subtotal conhecido sem confundi-lo com total completo. Não inferir trabalho físico ativo ou inatividade pessoal.

**Rastreabilidade:** RN-356, RN-357, RN-358, RN-359, RN-360.

**Atos complementares — referências de consulta:** PC-02.13, PC-03.30, PC-06.04.

**Harmonização de escopo e aceitação:** AUD-02 distingue espera inicial, interrupção e espera de encaminhamento. PC-02.13 exclui duração indeterminada de cálculos que dela dependam; não inferir espera pela diferença de permanência e execução.

#### RF-084 — Consultar metas e acompanhamento individual

**Cenário verificável de aceitação:** Meta coletiva não alcançada: não bloquear operação nem emitir alerta automático de desempenho; não apresentar ranking individual.

**Descrição funcional:** O SROD deverá permitir metas coletivas consultivas, sem alertas de desempenho, previsões ou rankings; restringir acompanhamento individual.

**Complementação funcional aprovada:** 01.01 (§08.2.1): acompanhamento individual transversal e autorizado.

**Rastreabilidade:** RN-361, RN-362, RN-363, RN-364, RN-365.

**Atos complementares — referências de consulta:** PC-05.04.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.04:** Unidade e periodicidade das metas coletivas: B — Permitir metas coletivas configuráveis por contexto autorizado, indicador, unidade e período, distinguindo metas de atividades das metas de produção oficial, sempre consultivas.

#### RF-085 — Emitir relatórios oficiais de produção

**Cenário verificável de aceitação:** Emitir quatro níveis de produção com mesmos recortes: conciliar totais, incluir ajustes confirmados e preservar consulta histórica separada.

**Descrição funcional:** O SROD deverá apresentar resultado atualizado por data de referência, setor e projeto, nos quatro níveis aprovados, usando valores históricos confirmados e ajustes; reconstruir anteriores via histórico autorizado.

**Complementação funcional aprovada:** 05.01–05.07 (§10.7): níveis independentes/combinados, campos mínimos, composição sem dupla contagem, indicação de ajustes, modelos controlados, referência de emissão e resultado vazio válido.

**Rastreabilidade:** RN-366, RN-367, RN-368.

**Atos complementares — referências de consulta:** AJ-05, PC-05.03, PC-05.28, PC-05.29, PC-06.07.

**Cenário de aceitação complementar:** Emitir níveis separados ou combinados com mesmos totais no mesmo recorte. Resultado vazio válido: zeros e indicação de ausência; falha ou falta de acesso não equivalem a zero. Identificar ajustes sem disponibilizar versões anteriores no relatório oficial (§10.7).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-05.28:** Reprodução de relatórios históricos: A — Apresentar exclusivamente o resultado atualizado.
- **PC-05.29:** Formato institucional dos relatórios de produção: B — Preservar o conteúdo normativo e os quatro níveis de detalhamento aprovados, permitindo modelos institucionais configuráveis sem alterar fórmulas, quantitativos ou permissões; detalhar os modelos nos DOC-02 e DOC-10.
- **PC-06.07:** Relatórios atualizados versus histórico de produção: A — Apresentar exclusivamente o resultado atualizado nos relatórios oficiais, preservando consulta e reconstrução dos resultados anteriores no histórico e na auditoria autorizada, sem exigir seletor de versões nos relatórios.

**Harmonização de escopo e aceitação:** PC-05.28 e PC-06.07 são complementares: resultado atualizado nos relatórios oficiais; reconstrução anterior somente no histórico/auditoria autorizados. Indicar ajustes aplicáveis sem seletor de versão histórica.

#### RF-086 — Personalizar e exportar análises

**Cenário verificável de aceitação:** Revogar acesso após gerar exportação: impedir download; personalização não altera fórmula oficial.

**Descrição funcional:** O SROD deverá permitir personalização sem alterar fórmulas e exportar PDF, Excel e CSV com autorização e auditoria.

**Complementação funcional aprovada:** 05.05–05.06 (§10.7), 06.09 (§10.8): modelos controlados, auditoria de emissão e metadados consultáveis/exportáveis conforme autorização.

**Rastreabilidade:** RN-369, RN-370.

**Atos complementares — referências de consulta:** PC-05.29.

**Especificação/aceitação complementada nesta auditoria:** Revalidar autorização na geração e no download, inclusive se houver revogação após solicitação; negar disponibilização fora do escopo e registrar auditoria (RN-370, DOC-00 §17.3). Processamento de grandes volumes não deve bloquear operação (15.42).

### 06.15. Preferências e experiência

**Módulo:** Navegação, autenticação e preferências

#### RF-093 — Autenticar e gerenciar sessão

**Cenário verificável de aceitação:** Autenticar usuário habilitado: permitir sessão válida; encerrar sessão sem alterar atribuição; acesso não habilitado permanece impedido.

**Descrição funcional:** O SROD deverá permitir acesso por nome de usuário ou e-mail cadastrado, recuperação controlada e encerramento de sessão; permitir múltiplas sessões com estação única, sem MFA inicialmente.

**Rastreabilidade:** DOC-00 §§22.4, 15; DOC-14 decisões 15.27–15.31, 16.42, 09.18.

#### RF-094 — Navegar nos ambientes integrados

**Cenário verificável de aceitação:** Abrir navegação em contexto não autorizado: negar acesso; consulta de contexto autorizado não assume trabalho.

**Descrição funcional:** O SROD deverá exibir ambiente operacional e estação personalizada, visão global resumida para Coordenação/Gerência, página inicial fixa por perfil e menu adaptado a permissões; oferecer acesso direto autorizado e navegação contextual.

**Rastreabilidade:** DOC-00 §§11–13; DOC-14 decisões 10.01–10.08, 10.11–10.13, 10.24, 13.15.

#### RF-095 — Consultar materiais em diferentes modos

**Cenário verificável de aceitação:** Pesquisar número ambíguo de caixa: distinguir contexto; consultar devolvida sem posicioná-la em estante ativa.

**Descrição funcional:** O SROD deverá oferecer modos visual, cartões e tabela com equivalência funcional, filtros e pesquisa global autorizados, localização e destaque da caixa; ocultar estantes vazias por padrão com opção de exibir e atenuar itens filtrados com opção de ocultar.

**Complementação funcional aprovada:** 06.09 (§10.8): campos dinâmicos consultáveis conforme configuração e autorização.

**Rastreabilidade:** DOC-00 §§10, 13; DOC-14 decisões 04.03–04.13, 10.09–10.10, 10.20.

**Especificação/aceitação complementada nesta auditoria:** Consulta de posição vazia deve distinguir ausência, não cadastro, outra localização e devolução conforme autorização; pesquisa desambigua contexto e mostra detalhe de caixa devolvida (DOC-00 §10).

#### RF-096 — Inspecionar caixas e documentos

**Cenário verificável de aceitação:** Inspecionar caixa e documento: apresentar dados e ações conforme autorização, sem alterar estado pela abertura.

**Descrição funcional:** O SROD deverá abrir modal central de caixa e drawer lateral direito do documento, preservar contexto e foco, distinguir consulta de atribuição e disponibilizar movimentação por arraste, botão ou teclado com confirmação proporcional.

**Rastreabilidade:** DOC-00 §§12–13; DOC-14 decisões 10.14–10.19, 14.19–14.20.

#### RF-097 — Configurar preferências de aparência e movimento

**Cenário verificável de aceitação:** Alternar tema, densidade, texto e movimento: aplicar preferência sem mudar dados operacionais.

**Descrição funcional:** O SROD deverá permitir temas claro, escuro e automático, densidades compacta, padrão e confortável, texto de 100% a 150% e movimento padrão, reduzido ou desativado.

**Rastreabilidade:** DOC-00 §§18; DOC-14 decisões 13.01–13.08.

#### RF-098 — Configurar preferências de consulta

**Cenário verificável de aceitação:** Selecionar paginação de tabelas 10/20/50/100/Todos e estantes 1/2/4/8/Todas: aplicar opções e preservar contexto pertinente.

**Descrição funcional:** O SROD deverá permitir preferências por módulo, paginação de estantes 1, 2, 4, 8 e Todas (inicial 2), tabelas e cartões 10, 20, 50, 100 e Todos, personalização de colunas, ordenação, filtros favoritos, menu e restauração de contexto.

**Complementação funcional aprovada:** 03.04 (§10.5): personalizar notificações opcionais por categoria e tipo, sem afetar essenciais.

**Rastreabilidade:** DOC-00 §§10, 18; DOC-14 decisões 13.09–13.14, 04.09.

#### RF-099 — Aplicar e restaurar preferências

**Cenário verificável de aceitação:** Restaurar preferência de uma categoria: preservar outras categorias e não alterar dados oficiais.

**Descrição funcional:** O SROD deverá sincronizar preferências pessoais e manter configurações locais específicas, aplicar imediatamente e permitir restauração individual, por categoria ou integral, sem alterar regras oficiais.

**Rastreabilidade:** DOC-00 §§18; DOC-14 decisões 13.24–13.26.

#### RF-100 — Oferecer interação acessível

**Cenário verificável de aceitação:** Executar movimentação por teclado ou alternativa ao arraste: obter mesmas validações; foco e rótulos acessíveis.

**Descrição funcional:** O SROD deverá permitir navegação por teclado, alternativas às movimentações, foco identificável e restaurado, leitores de tela, formulários rotulados e alternativas textuais/tabulares para gráficos.

**Rastreabilidade:** DOC-00 §§18; DOC-14 decisões 13.16–13.23.

#### RF-101 — Apresentar estados e feedback

**Cenário verificável de aceitação:** Simular carregamento, erro e perda de conexão: distinguir estados e não anunciar sucesso antes da confirmação.

**Descrição funcional:** O SROD deverá exibir carregamento, vazio, erro, falta de permissão, conexão perdida e ausência de resultados; preservar seleção, foco e edição durante atualizações e distinguir sucesso confirmado de processamento ou rejeição.

**Rastreabilidade:** DOC-00 §§13, 16, 20; DOC-14 decisões 10.21–10.25, 11.09, 14.21–14.24.

#### RF-102 — Consultar Dashboard e relatórios operacionais

**Cenário verificável de aceitação:** Aplicar mesmos filtros ao Dashboard e relatório correspondente: manter consistência de medidas e permitir detalhamento autorizado.

**Descrição funcional:** O SROD deverá oferecer Dashboard independente com cartões, gráficos, tabelas e filtros autorizados, relatórios predefinidos por assunto com filtros, colunas e agrupamentos configuráveis, detalhamento e exportação.

**Complementação funcional aprovada:** 01.01–01.08 (§08.2.1), 05.01–05.07 (§10.7): aplicar dimensões e critérios analíticos aprovados e relatórios de produção.

**Rastreabilidade:** DOC-00 §§17.2–17.3; DOC-14 decisões 10.12, 12.01–12.05, 12.25–12.31.

**Especificação/aceitação complementada nesta auditoria:** Permitir seleção e organização individual dos indicadores autorizados no Dashboard sem alterar dados, fórmulas ou permissões (RN-369, DOC-00 §17.3).

## 07. Requisitos transversais

**Módulo:** Validação, concorrência e limites

#### RF-087 — Validar dados e metadados

**Cenário verificável de aceitação:** Publicar versão de metadados com novo campo obrigatório: preservar cadastro anterior; rejeitar valor inválido no novo cadastro.

**Descrição funcional:** O SROD deverá validar integridade referencial e dados obrigatórios conforme configuração versionada do projeto, preservando registros históricos e aplicabilidade das alterações.

**Complementação funcional aprovada:** 06.01–06.09 (§10.8): aplicar catálogo de tipos, propriedades, composição, validações, normalização, condições, versionamento, publicação e disponibilidade de consulta.

**Rastreabilidade:** RN-371, RN-372, RN-373, RN-374, RN-375.

**Atos complementares — referências de consulta:** PC-01.12, PC-01.13, PC-04.11, PC-06.01.

**Cenário de aceitação complementar:** Identificador textual 000123 conserva zeros; zero e falso preenchidos são válidos se compatíveis com a configuração; ausência obrigatória impede confirmação; nova versão não invalida registros anteriores; dependência de geração indisponível impede publicação (§10.8).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.12:** Nova obrigatoriedade de metadado em documentos existentes: B — Aplicar a configuração aos novos cadastros, preservar a versão dos existentes e exigir migração expressa quando necessária.
- **PC-01.13:** Desativação de campos de metadados: B — Retirar o campo da utilização na nova configuração, preservando valores e versões históricas.

**Harmonização de escopo e aceitação:** As decisões do Bloco 06 acrescentam configuração complementar por composição e condições declarativas, preservando a configuração de projeto. Não alterar dados históricos automaticamente.

#### RF-088 — Validar operações no servidor

**Cenário verificável de aceitação:** Enviar ação por interface alternativa com estado ou autorização inválidos: rejeitar no servidor sem alterar estado oficial.

**Descrição funcional:** O SROD deverá efetivar somente estado confirmado, aplicar regras uniformes entre modalidades e validar condições vigentes, rejeitando ações incompatíveis.

**Rastreabilidade:** RN-376, RN-377, RN-378, RN-379, RN-380.

#### RF-089 — Confirmar operações críticas e lotes

**Cenário verificável de aceitação:** Simular falha em operação indivisível: preservar estado anterior; lote independente informa sucesso parcial por item.

**Descrição funcional:** O SROD deverá garantir unidade indivisível conforme modalidade, preservar consistência após falha, admitir sucesso parcial somente quando aprovado e individualizar resultados.

**Rastreabilidade:** RN-381, RN-382, RN-383, RN-384, RN-385.

**Atos complementares — referências de consulta:** AJ-07, PC-02.14, PC-02.18, PC-04.22, PC-05.24, PC-06.08.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.18:** Unidade de atomicidade das operações regulares: B — Aplicar atomicidade por atividade independente, por cadastro individual e por movimentação indivisível de caixa; detalhar lotes compostos de remessa e produção conforme suas regras específicas.
- **AJ-07:** Confirmação indivisível (RN-381): RN-381 · DOC-00 §§22.2–22.3 A obrigação transversal deve estar expressamente vinculada à natureza da operação, sem eliminar os lotes com sucesso parcial. Proposta Manter o enunciado aprovado e incluir referência normativa às RN-383–385.

**Harmonização de escopo e aceitação:** Unidade de integridade varia por operação: cadastro individual, atividade independente, movimentação indivisível de caixa, acontecimento de recebimento, devolução consolidada e confirmação/ajuste de produção. Sucesso parcial somente entre unidades independentes.

#### RF-090 — Tratar concorrência e reconexão

**Cenário verificável de aceitação:** Reenviar solicitação após perda de conexão: verificar resultado oficial e não repetir efeito; sem confirmação, sinalizar resultado desconhecido.

**Descrição funcional:** O SROD deverá preservar restrições em concorrência, distinguir reenvio de nova ação, sinalizar resultado desconhecido e recuperar estado oficial sem efetivar operações offline.

**Rastreabilidade:** RN-386, RN-387, RN-388, RN-389, RN-390, RN-391.

**Atos complementares — referências de consulta:** PC-02.17, PC-06.09, PC-06.10.

**Especificação/aceitação complementada nesta auditoria:** Aplicar PC-06.09: conflito de edição deve apresentar estado atual ao responsável autorizado, exigir revisão ou reaplicação consciente, sem sobrescrita silenciosa; combinação automática somente se comprovadamente compatível e prevista. Aplicar PC-02.17: reconciliar falha de registro de movimentação mediante verificação física e ação autorizada, sem duplicidade.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-02.17:** Movimentação física com falha de registro: B — Verificar o estado oficial e a localização física efetiva, reconciliar a divergência mediante operação autorizada e impedir duplicidade.
- **PC-06.09:** Resolução de conflitos em alterações concorrentes: B — Identificar conflitos, impedir sobrescrita incompatível, apresentar o estado atual ao responsável autorizado e exigir revisão ou reaplicação consciente da alteração. Combinações automáticas somente quando comprovadamente compatíveis e previstas.
- **PC-06.10:** Resultado desconhecido de operação sem recuperação imediata: B — Manter a condição de resultado desconhecido, impedir repetições incompatíveis, permitir consulta e reconciliação autorizada e, quando necessário, realizar conferência física e correção rastreável. Não inventar confirmação ou falha.

**Harmonização de escopo e aceitação:** Resultado desconhecido não é falha confirmada; impedir reenvio incompatível, consultar estado e reconciliar de forma autorizada. Não presumir localização física a partir da atualização da tela.

#### RF-091 — Controlar exclusão e correção

**Cenário verificável de aceitação:** Excluir entidade com dependência ou identidade protegida: rejeitar; correção autorizada preserva histórico conforme regra específica.

**Descrição funcional:** O SROD deverá distinguir exclusão técnica, cancelamento e desativação, validar dependências e preservar identidade e histórico das correções.

**Rastreabilidade:** RN-392, RN-393, RN-394.

**Atos complementares — referências de consulta:** PC-01.08, PC-01.10, PC-01.13, PC-01.14, PC-03.11, PC-03.14, PC-04.02, PC-05.13, PC-05.17.

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **PC-01.14:** Exclusão de entidades e configurações estruturais: B — Admitir exclusão autorizada somente quando não houver histórico, dependências ou identidade protegida; nos demais casos, utilizar desativação ou tratamento específico.

**Complementação funcional aprovada no DOC-05 — CF05-01:** O sistema deverá tratar inconsistências históricas conforme as dez classes procedimentais aprovadas, priorizando correção específica por entidade e autorização concreta. Preservar registro original, valores corrigidos, autoria, datas, justificativa, evidências e dependências; respeitar unidades de integridade. Quando não houver procedimento definido, preservar inconsistência, impedir apenas operações incompatíveis e encaminhar definição específica; não conceder autorização genérica. Considerar encerramento somente após confirmação das correções e validação das dependências.

**Referências complementares:** DOC05:05.18–05.26; CA05-14; consultar DOC-05 e DOC-04 v1.1 em consolidação.

**Cenário complementar de aceitação (não executado):** Inconsistência envolvendo produção e custódia: exigir procedimentos específicos sem alteração automática; ausência de procedimento: preservar registro e impedir operação incompatível, sem bloquear operações independentes válidas.

#### RF-092 — Preservar limites institucionais

**Cenário verificável de aceitação:** Consultar posição registrada: não afirmar verificação física por sensor; não armazenar PDF digitalizado nem usar preferência para alterar regra.

**Descrição funcional:** O SROD deverá preservar registros anteriores conforme plano de transição, restringir armazenamento a metadados e registros, não simular rastreamento físico ou vigilância e impedir que preferências contrariem regras oficiais.

**Rastreabilidade:** RN-395, RN-396, RN-397, RN-398, RN-399, RN-400.

**Atos complementares — referências de consulta:** AJ-08, PC-01.15, PC-02.17. PC-06.12 e EF-06–08 são referências de governança e dependências, tratadas nos §§10 e 12, não funções da aplicação.

**Cenário de aceitação complementar:** Movimentação confirmada altera localização registrada; não apresentar isso como verificação independente da posição física. Não inferir presença ou produtividade pessoal (AJ-08).

**Atos vigentes — responsabilidade funcional principal (leitura conjunta com as RN e os RF correlatos):**

- **AJ-08:** Correspondência entre localização real e registrada (RN-397): RN-397 · DOC-00 §§04 e 21 O sistema registra acontecimentos, mas não consegue observar ou verificar autonomamente a posição física do material. Proposta Acrescentar esclarecimento de que a localização registrada não constitui comprovação independente da localização física real.

**Harmonização de escopo e aceitação:** RN-395 e RN-400 e CF/EF documentais são diretrizes de preservação/governança, não novas telas ou operações; RN-397 limita a afirmação de localização real.

## 08. Catálogo funcional de indicadores e relatórios

### 08.1. Dimensões analíticas

Definição aprovada 01.01-B para P-RN-118: manter sete dimensões explícitas do DOC-00 §17.2: recebimento/devolução e custódia; atividades; qualidade; andamento; tempos e pendências; urgências; produção oficial. Acompanhamento individual é recorte autorizado transversal, não dimensão competitiva. Reconciliação aprovada pelo responsável na revisão do Bloco 01.

### 08.2. Medidas com fundamento vigente

| Medida | Critério funcional já fundamentado | Complementação aprovada ou dependência |
|---|---|---|
| Produção oficial | Somar unidades de caixas, documentos e páginas válidas dos itens confirmados, considerando efeitos de ajustes; data de referência da produção. | Campos e modelos funcionais aprovados (§10.7); apresentação visual DOC-10 |
| Taxa de reprovação | 100 × documentos reprovados na primeira avaliação / documentos avaliados pela primeira vez no recorte, exclusivamente por etapa avaliadora e versão; sem denominador válido, sem resultado fictício. | Primeira avaliação por documento, etapa avaliadora e versão do fluxo (01.02-B) |
| Progresso | Separar atividades concluídas e documentos integralmente concluídos. | Conjunto operacional aplicável e composição histórica separada (01.03-C) |
| Atividades | Separar documentos distintos, atividade original, retrabalho e esforço total, por executor efetivo. | Execução inicial regular e correções adicionais formalmente vinculadas à reprovação (01.04-B) |
| Custódia | Apurar entradas e saídas efetivas; transferência interna não constitui saída institucional; manter origem documental. | Fórmulas e eventos excepcionais especificados no §10.6; estrutura DOC-06 |
| Tempos | Distinguir permanência de intervalos registrados; conclusão direta sem início válido tem duração indeterminada. | Somar intervalos válidos, excluir interrupções, sinalizar dados incompletos (01.06-B) |
| Gargalos | Analisar conjuntamente medidas; não inferir trabalho ativo ou desempenho individual. | Análise conjunta consultiva por responsáveis autorizados (01.07-A) |
| Urgências | Separar etapa, situação, presença, retorno e impedimentos. | Data de referência conforme 01.05; recortes autorizados e estados independentes (§08.2.2) |

### 08.2.1. Decisões aprovadas na revisão do Bloco 01

| ID | Alternativa | Definição vigente para a consolidação |
|---|---|---|
| 01.01 | B | Sete dimensões analíticas; acompanhamento individual transversal autorizado. |
| 01.02 | B | Primeira avaliação por documento e etapa avaliadora, respeitando a versão do fluxo; não reiniciar pelo período consultado. |
| 01.03 | C | Progresso sobre obrigações aplicáveis; apresentar separadamente cancelamentos, retiradas e conclusões integrais. |
| 01.04 | B | Atividade original regular inicial; retrabalho adicional formalmente vinculado à correção de reprovação. Interrupção e retomada não constituem retrabalho por si. |
| 01.05 | B | Referência temporal conforme a natureza do indicador: recebimento efetivo; cadastro; conclusão de atividade; avaliação; conclusão de correção; saída efetiva; data de referência da produção; instante de registro da auditoria; posição de estoque/custódia na data consultada. |
| 01.06 | B | Somar intervalos de execução válidos, excluir interrupções, sinalizar dados incompletos e preservar duração indeterminada quando aplicável. |
| 01.07 | A | Identificação consultiva de gargalos mediante análise conjunta; sem classificação automática ou alertas por indicadores. |
| 01.08 | B | Versionar fórmulas, preservar definições anteriores e permitir reconstrução histórica autorizada quando houver dados suficientes; PC-06.07 permanece aplicável à produção. |

Aprovação expressa pelo usuário na revisão do Bloco 01, sem ressalvas. Identificadores de revisão locais, a registrar no DOC-14 na consolidação. A abrangência está fechada por ESC-01; conferir a especificação existente sem ampliar o catálogo.

### 08.2.2. Especificação das fórmulas dos indicadores existentes

As medidas abaixo traduzem as regras e decisões aprovadas; nomes são editoriais. Todas usam recorte autorizado (período, setor, projeto, composição, etapa, responsável e condições quando aplicáveis), fontes efetivamente registradas e exclusões pertinentes. Quantidades desconhecidas não são zero; denominador inválido implica resultado indeterminado. Contagens distintas não somam repetidamente a mesma identidade no mesmo recorte. A consulta deve permitir rastrear registros constitutivos e versão da fórmula (RN-341–345).

| Dimensão / medida | Fórmula ou critério | Unidade | Fonte e referência temporal |
|---|---|---|---|
| Recebimento: informados, recebidos e cadastrados | Somar separadamente quantidades válidas por dimensão, sem confundir desconhecido com zero | Caixas/documentos | Remessa e acontecimentos de recebimento/cadastro; data correspondente |
| Divergências | Contar registros distintos por situação e motivo | Divergências | Registro e histórico de divergência; data do acontecimento ou posição consultada |
| Devoluções | Contar itens efetivamente entregues, líquidos de correções aplicáveis, sem duplicidade | Caixas/documentos | Saída efetiva |
| Saldo de caixas/documentos | Fórmulas §10.6; origem documental independente da distribuição atual | Caixas/documentos | Custódia na data consultada |
| Documentos distintos processados | Contar identidades documentais distintas com atividade concluída válida | Documentos | Conclusão da atividade |
| Atividades originais | Contar execuções iniciais regulares concluídas | Atividades | Conclusão da atividade, executor efetivo |
| Retrabalho | Contar execuções adicionais concluídas formalmente ligadas a correção de reprovação | Atividades | Conclusão da correção, executor efetivo |
| Esforço total | Atividades originais + retrabalho | Atividades | Conclusão da atividade |
| Documentos avaliados | Contar documentos distintos avaliados no recorte | Documentos | Avaliação efetiva |
| Reprovações, correções, novas tentativas | Contar separadamente acontecimentos/tentativas correspondentes | Ocorrências/tentativas | Avaliação, conclusão da correção ou registro da tentativa conforme medida |
| Taxa de reprovação | 100 × primeiras avaliações reprovadas / primeiras avaliações aplicáveis; identidade de primeira avaliação por documento, etapa e versão; calcular separadamente por etapa e versão, sem taxa global (AUD-01-A) | % | Primeira avaliação efetiva no recorte; não reiniciar por período |
| Distribuição por etapa e situação | Contar documentos ou caixas distintos segundo a dimensão operacional consultada, sem confundir ambas | Documentos/caixas | Estado confirmado na data de referência |
| Progresso de atividades | 100 × obrigações aplicáveis concluídas / obrigações aplicáveis previstas; respeitar versão e etapas opcionais | % | Estado confirmado na data de referência |
| Conclusão integral | 100 × documentos aplicáveis integralmente concluídos / documentos sujeitos ao processamento regular no conjunto aplicável | % | Estado confirmado na data de referência |
| Condições históricas | Contar separadamente conclusões integrais, retiradas antecipadas e cancelamentos, sem conclusão fictícia | Documentos | Acontecimentos correspondentes |
| Permanência em etapa ou pendências | Diferença entre entrada e saída efetivas; para permanência aberta, até a data consultada; preservar reingressos separados | Tempo | Movimentações confirmadas |
| Execução registrada | Somar intervalos válidos de execução, excluindo interrupções; sem início válido, duração indeterminada; sinalizar incompletude | Tempo | Início/interrupção/retomada/conclusão válidos |
| Espera para início | Somar intervalos válidos entre disponibilidade para execução e início registrado; se aberto, até a referência, como provisório | Tempo | Acontecimentos válidos de disponibilidade e início (AUD-02-B) |
| Interrupções | Somar intervalos válidos entre interrupção e retomada ou encerramento aplicável; se aberto, até a referência, como provisório | Tempo | Acontecimentos de interrupção e retomada (AUD-02-B) |
| Espera para encaminhamento | Somar intervalos válidos entre aptidão para encaminhamento e movimentação confirmada; se aberto, até a referência, como provisório | Tempo | Aptidão e movimentação confirmadas (AUD-02-B) |
| Pendências | Contar caixas/documentos e causas separadamente por situação, motivo e antiguidade | Caixas/documentos/causas/tempo | Entrada e resolução de cada causa, posição consultada |
| Urgências | Contar documentos por etapa, situação, presença, retorno e impedimento independentemente | Documentos | Estado confirmado na data consultada |
| Produção oficial | Somar unidades válidas de caixa, documento e páginas dos registros confirmados, com efeitos líquidos de ajustes; sem duplicidade regular/excepcional/complementar | Caixas/documentos/páginas | Data de referência da produção |
| Estoque elegível não contabilizado | Contar caixas distintas elegíveis sem contabilização ativa da unidade, observadas exceções e reservas | Caixas | Elegibilidade na data consultada |
| Evolução e comparação com CQ | Apresentar séries independentes de produção oficial e CQ concluído, cada qual com sua data de referência | Caixas/documentos/páginas quando aplicável | Produção confirmada e atividades CQ válidas |

Gargalos: análise conjunta consultiva de estoque, entradas, saídas, antiguidade, pendências e qualidade, sem classificação automática; sinalizar insuficiência de dados. Metas exclusivamente coletivas, consultivas, por contexto, indicador, unidade e período (PC-05.04); não gerar alertas por metas. Não inferir tempo de trabalho físico ativo, rankings ou previsões. Medidas de páginas em indicadores gerais somente quando disponíveis. Fundamentação: DOC-00 §17.2, RN-341–365, decisões 01.01–01.08, §10.6 e PC-02.13.

**Escopo fechado — decisão expressa de 16/12/2026 (referência local ESC-01):** o catálogo contém exclusivamente indicadores já informados. As medidas acima e as medidas operacionais já previstas no §08.2.3 não autorizam ampliar o escopo. Preservar AUD-01-A e AUD-02-B. Inclusões futuras exigem governança normativa. P-RN-117 resolvida quanto à abrangência; a validação semântica da especificação permanece distinta.

### 08.2.3. Pontos de fechamento analítico — auditoria

- **AUD-01 — A (aprovada em 16/12/2026):** apresentar taxa por etapa avaliadora e versão, sem taxa global que misture unidades. A primeira avaliação não reinicia por período. P-RN-119; RN-354; RF-082; 01.02-B.
- **AUD-02 — B (aprovada em 16/12/2026):** distinguir espera para início, interrupções e espera para encaminhamento por acontecimentos válidos. Intervalos fechados usam marcos válidos; abertos com início conhecido podem ser calculados até a referência, sinalizados como provisórios; informação insuficiente implica duração indeterminada. Subtotal conhecido não equivale a total completo. Não inferir trabalho físico ativo ou inatividade pessoal. P-RN-123; RN-357–359; PC-02.13; RF-083; 01.06-B.
- Critério de aceitação ilustrativo: permanência de 150 minutos com 30 de espera inicial, 90 de execução, 15 de interrupção e 15 de espera de encaminhamento; apresentar as quatro medidas separadamente. Se faltar marco necessário, sinalizar duração indeterminada, sem completar artificialmente a soma.
- Medidas de ocupação das estantes (DOC-00 §10, decisão 04.13): contar posições ocupadas, vazias e capacidade exibida (40 por estante); ocupação = 100 × posições ocupadas / capacidade do conjunto consultado, quando válida. Contar urgências associadas e documentos fisicamente presentes separadamente; não presumir presença por vínculo cadastral. Indicar base parcial quando desconhecida.
- Resultados com filtros equivalentes devem ser conciliáveis; percentuais com bases diferentes não são somados. Não acrescentar indicadores; conferir unidade, recorte e validade das medidas existentes.

### 08.3. Relatórios

Recebimentos, devoluções, custódia, andamento, atividades, qualidade, pendências, urgências, histórico e produção oficial (DOC-00 §17.3). Produção: consolidado, setor/projeto, diário e analítico; data de referência, setor, projeto, caixas, documentos e páginas válidas; relação de materiais no nível analítico. Resultado atualizado nos relatórios; versões anteriores no histórico autorizado (PC-05.28, PC-06.07). Campos mínimos e configuração controlada aprovados no §10.7; detalhamento visual no DOC-10.

## 10. Pendências, dependências e limitações

### 10.1. Encaminhamentos expressos ao DOC-02

| ID | Pendência original | Situação na fonte | Encaminhamento |
|---|---|---|---|
| P-RN-070 | Definir as fórmulas completas de saldo por remessa, incluindo transferências, constituições internas, cancelamentos e destinações excepcionais. | Parcialmente resolvida | PC-04.23; DOC-02/06 |
| P-RN-091 | Definir o tratamento de notificações de encerramento de turno quando houver múltiplas sessões ou exceções individuais. | Encaminhada | DOC-02/05/11 |
| P-RN-105 | Formalizar o catálogo integral de acontecimentos operacionais e administrativos. | Encaminhada | DOC-02/06 |
| P-RN-106 | Formalizar a matriz padrão de destinatários por acontecimento e responsabilidade. | Encaminhada | DOC-02/04 |
| P-RN-107 | Definir a prioridade e a classificação de essencialidade de cada tipo de notificação. | Encaminhada | DOC-02 |
| P-RN-108 | Definir os critérios de agrupamento e individualização das notificações relacionadas. | Encaminhada | DOC-02/07 |
| P-RN-109 | Definir a retenção e a destinação das notificações não lidas. | Encaminhada | DOC-02/03 |
| P-RN-110 | Definir o marco inicial da contagem de retenção e as diferenças entre arquivamento e eventual exclusão de notificações. | Encaminhada | DOC-02/06 |
| P-RN-112 | Formalizar os acontecimentos e destinatários específicos de produção, estorno e retificação. | Parcialmente resolvida | PC-05.30; DOC-02/04/11 |
| P-RN-117 | Formalizar o catálogo integral de indicadores, incluindo fórmulas, unidades e critérios de cálculo. | Encaminhada | DOC-02 |
| P-RN-118 | Reconciliar as sete dimensões analíticas originalmente aprovadas com a dimensão de produção oficial. | Encaminhada | DOC-02/07 |
| P-RN-119 | Definir os recortes da taxa de reprovação e a identificação da primeira avaliação no contexto de cada etapa e período. | Encaminhada | DOC-02 |
| P-RN-120 | Definir os denominadores dos indicadores de progresso, incluindo etapas opcionais, documentos cancelados e retirados. | Encaminhada | DOC-02 |
| P-RN-121 | Definir os critérios completos de classificação das atividades originais, retrabalho e esforço total. | Encaminhada | DOC-02 |
| P-RN-122 | Definir as datas de referência específicas de cada indicador e os efeitos de registros posteriores à execução. | Encaminhada | DOC-02/06 |
| P-RN-123 | Definir as fórmulas de permanência, espera e execução, incluindo atividades sem início registrado e intervalos incompletos. | Parcialmente resolvida | PC-02.13; DOC-02 |
| P-RN-124 | Definir os critérios de análise conjunta para identificação de gargalos e tratamento de dados insuficientes. | Encaminhada | DOC-02 |
| P-RN-125 | Definir o tratamento de alterações nas fórmulas dos indicadores e a reprodução de resultados históricos calculados por versões anteriores. | Encaminhada | DOC-02/06 |
| P-RN-126 | Definir o formato institucional definitivo dos relatórios de produção oficial e seus campos obrigatórios. | Parcialmente resolvida | PC-05.29; DOC-02/10 |
| P-RN-127 | Formalizar os critérios completos de validade dos metadados dinâmicos e sua aplicação a diferentes projetos. | Parcialmente resolvida | PC-01.09–10, PC-01.12–13; DOC-02/06 |

### 10.1.1. Situação funcional após as 47 aprovações

A coluna de situação na fonte acima é histórica. A tabela abaixo distingue definição aprovada de dependência de detalhamento, sem encerrar unilateralmente registros oficiais do DOC-01.

| Pendência | Tratamento no DOC-02 |
|---|---|
| P-RN-070 | §10.6; RF-048/081; dados DOC-06 |
| P-RN-091 | 02.06; RF-064/072; procedimentos DOC-05 e técnica DOC-11 |
| P-RN-105 | 02.01; RF-071; dados DOC-06 |
| P-RN-106 | 02.03–04; RF-072; permissões DOC-04 |
| P-RN-107 | 03.01–03; RF-072/073 |
| P-RN-108 | 03.05; RF-072/073; apresentação DOC-07 |
| P-RN-109 | 03.08–10; RF-074; capacidade DOC-03 |
| P-RN-110 | 03.06–10; RF-073/074; dados DOC-06 |
| P-RN-112 | 02.05; RF-052/068/071/072; permissões DOC-04 e técnica DOC-11 |
| P-RN-117 | §08.2; RF-078–084; escopo resolvido por ESC-01; conferência semântica da especificação distinta |
| P-RN-118 | 01.01; RF-078; apresentação DOC-07 |
| P-RN-119 | 01.02 e AUD-01; RF-082 |
| P-RN-120 | 01.03; RF-080 |
| P-RN-121 | 01.04; RF-079 |
| P-RN-122 | 01.05 e §08.2.2; RF-078; dados DOC-06 |
| P-RN-123 | 01.06 e AUD-02; RF-083 |
| P-RN-124 | 01.07; RF-083 |
| P-RN-125 | 01.08; RF-078; dados DOC-06 |
| P-RN-126 | 05.01–07; RF-085/086; visual DOC-10 |
| P-RN-127 | 06.01–09; RF-087; dados DOC-06 |

### 10.2. Definições e pendências de consolidação

- Blocos 01 a 06 aprovados (44 definições); não reavaliar. P-RN-091, 105–110 e 112 tratados nos §§10.4–10.5, preservadas as interfaces documentais.
- P-RN-070: detalhamento funcional aprovado no Bloco 04; especificação de dados no DOC-06 pendente; vínculos aos RF incorporados.
- P-RN-119 e P-RN-123: escolhas complementares AUD-01-A e AUD-02-B aprovadas e incorporadas em RF-082, RF-083 e §08.2.3; validação residual do catálogo permanece.
- P-RN-117: escopo resolvido por ESC-01; consolidar exclusivamente indicadores já informados, sem reabrir escolhas do Bloco 01.
- P-RN-126 e P-RN-127: definições funcionais aprovadas nos §§10.7–10.8; permanecem os detalhamentos de dados e apresentação nos documentos competentes.

### 10.3. Limitações e impedimentos

A limitação de falha tardia permanece aceita (PC-03.21, PC-06.11, EF-08); não implementar retorno distante. P-RN-129 é encaminhada ao DOC-05/11, embora suas unidades de integridade impactem RF. A matriz integral original de permissões não foi recuperada, conforme DOC-00 Q-08A; não presumir concessões. Bloquear implementação de comportamentos dependentes de parâmetros ainda indefinidos, sem bloquear capacidades já determinadas. Não houve conferência semântica integral de todos os atos nem validação do sistema.

### 10.4. Decisões aprovadas na revisão do Bloco 02

Aprovação expressa pelo responsável, sem ressalvas. Identificadores locais de revisão; registro definitivo no DOC-14 ainda pendente.

| ID | Escolha | Definição |
|---|---|---|
| 02.01 | Aprovado | Catálogo inicial de acontecimentos, conforme detalhamento abaixo. |
| 02.02 | B | Notificar acontecimentos relevantes que exijam conhecimento, providência ou acompanhamento de outro responsável, e resultados de tarefas assíncronas solicitadas, preservadas notificações obrigatórias. |
| 02.03 | B | Determinar destinatários pela responsabilidade efetiva, perfil, setor, etapa, atribuição e permissões. |
| 02.04 | Aprovado | Matriz padrão de destinatários abaixo, com ajustes administrativos autorizados. |
| 02.05 | Aprovado | Matriz específica de produção abaixo. |
| 02.06 | B | Uma ocorrência por colaborador e encerramento do horário individual aplicável com atividade em andamento, sincronizada entre sessões, sem movimentação ou interrupção automática. |
| 02.07 | B | Não notificar persistentemente o autor apenas pela própria ação, salvo responsabilidade posterior, resultado assíncrono ou comunicação obrigatória. |

**Impactos:** RF-064, RF-071, RF-072, RF-077; P-RN-091, P-RN-105, P-RN-106, P-RN-112. Permissões detalhadas permanecem no DOC-04 e dados no DOC-06.

#### Catálogo inicial de acontecimentos aprovado (02.01)

| Categoria | Acontecimentos |
|---|---|
| Estrutura institucional | Cadastro, alteração, desativação, reativação e exclusão permitida de configurações |
| Identificação | Emissão de etiqueta, alteração de numeração, correção cadastral, substituição de registro e exaustão de sequencial |
| Fluxos | Publicação de versão, alteração estrutural, migração e desativação de etapa |
| Recebimento | Registro de entrada, recebimento parcial, conferência e disponibilização |
| Divergências | Identificação, análise, esclarecimento, resolução e reabertura |
| Cadastramento | Cadastro de caixa e documento, alteração, encerramento e reabertura cadastral |
| Atribuições | Atribuição, redistribuição e encerramento de responsabilidade |
| Execução | Início, conclusão, interrupção e retomada de atividade |
| Encaminhamento | Movimentação entre etapas e conclusão operacional |
| Selos | Atribuição, remoção, resolução e reativação |
| Urgências | Saída temporária, encaminhamento individual, retorno e retirada definitiva |
| Qualidade | Reprovação, correção, reavaliação e aceitação |
| Pendências | Entrada, identificação de causa, resolução e saída |
| Cancelamento | Cancelamento, reversão e destinação física |
| Custódia | Transferência, alteração de localização e reorganização física confirmada |
| Devolução | Saída regular, antecipada, parcial, estorno e encerramento da remessa |
| Produção | Elaboração, seleção, reserva, liberação, confirmação, cancelamento, complementação, retificação e estorno |
| Pessoas | Cadastro, alteração, desativação e habilitação de acesso |
| Permissões | Concessão, alteração e revogação de autorizações |
| Turnos | Alteração de horário, flexibilização e encerramento com atividade em andamento |
| Relatórios | Solicitação, conclusão ou falha de processamento de exportação |
| Segurança | Acontecimentos relevantes de autenticação, sessão e segurança |
| Administração | Alterações de configurações operacionais e administrativas |
| Comunicação | Alterações nas configurações de eventos e notificações |

#### Matriz padrão de destinatários aprovada (02.04)

| Acontecimento | Destinatários padrão |
|---|---|
| Nova remessa disponibilizada | Cadastradores autorizados e supervisores responsáveis |
| Divergência identificada | Servidores e supervisores responsáveis |
| Atribuição de caixa | Colaborador destinatário |
| Redistribuição de caixa | Colaborador anterior e novo responsável |
| Urgência atribuída | Responsável pelo documento, responsável pela caixa e supervisor |
| Retirada temporária de urgente | Responsável pela caixa e responsável pelo processamento individual |
| Retorno de urgente | Responsável pela caixa e supervisor responsável |
| Retirada definitiva | Responsáveis operacionais e de custódia afetados |
| Reprovação | Executor responsável pela correção e supervisor |
| Correção concluída | Responsável pela nova avaliação |
| Interrupção | Supervisor responsável |
| Pendência resolvida | Responsável pela retomada, quando identificado, e supervisor |
| Caixa encaminhada | Responsável destinatário, quando houver atribuição individual |
| Caixa integralmente concluída | Responsáveis pela supervisão e acompanhamento da saída |
| Devolução confirmada | Servidores e supervisores responsáveis |
| Encerramento de turno com atividade em andamento | Colaborador e supervisor responsável |
| Alteração de permissões | Usuário afetado, quando possuir acesso direto |
| Exaustão ou alerta antecipado de sequencial | Responsáveis autorizados pela configuração |
| Relatório ou exportação disponível | Usuário solicitante |
| Falha de relatório ou exportação | Usuário solicitante |

Coordenação/Gerência acompanha conforme escopo e matriz, sem distribuição indiscriminada. Revalidar autorizações.

#### Matriz de produção aprovada (02.05)

| Acontecimento | Notificação | Destinatários padrão |
|---|---|---|
| Criação de produção em elaboração | Não | Apenas histórico |
| Inclusão de caixas | Não | Apenas histórico |
| Remoção de caixas | Não | Apenas histórico |
| Reserva de caixas | Não | Apenas histórico e atualização operacional |
| Liberação administrativa de reserva | Sim | Responsável pela elaboração |
| Perda de elegibilidade de caixa selecionada | Sim | Responsável pela elaboração |
| Confirmação da produção | Sim | Responsáveis autorizados pela produção e gestão do setor |
| Cancelamento da elaboração | Sim | Responsáveis afetados pela operação |
| Confirmação de complementação | Sim | Responsáveis autorizados pela produção e gestão do setor |
| Retificação confirmada | Sim | Responsáveis pela produção e gestão do setor |
| Estorno confirmado | Sim | Responsáveis pela produção e gestão do setor |
| Retificação que afete devolução regular realizada | Sim | Responsáveis pela produção, custódia e devolução afetada |

Inclusão, remoção e reserva refletem-se em tempo real para usuários autorizados. A prioridade, essencialidade, agrupamento e retenção foram aprovadas no Bloco 03 (§10.5).

### 10.5. Decisões aprovadas na revisão do Bloco 03

Aprovação expressa pelo responsável, sem ressalvas. IDs locais de revisão; registro definitivo no DOC-14 pendente. Referências: RN-317–326, RN-338, decisões 11.06–11.16 e 11.25, DOC-00 §16, P-RN-107–110.

| ID | Escolha | Definição |
|---|---|---|
| 03.01 | Aprovado | Informativa: comunicação relevante sem intervenção prioritária; Atenção: exige conhecimento, avaliação ou providência; Crítica: impacto relevante na integridade, continuidade, segurança ou consistência oficial, exige tratamento prioritário. Não implica diálogo bloqueante. |
| 03.02 | B | Prioridade e essencialidade independentes; toda crítica é essencial. |
| 03.03 | Aprovado | Matriz abaixo; destinatários do Bloco 02 preservados. |
| 03.04 | B | Preferências por categoria e tipo opcional, inicialmente habilitados; essenciais obrigatórias. Desabilitar impede novas notificações opcionais correspondentes, sem eliminar anteriores ou histórico. |
| 03.05 | B | Agrupar pela mesma operação, tipo, destinatário e contexto autorizado; separar prioridades ou essencialidades distintas; preservar acontecimentos individuais. Não agrupar apenas por proximidade temporal ou caixa. |
| 03.06 | B | Leitura e arquivamento independentes; admitir arquivar sem ler. |
| 03.07 | Aprovado | Marcar lida/não lida, marcar todas como lidas no conjunto abrangido, arquivar, arquivar selecionadas, desarquivar enquanto disponível, consultar acontecimento autorizado e expandir agrupamento. Sincronizar leitura e arquivamento entre sessões; não alterar impedimentos ou estado operacional. |
| 03.08 | B | Preservar notificações nunca lidas nem arquivadas, sem expiração automática inicial; consulta condicionada à autorização vigente. |
| 03.09 | B | Prazo configurável, inicialmente 90 dias, desde primeira leitura ou primeiro arquivamento, o que ocorrer primeiro. Não reiniciar ao marcar não lida ou desarquivar; retenção iniciada continua aplicável. |
| 03.10 | B | Remover notificações expiradas mediante rotina autorizada, distinta de arquivamento pessoal; preservar acontecimentos, auditoria e registros necessários à não duplicidade. Não aplicar 90 dias ao histórico operacional ou produção. |

#### Matriz aprovada de prioridade e essencialidade (03.03)

| Notificação | Prioridade | Essencialidade |
|---|---|---|
| Nova remessa disponibilizada | Informativa | Opcional |
| Divergência identificada | Atenção | Essencial |
| Atribuição de caixa | Informativa | Essencial |
| Redistribuição de caixa | Atenção | Essencial |
| Urgência atribuída | Atenção | Essencial |
| Retirada temporária de urgente | Atenção | Essencial |
| Retorno de urgente | Informativa | Essencial |
| Retirada definitiva | Atenção | Essencial |
| Reprovação | Atenção | Essencial |
| Correção concluída | Informativa | Essencial |
| Interrupção | Atenção | Essencial |
| Pendência resolvida | Informativa | Essencial |
| Caixa encaminhada com destinatário individual | Informativa | Essencial |
| Caixa integralmente concluída | Informativa | Opcional |
| Devolução confirmada | Informativa | Essencial |
| Encerramento de turno com atividade em andamento | Atenção | Essencial |
| Liberação administrativa de reserva | Atenção | Essencial |
| Perda de elegibilidade de caixa selecionada | Atenção | Essencial |
| Confirmação de produção | Informativa | Opcional |
| Cancelamento da elaboração | Atenção | Essencial |
| Complementação confirmada | Informativa | Opcional |
| Retificação confirmada | Atenção | Essencial |
| Estorno confirmado | Atenção | Essencial |
| Retificação que afete devolução regular realizada | Crítica | Essencial |
| Alteração de permissões | Informativa | Essencial |
| Alerta antecipado de sequencial (95%) | Atenção | Essencial |
| Exaustão do sequencial (99999) | Crítica | Essencial |
| Relatório ou exportação disponível | Informativa | Opcional |
| Falha de relatório ou exportação | Atenção | Essencial |

Interfaces: DOC-03 (capacidade e retenção), DOC-06 (dados e persistência), DOC-07 (apresentação e agrupamento).

### 10.6. Bloco 04 — Custódia e saldos (aprovado)

| Decisão | Alternativa | Definição |
|---|---|---|
| 04.01 | B | Apresentar separadamente saldo por origem e distribuição física atual. |
| 04.02 | B | Apresentar quantitativo conhecido, sinalizando saldo parcial ou indeterminado; não tratar desconhecido como zero. |
| 04.03 | B | Apresentar posição histórica corrigida e permitir reconstrução autorizada da posição originalmente conhecida. |

Fundamentação: P-RN-070, PC-04.05, PC-04.12–16, PC-04.19–25, PC-03.09, DOC-00 §§09.3–09.5, decisão 07.18; RF-048 e RF-081.

**Fórmulas derivadas:** saldo de caixas = caixas efetivamente recebidas + caixas constituídas internamente − saídas efetivas de caixas + efeito líquido de ajustes autorizados ainda não computados. Saldo de documentos por origem = documentos efetivamente recebidos − saídas documentais efetivas + efeito líquido de ajustes autorizados ainda não computados. Não duplicar correções ou estornos. Quantidades desconhecidas impedem afirmar saldo definitivo.

Transferências, cadastramento de material recebido, retirada temporária, cancelamento cadastral e produção não alteram o saldo institucional. Constituição interna acrescenta caixa, não documentos. Devolução baixa apenas materiais efetivamente entregues, na origem documental correspondente. Estorno válido reverte efeitos pertinentes; nova entrada física é novo recebimento. Substituição cadastral não é entrada. Encerramento definitivo exige resolução das obrigações originárias, inclusive materiais transferidos. Preservar acontecimentos originais, data efetiva, autoria e registro das correções. Encaminhar cenários ao DOC-13 e estrutura de dados ao DOC-06.

### 10.7. Bloco 05 — Relatórios oficiais de produção (aprovado)

| Decisão | Alternativa | Definição |
|---|---|---|
| 05.01 | B | Permitir emissão independente ou combinada dos quatro níveis: consolidado, setor/projeto, diário e analítico. |
| 05.02 | Proposta aceita | Adotar campos mínimos obrigatórios gerais e específicos por nível, conforme relação abaixo. |
| 05.03 | B | Incorporar quantitativos válidos aos totais oficiais, distinguindo composição regular, excepcional e complementar, sem duplicar itens que pertençam a mais de uma classificação. |
| 05.04 | B | Apresentar exclusivamente resultados oficiais atualizados, indicando existência de retificações ou estornos aplicáveis ao recorte; versões anteriores somente no histórico e auditoria autorizada. |
| 05.05 | Proposta aceita | Adotar configuração controlada dos modelos institucionais, conforme limites abaixo. |
| 05.06 | B | Atribuir referência única a cada emissão oficial, vinculada à auditoria, solicitante, data e horário, filtros, níveis, formato e versão do modelo. Não exigir armazenamento permanente do arquivo gerado. |
| 05.07 | B | Permitir emissão sem produção contabilizada, com indicação expressa e quantitativos zero quando a ausência de registros válidos estiver confirmada; distinguir falha, falta de acesso e indisponibilidade. |

**Campos gerais obrigatórios (05.02):** identificação institucional e do SROD, título, período de referência, setores e projetos abrangidos, data e horário de emissão, responsável pela emissão, filtros aplicáveis e totais de caixas, documentos e imagens/páginas.

**Campos específicos:** consolidado — totais gerais; setor/projeto — identificação e subtotais dos agrupamentos; diário — data de referência e quantitativos; analítico — referência da produção, data, setor, projeto, identificação da caixa, etiqueta documental, quantitativos contabilizados e identificação das ocorrências excepcionais aplicáveis. Informações adicionais condicionadas à autorização.

**Modelos (05.05):** permitir configuração autorizada de logomarca, cabeçalho, rodapé, título complementar, orientação da página, organização visual, colunas complementares autorizadas, agrupamentos compatíveis e campos de assinatura. Impedir remoção de campos mínimos e alteração de fórmulas, quantitativos, permissões, escopo e elegibilidade por meio do modelo.

PDF, Excel e CSV devem utilizar a mesma base de contabilização, filtros e autorização. Os quatro níveis devem ser conciliáveis. A data de referência da produção prevalece para o recorte oficial. Exemplos visuais e identificador REL-2026-000123 apresentados na revisão são ilustrativos, não formatos definitivos.

Fundamentação: P-RN-126, RN-366–370, PC-05.06, PC-05.08–09, PC-05.12, PC-05.28–29, PC-06.07, decisões 17.23–24, DOC-00 §17.4 e Q-17D; RF-085 e RF-086. Interfaces: DOC-04 (autorizações), DOC-06 (identificação de emissão e dados), DOC-10 (apresentação visual), DOC-13 (testes), DOC-14 (registro das decisões).

### 10.8. Bloco 06 — Validação funcional dos metadados (aprovado)

| Decisão | Alternativa | Definição |
|---|---|---|
| 06.01 | Aprovado | Texto curto, texto longo, inteiro, decimal, data, data e hora, seleção única, seleção múltipla e booleano. Identificadores com zeros à esquerda, letras ou separadores devem utilizar texto. |
| 06.02 | Aprovado | Identificador interno, chave de referência, nome de exibição, descrição, tipo, obrigatoriedade, valor padrão autorizado, orientação, validações, opções, ordem e situação ativa/inativa. |
| 06.03 | B | Campos comuns ao projeto e complementares por composição; impedir sobrescrita silenciosa de campos comuns. |
| 06.04 | Aprovado | Aplicar catálogo de validações abaixo, inclusive no servidor. |
| 06.05 | B | Normalização configurável por campo, preservando conteúdo sem transformação definida; fórmulas derivadas podem transformar valores sem alterar o metadado original. Proteger identificadores. |
| 06.06 | B | Validações condicionais declarativas entre campos do mesmo contexto, com operadores controlados, sem execução arbitrária de código. |
| 06.07 | B | Alterações de tipos e opções aplicam-se à nova versão; preservar valores e interpretação histórica, exigir análise e validação expressa em eventual migração, sem inventar valores ou editar etiquetas. |
| 06.08 | B | Elaborar, validar, pré-visualizar e publicar expressamente nova versão autorizada; manter versão vigente até publicação; bloquear referências inválidas, configurações incompatíveis e dependências indisponíveis das regras de geração. |
| 06.09 | B | Configurar campos disponíveis para pesquisas, filtros, colunas e relatórios; respeitar contexto e permissões, sem conceder acesso automaticamente. |

| Tipo | Validações configuráveis |
|---|---|
| Texto curto/longo | Comprimento mínimo/máximo, formato e padrão de caracteres. |
| Inteiro | Mínimo/máximo, sem casas decimais. |
| Decimal | Mínimo/máximo e quantidade de casas decimais. |
| Data | Validade e limites inicial/final. |
| Data e hora | Validade e limites configuráveis. |
| Seleção única | Pertencimento às opções permitidas. |
| Seleção múltipla | Opções permitidas, mínimo/máximo de seleções, sem duplicidades. |
| Booleano | Verdadeiro ou falso, distinguindo ausência. |

Validações comuns: bloquear confirmação com campo obrigatório ausente ou contendo apenas espaços; admitir campo opcional ausente quando compatível; rejeitar tipo, limite, opção ou contexto incompatíveis e identificar o campo; zero e falso são valores preenchidos, sujeitos às validações aplicáveis. Preservar zeros à esquerda nos identificadores textuais. Falha na geração obrigatória impede confirmação incompleta. Novas obrigatoriedades não invalidam cadastros anteriores; desativação preserva valores históricos; correções de metadados preservam etiqueta quando sua composição não é afetada, e aplicam substituição cadastral quando afetada. Campos gerados não admitem edição direta. Exemplos de campos e limites não são configurações institucionais definitivas.

Fundamentação: P-RN-127, RN-029–033, RN-372–375, PC-01.09–10, PC-01.12–13, DOC-00 §07. Interfaces: DOC-04 (autorizações), DOC-06 (tipos técnicos, chaves, persistência, limites e operadores), DOC-11 (implementação das condições), DOC-13 (testes). RF-008, RF-009, RF-013, RF-087, RF-095, RF-086.

### 12.6. Complementação CF05-01 — 17/12/2026

Preparação autorizada expressamente: complementar RF-033, 036, 041, 063, 075 e 091, preservando 102 identificadores, catálogo de indicadores e decisões anteriores. A emissão permanece condicionada à aprovação documental. Os registros de emissão anteriores são históricos e não autorizam a versão 1.1. O parecer de auditoria foi encerrado para encaminhamento pela AF05-01, com limitações L05-01–06; a emissão foi autorizada expressamente em 18/12/2026.

**Registro histórico de submissão — Etapa 7 (18/12/2026):** aprovação conjunta solicitada para DOC-00 v1.5, DOC-02 v1.1, DOC-04 v1.1, DOC-05 v1.0 e DOC-14 v1.4. Preservar DOC-01 v1.1 e DOC-03 v1.0. Permanecem L05-01 a L05-06 (DOC-05 §14.5 e DOC-14 §12.2), a limitação histórica de releitura integral de 1.484 páginas e as limitações anteriores não superadas, inclusive P-RN-041. Não presumir baixa das LD, homologação ou autorização de implantação. Corrigir incompatibilidades materiais conhecidas. Emissão somente após aprovação expressa conforme EF-07 e EF-08.

---
