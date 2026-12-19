# SROD-DOC-01 — Regras de Negócio

**Versão:** 2.0 | **Data:** 18/12/2026 | **Situação:** reestruturação para aprovação; não substitui a edição oficial até aprovação expressa.

**Fonte:** SROD-DOC-01_v1.1.md. **Destino:** `docs/SROD-DOC-01.md`.

Condições e restrições do negócio. RN-001–400 são estáveis. Enunciados-base abaixo devem ser lidos com as complementações expressas de §07 e decisões posteriores em DOC-14; referências de consulta são editoriais, não aplicação indiscriminada.

Aplicar o conjunto DOC-00 a DOC-05 e DOC-14. IDs preservados; decisões posteriores expressas prevalecem no próprio escopo. Não inferir autorização, regra ou requisito a partir de associação editorial. Conflitos e pendências impeditivas devem ser resolvidos antes de implementar a parte afetada. As limitações anteriores permanecem (DOC-14 §12.2). Menções a emissões, auditorias e versões anteriores são históricas, não certificações desta reestruturação. Referências a seções suprimidas devem ser consultadas na versão-fonte identificada no cabeçalho.

## 06. Catálogo de regras por domínio operacional

Cada entrada conserva o enunciado-base recuperado e as complementações aprovadas vinculadas. Em caso de diferença entre enunciado-base e complementação, a decisão posterior expressa é aplicável ao escopo alterado; referências não alteram outras condições da regra. Os vínculos entre RN e atos complementares são índice editorial para verificação, não nova decisão normativa.

### 06.01. Estrutura institucional e vínculos documentais

#### RN-001 — Pertencimento institucional do documento

Todo documento cadastrado deve estar vinculado a um cliente, um setor e um projeto.

#### RN-002 — Vínculo obrigatório com caixa

Todo documento deve estar vinculado a uma caixa no momento do cadastramento, mesmo quando recebido como material avulso.

#### RN-003 — Contexto institucional da remessa

Cada remessa deve pertencer a um único cliente, projeto e setor.

*Complementações:* PC-04.04, PC-04.11.

#### RN-004 — Independência das remessas

Uma mesma entrega física pode originar múltiplas remessas, respeitando os vínculos institucionais próprios de cada uma.

*Complementações:* PC-04.04.

#### RN-005 — Fluxo operacional por setor

Os projetos pertencentes ao mesmo setor devem seguir o fluxo operacional aplicável ao setor, observadas as versões vigentes para cada caixa.

#### RN-006 — Composição vinculada ao projeto

As composições documentais são definidas no contexto do projeto e identificadas por letras utilizadas na identificação das caixas.

*Complementações:* PC-01.04.

#### RN-007 — Preservação do vínculo histórico

Alterações de condição operacional, urgência, transferência e retirada não devem eliminar os vínculos históricos do documento.

*Complementações:* PC-04.13.

#### RN-008 — Independência de recebimentos entre setores

O mesmo documento físico recebido novamente em outro setor exige novo cadastro e nova etiqueta independentes, sem relacionamento obrigatório com o cadastro anterior.

*Complementações:* PC-04.21.

#### RN-009 — Identidade interna imutável

Cada entidade operacional sujeita a identificação interna deve preservar seu identificador único e imutável, independentemente de alterações permitidas em seus identificadores operacionais.

*Complementações:* PC-01.11.

#### RN-010 — Independência das dimensões documentais

Etapa, status, selo, localização, custódia, presença física, vínculo, atribuição e contabilização em produção são dimensões distintas e não devem ser tratadas como equivalentes.

#### RN-011 — Preservação das relações em transferências

A transferência de documento entre caixas compatíveis não deve eliminar seu pertencimento institucional nem o histórico de sua caixa de origem.

*Complementações:* PC-02.05, PC-04.12, PC-04.13.

#### RN-012 — Distinção entre identificação e pertencimento

O identificador interno de uma entidade não deve ser confundido com sua etiqueta, numeração operacional ou identificador técnico de autenticação.

*Complementações:* PC-01.11.

### 06.02. Identificação, numeração e geração

#### RN-013 — Identificadores internos numéricos e sequenciais

Os identificadores internos das entidades operacionais devem ser numéricos e sequenciais, preservando as condições de unicidade e imutabilidade estabelecidas na RN-009.

*Complementações:* PC-01.11.

#### RN-014 — Admissibilidade de lacunas nos identificadores internos

A sequência dos identificadores internos não precisa ser contígua, sendo admissível a existência de números não utilizados.

#### RN-015 — Composição do identificador da caixa

A identificação operacional de uma caixa deve ser formada pela letra de sua composição seguida de um número inteiro positivo.

#### RN-016 — Formatação da numeração da caixa

A representação do número da caixa deve possuir no mínimo três dígitos, admitindo expansão natural quando o número ultrapassar essa largura.

#### RN-017 — Independência das sequências de caixas

A numeração das caixas deve ser independente para cada combinação de setor, projeto e letra de composição.

*Complementações:* EF-02, PC-01.04.

#### RN-018 — Unicidade da identificação operacional da caixa

Não podem existir caixas com a mesma identificação operacional completa dentro do mesmo setor e projeto.

#### RN-019 — Definição autorizada da numeração da caixa

O cadastrador autorizado pode definir o número operacional da caixa, desde que respeitadas as regras de numeração e unicidade.

#### RN-020 — Alteração da numeração da caixa

O número operacional da caixa pode ser alterado por cadastrador autorizado até sua devolução, preservando o ID interno, as etiquetas dos documentos, a unicidade e o histórico, com correspondente ajuste da identificação física.

*Complementações:* PC-01.15.

#### RN-021 — Restrição de alteração da composição da caixa

A letra da caixa pode ser alterada antes do cadastramento do primeiro documento. Após esse evento, sua alteração fica bloqueada, salvo correção excepcional autorizada e auditada de composição incorreta.

*Complementações:* PC-01.04, PC-01.07, PC-01.08.

#### RN-022 — Reserva da identificação de caixa cancelada

A identificação operacional de uma caixa cancelada deve permanecer reservada, não podendo ser reutilizada para identificar outra caixa no mesmo contexto.

#### RN-023 — Estrutura da etiqueta documental

A etiqueta documental deve ser formada pela letra do setor, identificador do projeto, letra da composição da caixa, sequencial documental de cinco dígitos e ano vigente.

*Complementações:* EF-02, PC-01.01, PC-01.02, PC-01.03, PC-01.04, PC-01.05, PC-06.01.

#### RN-024 — Escopo do sequencial documental

O sequencial utilizado na etiqueta deve ser independente para cada combinação de setor, projeto, letra de composição e ano.

*Complementações:* EF-02, PC-01.03, PC-01.04.

#### RN-025 — Reinício anual do sequencial documental

A sequência documental deve ser reiniciada a cada novo ano, considerando o fuso operacional America/Sao_Paulo e preservando as sequências dos anos anteriores.

*Complementações:* EF-02, PC-01.01.

#### RN-026 — Independência da etiqueta em relação ao número da caixa

O número operacional da caixa não deve integrar a composição da etiqueta documental.

*Complementações:* EF-02.

#### RN-027 — Unicidade e não reutilização de etiquetas

As etiquetas documentais devem ser únicas e não podem ser reutilizadas, inclusive quando o registro correspondente for cancelado. São admissíveis lacunas na sequência.

*Complementações:* EF-02, PC-01.02, PC-01.03, PC-01.07, PC-06.01.

#### RN-028 — Exaustão do sequencial documental

Quando a sequência documental atingir seu limite de 99999, novas emissões naquele escopo devem ser impedidas até a adoção de nova configuração autorizada, sem reinício ou ampliação silenciosa da largura do sequencial.

*Complementações:* AJ-01, PC-01.06.

#### RN-029 — Geração obrigatória dos identificadores documentais

Etiqueta, ID GPE Interno e nomenclatura PDF devem ser gerados conforme as regras aplicáveis, não sendo permitida sua edição direta.

*Complementações:* PC-01.09, PC-01.10.

#### RN-030 — Configuração das regras de geração

As regras de geração devem ser definidas por projeto e tipo de identificador, utilizando variáveis permitidas, versionamento, validação e histórico de alterações.

*Complementações:* AJ-02, PC-01.09.

#### RN-031 — Preservação dos identificadores anteriormente emitidos

Alterações nas configurações das regras de geração não devem provocar a regeneração automática de identificadores anteriormente emitidos.

*Complementações:* PC-01.07, PC-01.10.

#### RN-032 — Correção cadastral que afeta a etiqueta

Quando uma correção cadastral afetar a composição da etiqueta, o registro incorreto deve ser cancelado e substituído por novo registro com nova etiqueta, preservando o vínculo histórico da correção.

*Complementações:* PC-01.07, PC-01.08, PC-03.14, PC-03.22, PC-04.11, PC-04.16, PC-05.13.

#### RN-033 — Correção cadastral que não afeta a etiqueta

Alterações autorizadas de metadados que não afetem a composição da etiqueta devem preservar a etiqueta originalmente emitida.

*Complementações:* PC-01.10.

#### RN-034 — Preservação da etiqueta em transferências compatíveis

A transferência definitiva de um documento entre caixas compatíveis deve preservar a etiqueta originalmente emitida.

### 06.03. Fluxos, etapas e versionamento

#### RN-035 — Natureza logística do recebimento e da devolução

O recebimento e a devolução constituem eventos logísticos de entrada e saída de materiais, não integrando o conjunto de etapas de execução documental.

#### RN-036 — Etapa inicial obrigatória

O fluxo regular de execução documental deve iniciar obrigatoriamente pela etapa de Cadastramento.

#### RN-037 — Etapas operacionais obrigatórias

Todo fluxo operacional regular deve contemplar as seis etapas obrigatórias: Cadastramento, Higienização, Digitalização, Validação, Remontagem e Controle de qualidade, respeitando a ordem de referência e as dependências aplicáveis.

*Complementações:* PC-02.01, PC-02.02.

#### RN-038 — Aplicabilidade do arquivamento

A etapa de Arquivamento é opcional, sendo sua aplicabilidade determinada pelo fluxo configurado para o setor.

*Complementações:* PC-02.02.

#### RN-039 — Independência da produção oficial em relação ao fluxo

A produção oficial constitui uma contabilização independente das atividades documentais e não deve ser configurada como etapa de execução do fluxo operacional.

#### RN-040 — Respeito às dependências entre etapas

A configuração do fluxo operacional deve respeitar as dependências existentes entre suas etapas, preservando o Cadastramento como etapa inicial.

*Complementações:* PC-02.01, PC-02.02.

#### RN-041 — Dependência da validação em relação à digitalização

A etapa de Validação deve ocorrer após a etapa de Digitalização no fluxo operacional aplicável.

*Complementações:* PC-02.02.

#### RN-042 — Dependência do controle de qualidade em relação à digitalização

A etapa de Controle de qualidade deve ocorrer após a etapa de Digitalização no fluxo operacional aplicável.

*Complementações:* PC-02.02.

#### RN-043 — Determinação das etapas adjacentes

A etapa imediatamente anterior e a etapa imediatamente seguinte devem ser determinadas conforme a sequência estabelecida na versão do fluxo aplicável ao material, não pela configuração vigente mais recente quando esta for diferente.

*Complementações:* PC-02.01.

#### RN-044 — Controle de qualidade obrigatório para conclusão regular

Nenhum documento pode ser considerado integralmente concluído pelo fluxo regular sem a conclusão do Controle de qualidade e das demais etapas aplicáveis à sua versão de fluxo.

#### RN-045 — Catálogo central de etapas

As etapas utilizadas nos fluxos operacionais devem pertencer ao catálogo centralizado de etapas do SROD, cuja administração depende de autorização específica.

*Complementações:* PC-02.03, PC-02.08.

#### RN-046 — Exclusão condicionada de etapas

A exclusão de uma etapa somente é permitida quando ela não possuir histórico registrado nem dependências que impeçam sua exclusão.

*Complementações:* PC-01.14.

#### RN-047 — Preservação das etapas com histórico

Etapas que possuam histórico operacional não podem ser excluídas, sendo admitida apenas sua desativação autorizada, preservando os registros históricos correspondentes.

*Complementações:* PC-01.14, PC-02.08.

#### RN-048 — Versionamento das alterações estruturais

Toda alteração estrutural na configuração de um fluxo operacional deve originar uma nova versão desse fluxo.

*Complementações:* PC-02.03, PC-02.07.

#### RN-049 — Preservação da versão do fluxo em andamento

Caixas e documentos em processamento devem permanecer vinculados à versão original do fluxo aplicável, mesmo após a publicação de uma nova versão, salvo migração autorizada.

*Complementações:* PC-02.04, PC-02.08, PC-02.10.

#### RN-050 — Aplicação da versão vigente às novas caixas

Novas caixas devem adotar a versão vigente do fluxo operacional correspondente ao seu setor.

*Complementações:* PC-02.04.

#### RN-051 — Migração autorizada entre versões de fluxo

A migração de caixas e documentos entre versões de fluxo exige autorização, análise de compatibilidade, preservação do agrupamento e registro histórico da operação.

*Complementações:* PC-02.05, PC-02.06.

#### RN-052 — Preservação da conclusão documental após alterações de fluxo

Alterações estruturais ou publicação de novas versões de fluxo não devem provocar a reabertura automática de documentos anteriormente concluídos.

*Complementações:* PC-02.06.

### 06.04. Execução, atribuição e encaminhamento

#### RN-053 — Autorização para cadastramento documental

O cadastramento de documentos pode ser realizado por qualquer colaborador autorizado para essa atividade, respeitando o contexto operacional aplicável.

*Complementações:* PC-02.09, PC-02.10.

#### RN-054 — Disponibilização após cadastramento

Após o cadastramento, a caixa deve ficar disponível para execução na etapa seguinte prevista em sua versão de fluxo, observadas as condições aplicáveis de encaminhamento e elegibilidade.

*Complementações:* PC-02.04, PC-02.09, PC-02.10.

#### RN-055 — Elegibilidade para atribuição

Uma caixa regular somente pode ser assumida quando estiver disponível e elegível para a atribuição, respeitando as autorizações, o contexto e as condições operacionais aplicáveis.

*Complementações:* PC-02.11, PC-03.26.

#### RN-056 — Liberdade de escolha de caixas elegíveis

O colaborador autorizado pode escolher livremente entre as caixas elegíveis para sua execução, não sendo obrigatória a adoção da ordem FIFO — primeira a entrar, primeira a sair.

#### RN-057 — Limite de uma caixa regular ativa por colaborador

Cada colaborador pode possuir somente uma caixa regular simultaneamente vinculada à sua estação por atribuição ativa.

*Complementações:* PC-02.11.

#### RN-058 — Exclusividade da atribuição de caixa

Uma mesma caixa não pode possuir simultaneamente atribuições operacionais ativas para mais de um colaborador.

*Complementações:* PC-02.11.

#### RN-059 — Independência da atribuição de documentos urgentes

Documentos urgentes individuais podem ser atribuídos ao colaborador independentemente da existência de uma caixa regular ativa, sem imposição de limite quantitativo artificial.

*Complementações:* PC-03.16.

#### RN-060 — Distinção entre consulta e atribuição

A consulta às informações ou ao conteúdo cadastral de uma caixa não constitui atribuição operacional nem altera sua responsabilidade ou localização registrada.

#### RN-061 — Atribuição e redistribuição autorizadas

A atribuição e a redistribuição de caixas por supervisor autorizado devem respeitar as condições de elegibilidade, exclusividade, contexto e autorização aplicáveis, preservando o progresso e o histórico operacional.

*Complementações:* PC-02.12, PC-02.15, PC-03.16.

#### RN-062 — Autorização para execução de atividades

A execução de atividades documentais depende de autorização para a ação, o setor e a etapa aplicáveis ao executor, conforme as regras vigentes de permissões.

*Complementações:* PC-02.11.

#### RN-063 — Individualização das atividades documentais

Cada atividade operacional deve estar associada ao documento, à etapa e à tentativa de execução correspondente, preservando seu progresso individual.

*Complementações:* PC-03.25.

#### RN-064 — Operações autorizadas sobre atividades

As atividades documentais podem ser iniciadas, concluídas, interrompidas e retomadas por meio de operações autorizadas, observadas as condições e transições aplicáveis.

#### RN-065 — Conclusão direta de atividade aguardando

É permitida a conclusão direta de uma atividade em status AGUARDANDO, sem obrigatoriedade de registro prévio de início, desde que respeitadas as demais condições operacionais.

*Complementações:* PC-02.13.

#### RN-066 — Conclusão individual ou em lote

Atividades documentais podem ser concluídas individualmente ou em lote, desde que cada documento satisfaça as condições aplicáveis e mantenha seu registro individual de execução.

*Complementações:* PC-02.14.

#### RN-067 — Preservação do progresso operacional

O progresso válido das atividades já executadas deve ser preservado nas interrupções, retomadas e redistribuições, sem reinicialização indevida das atividades concluídas.

*Complementações:* PC-02.06, PC-02.12, PC-02.14.

#### RN-068 — Identificação do executor efetivo

A autoria de cada atividade deve ser atribuída à pessoa que efetivamente realizou a execução física, independentemente de quem efetuou o registro no SROD.

#### RN-069 — Registro assistido de atividades

O supervisor autorizado pode registrar atividades em nome do executor efetivo, inclusive quando este não possuir acesso direto ao sistema, sem assumir sua identidade.

#### RN-070 — Distinção entre executor e registrador

Quando uma atividade for registrada por pessoa diferente de seu executor, ambas as identidades devem permanecer distinguíveis no registro histórico da operação.

*Complementações:* PC-02.12.

#### RN-071 — Encaminhamento mediante ação expressa

O encaminhamento de uma caixa deve ocorrer por ação manual autorizada que represente a confirmação da movimentação física do material.

*Complementações:* PC-02.09, PC-02.15, PC-02.17.

#### RN-072 — Independência entre conclusão e movimentação

A conclusão do último documento aplicável a uma etapa não deve, por si só, provocar a movimentação automática da caixa para outra etapa, estante ou localização operacional.

*Complementações:* PC-02.15, PC-02.17.

#### RN-073 — Condição de conclusão para encaminhamento regular

O encaminhamento regular de uma caixa exige a conclusão das atividades aplicáveis à etapa em execução, considerando os documentos sujeitos ao processamento e as exceções formalizadas.

#### RN-074 — Resolução da ausência física de documentos urgentes

Uma caixa não pode avançar regularmente enquanto possuir documentos urgentes fisicamente ausentes cuja obrigação de retorno permaneça aberta. O retorno ou a retirada definitiva formalizada deve resolver essa condição.

#### RN-075 — Resolução dos impedimentos para avanço

O encaminhamento regular de uma caixa exige a resolução de todos os impedimentos aplicáveis que sejam incompatíveis com seu avanço operacional.

*Complementações:* PC-03.26.

#### RN-076 — Compatibilidade do destino de encaminhamento

A movimentação operacional deve possuir destino compatível com o contexto, a versão do fluxo e a natureza da operação realizada, respeitando as autorizações aplicáveis.

*Complementações:* PC-04.15.

#### RN-077 — Preservação das etapas documentais na movimentação da caixa

A alteração da localização registrada de uma caixa não deve modificar automaticamente as etapas ou conclusões de seus documentos. Documentos individualmente avançados não devem regredir apenas por retornarem à caixa.

*Complementações:* PC-02.10, PC-03.17, PC-06.03.

#### RN-078 — Exclusão de documentos definitivamente retirados das tarefas restantes

Documentos cuja retirada definitiva tenha sido formalizada não devem integrar as atividades operacionais restantes da caixa, nem ser considerados concluídos regularmente apenas em razão de sua retirada.

#### RN-079 — Condição de conclusão operacional da caixa

Uma caixa somente pode ser considerada regularmente concluída quando seus documentos regulares tiverem finalizado todas as etapas aplicáveis e os impedimentos incompatíveis com a conclusão estiverem resolvidos.

*Complementações:* PC-02.16.

#### RN-080 — Independência entre conclusão operacional e contabilização

A conclusão integral do processamento documental não implica contabilização automática na produção oficial. A conclusão operacional e a contabilização em produção devem permanecer independentes.

### 06.05. Status, selos e condições especiais

#### RN-081 — Conjunto oficial de status das atividades

As atividades documentais devem utilizar os cinco status oficiais: AGUARDANDO, EM EXECUÇÃO, INTERROMPIDO, CONCLUÍDO e REPROVADO. Cancelamento, retirada e contabilização em produção não constituem status adicionais da atividade.

*Complementações:* PC-03.01.

#### RN-082 — Unicidade do status vigente da atividade

Cada atividade documental deve possuir somente um status vigente, sem prejuízo da preservação de seus status anteriores e das tentativas registradas.

*Complementações:* PC-03.01.

#### RN-083 — Condição de atividade aguardando

O status AGUARDANDO representa uma atividade ainda não iniciada, admitindo sua conclusão direta conforme a RN-065.

*Complementações:* PC-02.13, PC-03.01.

#### RN-084 — Condição de atividade em execução

O status EM EXECUÇÃO representa uma atividade documental cujo início de execução foi registrado.

*Complementações:* PC-03.01.

#### RN-085 — Condição de atividade interrompida

O status INTERROMPIDO representa uma atividade anteriormente iniciada cuja execução foi pausada, preservando o progresso já registrado.

*Complementações:* PC-03.01, PC-03.02.

#### RN-086 — Condição de atividade concluída

O status CONCLUÍDO representa a finalização de uma atividade documental específica, não implicando necessariamente a conclusão integral do fluxo do documento.

*Complementações:* PC-03.01.

#### RN-087 — Condição de atividade reprovada

O status REPROVADO representa uma atividade não aceita, cuja não conformidade exige correção na etapa imediatamente anterior da versão do fluxo aplicável.

*Complementações:* PC-03.01, PC-03.21.

#### RN-088 — Alteração controlada dos status das atividades

As alterações de status somente podem resultar de operações autorizadas e transições operacionalmente válidas, não sendo permitida sua edição livre. Reprovação, retorno, correção e nova avaliação devem preservar as tentativas anteriores.

*Complementações:* PC-03.01, PC-03.02, PC-03.25.

#### RN-089 — Natureza derivada das situações das caixas

As situações operacionais das caixas devem ser derivadas das condições de localização, atribuição, progresso e custódia, não constituindo campos de situação livremente editáveis.

*Complementações:* PC-03.03, PC-03.04.

#### RN-090 — Condição de caixa disponível

A situação DISPONÍVEL representa uma caixa localizada em estante e elegível para atribuição, conforme as regras operacionais aplicáveis.

*Complementações:* PC-03.03.

#### RN-091 — Condição de caixa em execução

A situação EM EXECUÇÃO representa uma caixa vinculada a uma estação ou atribuição operacional ativa.

*Complementações:* PC-03.03.

#### RN-092 — Condição de caixa em pendências

A situação EM PENDÊNCIAS representa uma caixa aguardando resolução de impedimento, correção ou retomada, conforme as condições operacionais aplicáveis.

*Complementações:* PC-03.03.

#### RN-093 — Condição de caixa apta para encaminhamento

A situação APTA PARA ENCAMINHAMENTO representa uma caixa que satisfaz todas as condições aplicáveis de avanço, sem que isso implique sua movimentação automática.

*Complementações:* PC-03.03.

#### RN-094 — Condição de caixa concluída

A situação CONCLUÍDA representa uma caixa cujo fluxo operacional aplicável foi finalizado, observadas as condições estabelecidas na RN-079.

*Complementações:* PC-03.03.

#### RN-095 — Condição de caixa devolvida

A situação DEVOLVIDA representa uma caixa cuja saída física foi registrada mediante evento de devolução, regular ou excepcional, conforme as regras aplicáveis.

*Complementações:* PC-03.03.

#### RN-096 — Inaplicabilidade da reprovação às caixas

A reprovação é uma condição aplicável aos documentos e às suas atividades, não sendo permitido atribuir à caixa uma situação própria de REPROVADA. A caixa pode apresentar indicadores de documentos reprovados e impedimentos associados.

*Complementações:* PC-03.03.

#### RN-097 — Conjunto oficial de selos

Os selos oficiais do SROD são URGENTE, PENDENTE, REPROVADO, CANCELADO e RETIRADA. A introdução de novos selos depende da definição e aprovação de regras de negócio específicas.

#### RN-098 — Independência dos selos em relação aos status

Os selos representam condições especiais independentes dos status das atividades, não podendo substituir as informações de etapa, progresso, localização ou custódia.

#### RN-099 — Atribuição e remoção autorizadas da urgência

A atribuição e a remoção do selo URGENTE de um documento devem resultar de ações manuais autorizadas, com preservação do histórico correspondente.

#### RN-100 — Persistência da urgência após execução

O selo URGENTE pode permanecer associado ao documento após a conclusão de suas atividades, quando necessário ao tratamento ou à retirada prioritária.

#### RN-101 — Condição de pendência documental

O selo PENDENTE pode resultar de ação manual autorizada ou de condição operacional derivada, devendo sua resolução corresponder ao saneamento da causa que originou a pendência.

*Complementações:* PC-03.05, PC-03.06.

#### RN-102 — Origem do selo de reprovação

O selo REPROVADO deve resultar de uma reprovação documental registrada, não constituindo uma marcação manual independente do acontecimento operacional que o originou.

#### RN-103 — Persistência do selo durante a correção

O selo REPROVADO deve permanecer associado ao documento durante o retrabalho e somente ser resolvido quando a correção for aceita na retomada da avaliação.

*Complementações:* PC-03.28.

#### RN-104 — Coexistência de condições especiais não terminais

Os selos URGENTE, PENDENTE e REPROVADO podem coexistir em um mesmo documento, preservando individualmente suas causas, condições e critérios de resolução.

*Complementações:* PC-03.06.

#### RN-105 — Indicadores de condições documentais nas caixas

As caixas devem representar urgências associadas, impedimentos e reprovações de seus documentos por meio de condições ou indicadores derivados, sem assumir diretamente os selos documentais correspondentes. Podem também indicar documentos individualmente retirados.

#### RN-106 — Não propagação automática da prioridade documental

A atribuição do selo URGENTE a um documento não deve, por si só, transformar toda a sua caixa em material prioritário.

#### RN-107 — Independência entre remoção da urgência e presença física

A remoção do selo URGENTE não deve resolver automaticamente o impedimento associado à ausência física do documento de sua caixa original, permanecendo aplicável a RN-074.

*Complementações:* PC-03.18.

#### RN-108 — Rastreabilidade do ciclo de vida das condições especiais

A atribuição, alteração, resolução e reativação de condições especiais devem possuir histórico individual. Ações manuais exigem registro de motivo, ator responsável e data.

#### RN-109 — Natureza independente do cancelamento e da retirada

Cancelamento e retirada constituem condições cadastrais ou de custódia separadas dos status das atividades e das situações operacionais derivadas das caixas, não representando automaticamente conclusão regular.

*Complementações:* PC-03.04, PC-03.07, PC-03.08.

#### RN-110 — Origem e reversão do selo de cancelamento

O selo CANCELADO deve resultar de evento autorizado de cancelamento da entidade correspondente, sendo sua remoção permitida somente mediante reversão válida e autorizada.

*Complementações:* PC-03.08.

#### RN-111 — Origem e permanência do selo de retirada

O selo RETIRADA deve resultar do registro da saída individual de um documento retirado pelo cliente, não sendo permitida sua remoção por operação ordinária de edição de selos.

*Complementações:* PC-03.08, PC-03.12.

#### RN-112 — Encerramento das demandas operacionais em condições terminais

As condições terminais de cancelamento ou retirada devem encerrar as demandas operacionais ativas da entidade afetada, preservando o histórico e sem converter atividades não executadas em concluídas.

*Complementações:* PC-03.07, PC-03.08.

#### RN-113 — Cancelamento autorizado de documento

O cancelamento de um documento exige autorização e motivo registrado, devendo preservar sua etiqueta, seu histórico e sua condição de custódia até que seja formalizada a destinação correspondente.

*Complementações:* PC-03.09, PC-03.10, PC-03.18, PC-04.19, PC-05.10.

#### RN-114 — Condição para cancelamento de caixa

Uma caixa somente pode ser cancelada quando não possuir documentos ativos, após a realização das transferências ou resoluções individualizadas necessárias, mediante operação autorizada.

*Complementações:* PC-02.16, PC-03.04, PC-03.10, PC-06.05.

#### RN-115 — Proibição do cancelamento em cascata

O cancelamento de uma caixa não deve cancelar automaticamente os documentos a ela vinculados. Cada documento deve receber o tratamento individual aplicável, preservando sua identidade e seu histórico.

#### RN-116 — Condições e rastreabilidade da reversão

A reversão de um cancelamento exige autorização e validação de duplicidade, substituição, disponibilidade física, vínculo e impedimentos aplicáveis. A reversão deve constituir novo evento, sem apagar o cancelamento anteriormente registrado.

*Complementações:* PC-03.10, PC-03.11, PC-03.13, PC-03.14.

### 06.06. Urgências e ausência física

#### RN-117 — Independência entre atribuição da urgência e saída física

A atribuição do selo URGENTE e a saída física do documento de sua caixa original constituem ações operacionais independentes. A atribuição do selo não deve provocar automaticamente a movimentação física ou a alteração da localização registrada do documento.

*Complementações:* PC-03.15.

#### RN-118 — Processamento individual de documentos urgentes

Documentos urgentes podem ser retirados temporariamente de suas caixas originais para processamento individual, independentemente da execução regular dos demais documentos vinculados à caixa.

*Complementações:* PC-03.15.

#### RN-119 — Preservação do fluxo aplicável ao urgente

O processamento individual de um documento urgente deve respeitar as etapas obrigatórias e demais etapas aplicáveis à sua versão de fluxo, inclusive o Controle de qualidade, não sendo a urgência justificativa para eliminar etapas exigidas na conclusão regular.

#### RN-120 — Encaminhamento manual do documento urgente

O encaminhamento individual do documento urgente entre as etapas operacionais deve ocorrer mediante ações manuais autorizadas, preservando a rastreabilidade das movimentações correspondentes.

#### RN-121 — Preservação do vínculo durante a execução individual

A retirada temporária de um documento urgente para execução individual deve preservar seu vínculo com a caixa original, sua etiqueta documental e seu histórico, não constituindo transferência definitiva nem retirada pelo cliente.

*Complementações:* PC-03.15.

#### RN-122 — Independência do acompanhamento operacional dos urgentes

Documentos urgentes devem permanecer individualmente identificáveis e acompanháveis em seu contexto operacional, inclusive quando estiverem fora da caixa original, preservando suas informações de etapa, situação, atribuição e vínculo.

*Complementações:* PC-03.15.

#### RN-123 — Não obrigatoriedade de estante física exclusiva para urgentes

O processamento e o acompanhamento individual de documentos urgentes não exigem uma estante física exclusiva para urgências, podendo ocorrer nas localizações operacionais aplicáveis.

*Complementações:* PC-03.16.

#### RN-124 — Encaminhamento da caixa às pendências por ausência de urgente

Quando todos os documentos fisicamente presentes na caixa tiverem concluído as atividades aplicáveis à etapa e permanecer urgente ausente com obrigação de retorno aberta, a caixa deve ser encaminhada à estante de pendências, com registro do motivo de aguardo.

*Complementações:* PC-03.15, PC-03.18, PC-03.20.

#### RN-125 — Liberação da estação durante o aguardo de urgente

A movimentação da caixa para a estante de pendências em razão da ausência de urgente deve liberar a estação anteriormente vinculada após a confirmação da operação, preservando o progresso e o histórico da caixa.

*Complementações:* PC-02.15.

#### RN-126 — Retorno explícito do urgente à caixa original

O retorno físico do documento urgente à sua caixa original deve ser registrado mediante operação expressa, preservando as etapas já executadas e as condições documentais aplicáveis, conforme a RN- 077.

*Complementações:* PC-03.17, PC-06.03.

#### RN-127 — Resolução individualizada do impedimento por retorno

O retorno confirmado de um documento urgente à sua caixa original deve resolver somente o impedimento correspondente à ausência daquele documento, sem eliminar outros impedimentos existentes.

*Complementações:* PC-03.17, PC-03.20, PC-06.03.

#### RN-128 — Preferência pelo operador original na retomada

Após a resolução das condições de ausência física que motivaram o encaminhamento da caixa às pendências, sua retomada deve ocorrer preferencialmente pelo operador original, admitindo redistribuição autorizada quando necessária.

*Complementações:* PC-03.16.

#### RN-129 — Resolução da obrigação de retorno por retirada definitiva

A retirada definitiva de um documento urgente pelo cliente, devidamente formalizada, deve resolver a obrigação de retorno físico à caixa original, preservando o vínculo histórico, a custódia e as contagens correspondentes.

*Complementações:* PC-03.18.

#### RN-130 — Preservação da condição de processamento na retirada antecipada

A retirada definitiva de um documento urgente antes da conclusão de suas etapas aplicáveis não deve converter as atividades não executadas em concluídas nem representar conclusão regular fictícia, observadas as RN-078 e RN-112.

#### RN-131 — Correção individual de urgente fisicamente ausente

Quando um documento urgente já estiver fisicamente fora de sua caixa original e for reprovado, sua correção deve ocorrer individualmente, conforme as regras de retrabalho aplicáveis, sem exigir a movimentação de toda a caixa em razão dessa reprovação.

#### RN-132 — Preservação do impedimento durante o retrabalho do urgente

A reprovação, correção e nova avaliação de um documento urgente fisicamente ausente devem preservar o impedimento da caixa associado à ausência, enquanto a obrigação de retorno estiver aberta, bem como o histórico individual das reprovações.

#### RN-133 — Destinação individual de urgentes no encerramento do turno

No encerramento do turno, os documentos urgentes devem receber tratamento de destinação individual, sem que o término do horário previsto determine automaticamente sua movimentação, retorno ou conclusão.

*Complementações:* PC-03.19.

#### RN-134 — Contabilização de urgente retirado após o controle de qualidade

O documento urgente retirado definitivamente após concluir o Controle de qualidade deve ser contabilizado na produção oficial junto à sua caixa original quando esta integrar a produção confirmada, observadas as condições de elegibilidade e não duplicidade. Documentos retirados antes da conclusão do Controle de qualidade não devem integrar a produção regular.

*Complementações:* PC-05.05, PC-05.06.

### 06.07. Reprovação, retrabalho e pendências

#### RN-135 — Reprovação individualizada de documentos

A reprovação deve ser aplicada exclusivamente a documentos e suas atividades, podendo ocorrer individualmente ou em lote, com preservação do resultado individual de cada documento. Não deve ser atribuída reprovação própria à caixa, conforme a RN-096.

*Complementações:* PC-03.22.

#### RN-136 — Condição de atividade para reprovação

A reprovação de uma atividade documental deve incidir sobre atividade concluída, mediante operação autorizada, preservando a execução anteriormente registrada e o histórico da avaliação.

#### RN-137 — Catálogo de motivos de reprovação

Toda reprovação documental deve possuir motivo registrado conforme catálogo configurável de motivos de reprovação, administrado mediante autorização aplicável.

*Complementações:* PC-03.23, PC-03.29.

#### RN-138 — Obrigatoriedade de observação na reprovação

Toda reprovação documental deve possuir observação obrigatória que complemente o motivo selecionado, inclusive quando realizada em lote, preservando sua associação ao documento reprovado.

*Complementações:* PC-03.23, PC-03.29.

#### RN-139 — Correção exclusivamente na etapa imediatamente anterior

A correção decorrente de reprovação deve ocorrer exclusivamente na etapa imediatamente anterior à etapa da reprovação, determinada pela versão de fluxo aplicável ao documento.

*Complementações:* PC-03.01, PC-03.21, PC-03.22, PC-06.11.

#### RN-140 — Proibição de reexecução automática em cadeia

A reprovação de uma atividade não deve provocar retorno direto a etapas distantes nem reexecução automática em cadeia de atividades anteriormente concluídas.

*Complementações:* PC-03.21, PC-06.11.

#### RN-141 — Responsabilidade da etapa seguinte pela identificação de não conformidades

A etapa seguinte deve identificar as não conformidades decorrentes da etapa imediatamente anterior, respeitando a sequência operacional aplicável e as regras de avaliação e reprovação.

*Complementações:* PC-03.21, PC-06.11.

#### RN-142 — Movimentação da caixa regular em razão de reprovação

Quando um documento em processamento regular for reprovado, toda a caixa correspondente deve seguir fisicamente para a estante de pendências, mediante movimentação registrada. A exceção de urgente fisicamente ausente permanece regida pela RN-131.

#### RN-143 — Limitação do retrabalho aos documentos reprovados

O retrabalho decorrente de uma reprovação deve abranger somente os documentos afetados pela não conformidade registrada, preservando as atividades válidas dos demais documentos da caixa.

*Complementações:* PC-03.24.

#### RN-144 — Preferência pelo executor anterior na correção

A execução da correção deve ser atribuída preferencialmente ao executor anterior da etapa em que o retrabalho será realizado, admitindo redistribuição por supervisor autorizado quando esse executor estiver indisponível.

#### RN-145 — Retorno da caixa às pendências após correção

Após a correção dos documentos reprovados em processamento regular, a caixa deve retornar à estante de pendências para aguardar a retomada da avaliação, mediante registro da movimentação correspondente.

#### RN-146 — Preferência pelo operador responsável pela reprovação na nova avaliação

A retomada da avaliação após a correção deve ocorrer preferencialmente pelo operador que realizou a reprovação, admitindo redistribuição por supervisor autorizado.

#### RN-147 — Distinção entre conclusão e aceitação da correção

A conclusão da atividade de correção não representa, isoladamente, a aceitação da correção pela etapa que realizou a reprovação, permanecendo aplicável a RN-103 quanto à resolução do selo REPROVADO.

*Complementações:* PC-03.01, PC-03.28.

#### RN-148 — Admissibilidade de múltiplas reprovações na mesma caixa

Uma caixa pode possuir múltiplos documentos reprovados, devendo cada reprovação permanecer individualmente registrada e rastreável.

*Complementações:* PC-03.24.

#### RN-149 — Preservação da exclusividade durante múltiplas correções

A existência de múltiplas reprovações em uma caixa não deve autorizar sua atribuição simultânea a mais de um colaborador, permanecendo aplicável a RN-058.

*Complementações:* PC-03.24.

#### RN-150 — Não limitação artificial das tentativas de correção

Documentos podem passar por novas tentativas de correção e avaliação sem imposição de limite quantitativo artificial, observadas as regras operacionais e autorizações aplicáveis.

*Complementações:* PC-03.24, PC-03.25.

#### RN-151 — Rastreabilidade das avaliações e tentativas de retrabalho

Cada avaliação e tentativa de retrabalho deve possuir registro histórico próprio, preservando o documento, a etapa aplicável, o responsável, o motivo e o resultado, conforme a natureza do acontecimento.

*Complementações:* PC-03.01, PC-03.25, PC-03.28.

#### RN-152 — Obrigatoriedade de motivo na interrupção

Toda interrupção operacional deve possuir motivo registrado conforme catálogo de motivos aplicável, mediante operação autorizada.

*Complementações:* PC-03.23, PC-03.27.

#### RN-153 — Observação condicionada na interrupção

O registro da interrupção deve exigir observação quando necessária ao motivo selecionado, incluindo obrigatoriamente o motivo Outros.

*Complementações:* PC-03.23.

#### RN-154 — Proteção das justificativas pessoais na interrupção

O registro de uma interrupção operacional não deve exigir a apresentação de justificativas pessoais sensíveis do colaborador.

#### RN-155 — Destinação da caixa interrompida

Uma caixa cuja execução tenha sido interrompida deve seguir fisicamente para a estante de pendências, preservando o progresso e liberando a estação anteriormente vinculada após confirmação da movimentação.

*Complementações:* PC-02.15, PC-03.27.

#### RN-156 — Retomada autorizada de atividade interrompida

A retomada de uma caixa ou atividade interrompida pode ser realizada pelo mesmo executor ou por outro colaborador autorizado, preservando o progresso válido e a identificação individual dos executores envolvidos.

*Complementações:* PC-02.11, PC-03.02, PC-03.26, PC-03.27.

#### RN-157 — Individualização dos impedimentos simultâneos

Impedimentos operacionais simultâneos devem permanecer registrados como condições independentes, com suas próprias causas e resoluções, não devendo um novo impedimento sobrescrever ou eliminar os anteriores.

*Complementações:* PC-03.06, PC-03.20, PC-03.26.

#### RN-158 — Resolução dos impedimentos aplicáveis antes do avanço

Todos os impedimentos incompatíveis com uma operação de avanço devem ser resolvidos antes de sua efetivação. A resolução de uma causa não deve eliminar automaticamente outras causas independentes, conforme as RN-075 e RN-127.

*Complementações:* PC-03.21, PC-03.26, PC-06.03, PC-06.11.

### 06.08. Recebimento, remessas e conferência

#### RN-159 — Identificação da remessa

Cada remessa deve possuir identificador interno único e imutável, independente de seu identificador operacional, observadas as RN-009, RN-012 e RN-013.

*Complementações:* EF-01, PC-04.01, PC-04.02, PC-04.11, PC-06.02.

#### RN-160 — Informações constitutivas da remessa

O registro de uma remessa deve contemplar identificação operacional, referência externa, cliente, projeto, setor, data, responsável, quantitativos e observações, conforme as condições de preenchimento aplicáveis.

*Complementações:* PC-04.03.

#### RN-161 — Responsabilidade autorizada pelo recebimento

O recebimento, a conferência e o tratamento de divergências devem ser realizados por responsáveis autorizados, constituindo responsabilidade operacional do servidor, sem excluir outras concessões expressamente autorizadas.

*Complementações:* PC-04.03.

#### RN-162 — Independência dos acontecimentos de entrada

A chegada física dos materiais, o registro de recebimento, a conferência e a disponibilização para cadastramento devem ser tratados como acontecimentos ou condições distintas, sem que um represente automaticamente a conclusão dos demais.

*Complementações:* PC-04.03, PC-04.04, PC-06.02, PC-06.08.

#### RN-163 — Disponibilização autorizada de materiais para cadastramento

O registro de recebimento deve permitir a disponibilização dos materiais para cadastramento por responsáveis autorizados, respeitando as condições operacionais e as regras independentes de integridade aplicáveis.

*Complementações:* PC-04.06.

#### RN-164 — Comunicação autorizada de nova remessa

O recebimento de uma nova remessa deve ser comunicado aos destinatários autorizados, conforme as responsabilidades e regras de comunicação aplicáveis, sem exposição de informações a usuários não autorizados.

#### RN-165 — Independência das quantidades da remessa

As quantidades informadas, efetivamente recebidas e cadastradas devem ser mantidas separadamente, preservando seus respectivos significados e registros de origem.

*Complementações:* PC-04.04, PC-04.05.

#### RN-166 — Distinção entre caixas recebidas e materiais avulsos

Os materiais recebidos em caixas devem ser distinguíveis dos documentos recebidos avulsos, preservando a forma de recebimento e os respectivos quantitativos.

#### RN-167 — Distinção das caixas constituídas internamente

As caixas constituídas internamente pela operação devem ser distinguidas das caixas efetivamente recebidas do cliente, não devendo sua constituição ser contabilizada como novo recebimento externo de caixa.

#### RN-168 — Acondicionamento cadastral de documentos avulsos

Os documentos recebidos avulsos devem permanecer identificáveis quanto à sua forma de recebimento e ser vinculados a uma caixa no momento do cadastramento, conforme a RN-002.

#### RN-169 — Distinção entre cadastramento em andamento e divergência definitiva

Uma diferença entre as quantidades recebidas e cadastradas durante o cadastramento não deve, isoladamente, ser considerada divergência definitiva, devendo ser observado o progresso e a composição dos materiais.

*Complementações:* PC-04.05.

#### RN-170 — Identificação de divergências de recebimento

Diferenças quantitativas e incompatibilidades entre as informações da remessa e os materiais efetivamente recebidos devem ser identificadas quando detectáveis, preservando os valores e informações de origem.

*Complementações:* PC-04.07.

#### RN-171 — Individualização dos registros de divergência

Cada divergência identificada deve possuir registro próprio associado ao contexto da remessa, preservando sua causa, análise, tratamento, justificativa e resolução, conforme o estágio de tratamento.

*Complementações:* PC-04.07.

#### RN-172 — Situações oficiais das divergências

O acompanhamento das divergências deve distinguir as situações IDENTIFICADA, EM ANÁLISE, AGUARDANDO ESCLARECIMENTO e RESOLVIDA, observadas as condições de transição aplicáveis.

*Complementações:* PC-04.08.

#### RN-173 — Preservação das informações originais da divergência

A análise, o tratamento e a resolução de uma divergência não devem apagar nem sobrescrever indevidamente as informações originalmente registradas que motivaram sua identificação.

*Complementações:* PC-04.02, PC-04.05, PC-04.07.

#### RN-174 — Formalização da resolução da divergência

Uma divergência somente pode ser considerada resolvida quando seu tratamento e sua resolução forem formalmente registrados, com a justificativa correspondente e a responsabilidade aplicável.

*Complementações:* PC-04.08.

#### RN-175 — Continuidade da operação com divergências abertas

A existência de divergências abertas em uma remessa não deve, por si só, impedir o cadastramento ou a continuidade das atividades operacionais de seus materiais, sendo vedados bloqueios gerais ou seletivos fundamentados exclusivamente nessa condição.

*Complementações:* AJ-03, PC-04.06.

#### RN-176 — Preservação das regras independentes de integridade

A continuidade operacional de uma remessa com divergências abertas não dispensa o cumprimento das demais regras de negócio, autorizações e condições de integridade aplicáveis a cada operação.

*Complementações:* PC-04.06.

#### RN-177 — Encerramento manual do cadastramento da remessa

O encerramento do cadastramento de uma remessa deve ocorrer mediante confirmação manual autorizada, não sendo determinado automaticamente apenas pela coincidência ou conclusão dos quantitativos cadastrados.

*Complementações:* PC-04.09.

#### RN-178 — Condições para encerramento do cadastramento

O encerramento do cadastramento deve ser precedido da conferência e do tratamento das divergências conforme o procedimento operacional aplicável, sem presumir condições adicionais ainda não formalizadas.

*Complementações:* PC-04.09.

#### RN-179 — Reabertura autorizada do cadastramento

O cadastramento encerrado de uma remessa pode ser reaberto mediante operação autorizada, com motivo registrado, preservação do histórico e realização de nova conferência conforme as condições aplicáveis.

*Complementações:* PC-04.10.

#### RN-180 — Independência das dimensões de acompanhamento da remessa

Recebimento, cadastramento, processamento, divergências, devolução e saldo de custódia devem ser acompanhados separadamente, não devendo o encerramento de uma dessas dimensões representar automaticamente o encerramento das demais.

#### RN-181 — Não armazenamento de anexos comprobatórios

O SROD não deve armazenar anexos comprobatórios de recebimento ou devolução de remessas, preservando seu escopo de controle por registros operacionais, metadados e identificadores.

#### RN-182 — Manutenção externa dos comprovantes

A comprovação documental de recebimentos e devoluções deve permanecer externamente por e-mail, não devendo o registro operacional no SROD ser confundido com o armazenamento dos comprovantes correspondentes.

### 06.09. Transferências, custódia e devoluções

#### RN-183 — Compatibilidade institucional das transferências

A transferência definitiva de documentos somente é permitida entre caixas pertencentes ao mesmo setor, projeto e letra de composição.

*Complementações:* PC-02.05, PC-04.12, PC-04.16, PC-05.11.

#### RN-184 — Validação das condições de transferência

Toda transferência documental deve ser precedida da validação de disponibilidade, permissões e compatibilidade entre as caixas envolvidas, observadas as demais condições operacionais aplicáveis.

*Complementações:* PC-02.05, PC-04.12, PC-04.15.

#### RN-185 — Formalização da transferência documental

Toda transferência documental deve possuir registro de caixa de origem, caixa de destino, documento transferido, motivo, executor, registrador e data, conforme aplicável.

*Complementações:* PC-04.13, PC-04.14.

#### RN-186 — Atualização do vínculo documental na transferência definitiva

A transferência definitiva deve estabelecer o vínculo atual do documento com a caixa de destino, preservando sua identidade interna, a etiqueta originalmente emitida e o histórico de origem, conforme as RN-011 e RN-034.

*Complementações:* PC-02.05, PC-04.13, PC-04.14, PC-04.16.

#### RN-187 — Individualização dos eventos de devolução

Cada devolução deve constituir evento operacional próprio, independente do recebimento, do cadastramento, da conclusão operacional e das demais devoluções anteriormente registradas.

*Complementações:* PC-04.22.

#### RN-188 — Informações constitutivas da devolução

O evento de devolução deve contemplar identificação, data, responsável, destinatário ou referência de entrega, itens devolvidos e observações, conforme as condições de preenchimento aplicáveis.

#### RN-189 — Admissibilidade de devoluções parciais

Os materiais de uma remessa podem ser devolvidos parcialmente antes de seu encerramento definitivo, observadas as condições de elegibilidade aplicáveis a cada material.

*Complementações:* PC-04.22.

#### RN-190 — Admissibilidade de devoluções em lote

Uma operação de devolução pode abranger múltiplos materiais elegíveis, preservando a identificação e o registro individual dos itens efetivamente devolvidos.

*Complementações:* PC-04.22.

#### RN-191 — Consolidação de devoluções de remessas do mesmo cliente

Uma mesma operação de devolução pode reunir materiais pertencentes a diferentes remessas do mesmo cliente, preservando os respectivos vínculos, registros e permissões independentes.

*Complementações:* PC-04.22.

#### RN-192 — Preservação da individualidade das remessas na devolução consolidada

A realização de uma devolução conjunta não deve fundir as remessas participantes nem transferir automaticamente a autorização de uma remessa para outra, devendo seus registros e saldos permanecer individualizados.

*Complementações:* PC-04.22.

#### RN-193 — Identificação dos materiais efetivamente devolvidos

A devolução de uma caixa deve considerar os materiais efetivamente envolvidos no evento de saída, não presumindo nova saída de documentos anteriormente retirados individualmente.

*Complementações:* PC-04.17.

#### RN-194 — Conclusão operacional obrigatória para devolução regular

A devolução regular de uma caixa exige a conclusão de todas as etapas operacionais aplicáveis à sua versão de fluxo, observadas as regras de conclusão e impedimentos vigentes.

#### RN-195 — Produção confirmada obrigatória para devolução regular

A devolução regular de uma caixa exige sua contabilização em produção oficial confirmada. A conclusão do CQ ou a conclusão integral do processamento não substitui essa condição.

*Complementações:* PC-05.27.

#### RN-196 — Conferência obrigatória para devolução regular

A devolução regular de uma caixa somente pode ser efetivada após a conferência dos materiais envolvidos, conforme o procedimento aplicável.

*Complementações:* PC-04.17.

#### RN-197 — Autorização obrigatória para devolução regular

A devolução regular deve ser realizada mediante operação autorizada, respeitando o contexto institucional e as permissões correspondentes aos materiais e às remessas envolvidos.

*Complementações:* PC-04.17.

#### RN-198 — Admissibilidade de retirada individual de documentos

Documentos podem ser retirados individualmente pelo cliente antes ou depois da conclusão de suas atividades, mediante operação autorizada e formalmente registrada.

*Complementações:* PC-04.19, PC-05.05.

#### RN-199 — Formalização da retirada individual

Toda retirada individual deve possuir razão registrada, atualização da custódia e aplicação da condição RETIRADA, preservando a identificação do documento e seu histórico operacional, conforme a RN-111.

*Complementações:* PC-04.19.

#### RN-200 — Admissibilidade de devolução antecipada de caixa inteira

A devolução antecipada de uma caixa inteira pode ocorrer antes da conclusão integral do processamento, mediante solicitação, autorização e conferência dos materiais envolvidos.

*Complementações:* PC-04.18.

#### RN-201 — Resolução formal de documentos ausentes na devolução antecipada

A devolução antecipada de uma caixa exige a resolução formal das condições dos documentos fisicamente ausentes, não sendo permitido presumir sua presença ou saída juntamente com a caixa.

*Complementações:* PC-04.18.

#### RN-202 — Preservação das atividades não executadas nas saídas excepcionais

A retirada individual antecipada e a devolução antecipada de caixa não devem transformar atividades não executadas em atividades concluídas nem representar conclusão operacional regular fictícia.

#### RN-203 — Independência das saídas excepcionais em relação à produção regular

A ausência de produção oficial confirmada não deve, por si só, impedir a retirada individual de documentos ou a devolução antecipada de caixas, observadas as demais condições específicas dessas operações.

*Complementações:* PC-04.19, PC-05.07, PC-05.08.

#### RN-204 — Determinação dos saldos pela custódia efetiva

Os saldos operacionais dos materiais devem ser determinados pela custódia efetiva, considerando entradas, devoluções, transferências, constituição interna de caixas e demais destinações formalizadas.

*Complementações:* PC-04.14, PC-04.23, PC-04.25.

#### RN-205 — Independência dos saldos de caixas e documentos

Os saldos de caixas e documentos devem ser controlados separadamente, não devendo a movimentação ou destinação de um recipiente determinar, por presunção, a mesma alteração para todos os documentos historicamente vinculados a ele.

*Complementações:* PC-04.14, PC-04.23.

#### RN-206 — Preservação da custódia nas movimentações internas

Movimentações internas e transferências documentais entre caixas não constituem, por si só, novos recebimentos externos ou saídas de custódia para o cliente, devendo ser preservados os registros correspondentes.

*Complementações:* PC-04.23.

#### RN-207 — Proibição de duplicidade de saídas

Um material cuja saída de custódia já tenha sido efetivamente registrada não pode receber nova contabilização da mesma saída, salvo tratamento decorrente de estorno válido ou novo recebimento efetivo.

*Complementações:* PC-04.21, PC-04.23.

#### RN-208 — Preservação histórica dos materiais devolvidos

A devolução ou retirada de um material deve preservar seus identificadores, vínculos históricos, atividades executadas, eventos e contabilizações anteriormente registradas, observados os procedimentos autorizados de correção.

#### RN-209 — Independência do encerramento definitivo da remessa

O encerramento do cadastramento, a conclusão do processamento e as devoluções parciais não devem representar automaticamente o encerramento definitivo da remessa.

*Complementações:* PC-04.24, PC-04.25.

#### RN-210 — Condições para encerramento definitivo da remessa

Uma remessa somente pode ser definitivamente encerrada quando possuir cadastramento encerrado, divergências resolvidas e ausência de obrigações de custódia remanescentes, mediante confirmação autorizada.

*Complementações:* PC-04.09, PC-04.24, PC-04.25.

#### RN-211 — Preservação histórica das correções e estornos

Correções e estornos de recebimentos ou devoluções devem preservar os valores e acontecimentos originalmente registrados, com identificação da autoria e justificativa da operação corretiva.

*Complementações:* PC-03.12, PC-04.10, PC-04.20, PC-04.24, PC-05.27.

#### RN-212 — Validação da reversão de saída incorreta

A reversão de uma saída registrada incorretamente somente pode ocorrer mediante operação autorizada, após validação da custódia efetiva e das dependências operacionais aplicáveis.

*Complementações:* PC-04.20.

#### RN-213 — Registro de novo recebimento após devolução real

A nova entrada física de um material anteriormente devolvido deve constituir novo recebimento, não devendo ser tratada como simples estorno da devolução efetivamente realizada.

*Complementações:* PC-03.12, PC-04.21.

#### RN-214 — Correspondência entre eventos registrados e movimentações de custódia

A alteração da custódia em decorrência de recebimento, retirada ou devolução deve corresponder ao evento efetivamente confirmado, não podendo decorrer exclusivamente de uma ação visual, intenção de movimentação ou representação de transporte.

*Complementações:* PC-02.17, PC-03.09.

### 06.10. Produção oficial diária

#### RN-215 — Independência da contabilização em relação à movimentação física

A seleção e a confirmação de uma caixa para produção oficial não devem modificar automaticamente sua etapa, localização física, atribuição ou custódia. Não é exigida estante física exclusiva de produção.

*Complementações:* PC-05.21.

#### RN-216 — Admissibilidade de estoque elegível não contabilizado

Caixas aprovadas no Controle de qualidade podem permanecer sem contabilização oficial e integrar produções de outras datas, desde que satisfaçam as condições de elegibilidade aplicáveis.

*Complementações:* AJ-05, PC-02.16, PC-05.07, PC-06.06.

#### RN-217 — Conclusão do CQ como condição de elegibilidade

Uma caixa somente pode integrar a produção regular quando o Controle de qualidade estiver concluído para seus documentos aplicáveis, observadas as exclusões e exceções formalmente estabelecidas.

*Complementações:* AJ-04, EF-04, PC-05.02, PC-05.07, PC-05.08.

#### RN-218 — Ausência de impedimentos incompatíveis com a produção

A contabilização oficial exige que não existam impedimentos operacionais incompatíveis com a produção dos materiais selecionados.

*Complementações:* EF-04.

#### RN-219 — Validade obrigatória dos quantitativos de produção

Somente podem integrar a produção oficial caixas e documentos que satisfaçam as condições aplicáveis de validade dos quantitativos documentais e de imagens.

*Complementações:* EF-04, PC-05.09, PC-05.14, PC-05.15, PC-05.16.

#### RN-220 — Ausência de contabilização ativa anterior

A seleção para produção regular deve respeitar a inexistência de contabilização ativa anterior dos materiais a contabilizar, observadas as regras de correção e não duplicidade.

*Complementações:* PC-05.06, PC-05.11, PC-05.12, PC-05.13, PC-05.26, PC-06.06.

#### RN-221 — Unicidade da produção diária por setor

Deve existir uma produção diária por setor e data de referência, observados os registros vinculados de estorno e retificação, sem criação de produções regulares independentes por projeto.

*Complementações:* PC-05.12, PC-05.22.

#### RN-222 — Abrangência de múltiplos projetos na produção setorial

Uma produção diária pode contemplar caixas pertencentes a múltiplos projetos do mesmo setor, preservando a identificação e os quantitativos individuais de cada projeto.

#### RN-223 — Inclusões sucessivas durante a elaboração

Uma produção em elaboração pode receber inclusões sucessivas de caixas elegíveis antes de sua confirmação, preservando a unidade do registro diário setorial.

*Complementações:* PC-05.22.

#### RN-224 — Seleção manual das caixas contabilizáveis

A inclusão de caixas na produção oficial deve resultar de seleção manual autorizada, não devendo a aprovação no CQ ou outro acontecimento operacional provocar inclusão automática.

#### RN-225 — Natureza consultiva das metas coletivas

A seleção das caixas pode ser livre ou orientada por metas coletivas configuráveis por projeto. O atingimento ou a superação de uma meta não constitui condição impeditiva ou obrigatória para selecionar e confirmar materiais elegíveis.

*Complementações:* PC-05.04.

#### RN-226 — Responsabilidade autorizada pela produção oficial

A criação, seleção, confirmação, consulta e correção da produção devem ser realizadas por supervisores, servidores ou integrantes da Coordenação/Gerência autorizados, conforme permissões específicas da ação e do contexto aplicável.

*Complementações:* PC-05.30.

#### RN-227 — Determinação da quantidade oficial de documentos

A quantidade de documentos da produção oficial deve ser calculada a partir dos documentos válidos efetivamente contabilizados, não podendo ser substituída por uma quantidade global arbitrariamente informada.

*Complementações:* EF-04, PC-05.05, PC-05.06, PC-05.08, PC-05.09, PC-06.06.

#### RN-228 — Unidade única de contagem de imagens e páginas

Imagem e página devem representar a mesma unidade de contagem de página digitalizada válida para produção, sendo vedada a soma duplicada dessas duas denominações.

*Complementações:* EF-04.

#### RN-229 — Registro individual dos quantitativos na digitalização

A quantidade de páginas digitalizadas deve ser registrada individualmente por documento durante a etapa de Digitalização.

*Complementações:* EF-04, PC-05.14, PC-05.16.

#### RN-230 — Conferência e correção dos quantitativos na validação e no CQ

Os quantitativos de páginas digitalizadas devem ser conferidos e, quando necessário, corrigidos nas etapas de Validação e Controle de qualidade, preservando a rastreabilidade aplicável.

*Complementações:* EF-04, PC-05.14, PC-05.16, PC-05.17.

#### RN-231 — Determinação do total de imagens por caixa

O quantitativo oficial de imagens de uma caixa deve resultar da soma dos quantitativos válidos dos documentos efetivamente contabilizados nessa caixa.

*Complementações:* EF-04, PC-05.09, PC-05.14.

#### RN-232 — Exclusão de imagens descartadas da produção oficial

Imagens descartadas durante o processamento documental não devem integrar os quantitativos oficiais de produção.

*Complementações:* EF-04.

#### RN-233 — Não acumulação de imagens de tentativas de retrabalho

Imagens adicionais de tentativas de retrabalho não devem ser acumuladas ao quantitativo oficial, devendo ser considerado o resultado documental válido sem duplicação de páginas.

*Complementações:* EF-04.

#### RN-234 — Exclusão de documentos cancelados da produção regular

Documentos cancelados não devem integrar uma nova contabilização de produção regular. Cancelamentos posteriores à confirmação devem respeitar a preservação histórica e os procedimentos de retificação aplicáveis.

*Complementações:* EF-04, PC-05.10.

#### RN-235 — Exclusão de documentos retirados antes do CQ

Documentos definitivamente retirados antes da conclusão do Controle de qualidade não devem integrar a produção regular, sem prejuízo do registro das atividades efetivamente executadas.

*Complementações:* EF-04, PC-05.05, PC-05.08.

#### RN-236 — Independência da data de referência da produção

A data de referência da produção deve permanecer independente das datas de cadastramento, execução, conclusão do CQ, registro e confirmação da contabilização.

*Complementações:* EF-03, PC-05.01, PC-05.02, PC-05.03.

#### RN-237 — Livre escolha da data de referência

A data de referência da produção deve ser livremente escolhida pelo responsável autorizado, sem imposição de restrição exclusivamente retroativa ou justificativa especial apenas em razão da data escolhida, preservando a alternativa C da decisão 17.16.

*Complementações:* EF-03, PC-05.01, PC-05.02.

#### RN-238 — Preservação do instante real e da autoria do registro

A escolha da data de referência da produção deve preservar o instante real de registro, a autoria das operações e as datas efetivas das atividades, sendo vedada a alteração dessas informações para ajustá- las à referência escolhida.

*Complementações:* EF-03, PC-05.01, PC-05.02, PC-05.03.

#### RN-239 — Condição de produção em elaboração

Uma produção deve permanecer em elaboração até sua confirmação manual autorizada. A seleção ou reserva de caixas não constitui contabilização oficial.

*Complementações:* EF-03, EF-05, PC-05.22, PC-05.23.

#### RN-240 — Reserva das caixas selecionadas

Caixas selecionadas para uma produção em elaboração devem permanecer reservadas para impedir seleções concorrentes incompatíveis e eventual duplicidade de contabilização.

*Complementações:* EF-03, PC-05.19, PC-05.21.

#### RN-241 — Revalidação obrigatória na confirmação

Todas as condições de elegibilidade dos materiais selecionados devem ser novamente verificadas no momento da confirmação, independentemente de sua validade no momento da seleção e da data de referência escolhida.

*Complementações:* EF-03, PC-05.15, PC-05.17, PC-05.20, PC-05.21.

#### RN-242 — Confirmação indivisível da produção oficial

A confirmação da produção deve consolidar de forma íntegra e indivisível os registros, materiais e quantitativos correspondentes, não sendo permitida contabilização oficial parcialmente confirmada em decorrência de falha da operação.

*Complementações:* EF-03, PC-05.09, PC-05.20, PC-05.24.

#### RN-243 — Proibição de dupla contabilização de caixas e documentos

Uma mesma caixa ou documento não pode possuir contabilizações oficiais ativas duplicadas, inclusive em decorrência de seleções concorrentes, transferências ou outras alterações de vínculo operacional.

*Complementações:* EF-03, PC-05.06, PC-05.11, PC-05.12, PC-05.13, PC-05.26, PC-06.06.

#### RN-244 — Inclusão exclusiva de produções confirmadas nos resultados oficiais

Somente contabilizações confirmadas e seus ajustes oficialmente efetivados devem integrar os quantitativos e relatórios de produção oficial. Registros em elaboração não devem ser somados a esses resultados.

*Complementações:* EF-03, EF-05, PC-05.03, PC-05.22, PC-05.23.

#### RN-245 — Consolidação histórica dos dados e quantitativos confirmados

A confirmação deve preservar os dados e quantitativos históricos efetivamente contabilizados por caixa e documento, incluindo referências originais, data de produção, instante de registro e autoria aplicável.

*Complementações:* EF-03, EF-05, PC-05.10, PC-05.18, PC-05.25, PC-06.05.

#### RN-246 — Imutabilidade dos resultados históricos confirmados

Alterações posteriores nos cadastros, vínculos ou quantitativos dos materiais não devem modificar silenciosamente os resultados de produção anteriormente confirmados.

*Complementações:* EF-03, EF-05.

#### RN-247 — Correções oficiais por registros vinculados

Estornos e retificações da produção confirmada devem constituir novos registros autorizados vinculados à produção original, preservando o histórico e a rastreabilidade das alterações.

*Complementações:* EF-03, EF-05, PC-03.10, PC-04.16, PC-05.10, PC-05.12, PC-05.13, PC-05.18, PC-05.22, PC-05.25, PC-05.26, PC-05.27, PC-06.05.

#### RN-248 — Justificativa e autoria das correções de produção

Toda retificação ou estorno de produção deve preservar a justificativa, o responsável, os valores correspondentes à correção e a versão original do registro afetado.

*Complementações:* EF-03, EF-05, PC-05.18, PC-05.25.

#### RN-249 — Reconstrução dos resultados históricos da produção

Os resultados oficiais devem ser determinados a partir dos quantitativos históricos confirmados e das retificações aplicáveis, permitindo distinguir o resultado originalmente confirmado do resultado oficial posteriormente ajustado.

*Complementações:* EF-03, EF-05, PC-05.25, PC-05.28, PC-06.07.

#### RN-250 — Independência da situação de contabilização em relação aos status e selos

A situação de contabilização em produção deve permanecer independente dos status das atividades e dos selos documentais, não sendo permitido criar status de atividade ou selo exclusivamente para representar a produção oficial.

*Complementações:* EF-05, PC-05.23.

### 06.11. Organização operacional e estações

#### RN-251 — Segregação contextual das estantes regulares

As estantes regulares devem ser organizadas separadamente por setor, projeto, letra de composição e etapa operacional, preservando os contextos institucionais e operacionais dos materiais.

*Complementações:* PC-01.15.

#### RN-252 — Capacidade padronizada das estantes virtuais

Cada estante virtual regular deve possuir cinco prateleiras de oito posições, totalizando 40 posições organizacionais, independentemente da quantidade de caixas presentes.

#### RN-253 — Determinação fixa da posição pela numeração da caixa

A posição de uma caixa em uma estante regular deve ser determinada pelo seu número operacional positivo n, conforme as fórmulas E = piso((n−1)/40)+1; P = piso(((n−1) mod 40)/8)+1; C = ((n−1) mod 8)+1, em que E representa a estante, P a prateleira e C a coluna.

*Complementações:* PC-01.15.

#### RN-254 — Identificação das estantes por composição e intervalo

As estantes regulares devem possuir identificação sequencial por letra de composição e intervalo de números das caixas, associada ao projeto e à etapa correspondente.

#### RN-255 — Preservação das lacunas nas estantes regulares

Posições desocupadas e lacunas de numeração devem permanecer preservadas nas estantes regulares, sendo vedada a reorganização compactada das caixas entre estantes normais da mesma etapa.

*Complementações:* PC-01.15.

#### RN-256 — Independência da organização virtual em relação à planta física

A organização das estantes virtuais não exige correspondência exata com a planta física da operação, sem prejuízo da preservação da localização operacional efetivamente registrada.

#### RN-257 — Preservação da posição organizacional durante consultas

Filtros, pesquisas, paginações e alterações de contexto de consulta não devem modificar a posição organizacional das caixas regulares nem representar movimentação ou alteração de localização operacional.

#### RN-258 — Compartilhamento das pendências por setor

A área de pendências deve ser compartilhada entre projetos, letras de composição e etapas do mesmo setor, preservando o contexto individual de cada caixa.

#### RN-259 — Expansão virtual das estantes de pendências

A área física compartilhada de pendências deve admitir expansão em estantes virtuais de 40 posições, sem impor limite operacional total de 40 caixas ao setor.

#### RN-260 — Ocupação compactada exclusiva das pendências

A ocupação compactada das posições de estantes deve ser admitida exclusivamente na área de pendências, conforme a ordenação aplicável, sem estender esse comportamento às estantes regulares.

#### RN-261 — Independência entre ordenação e prioridade obrigatória

A ordenação padrão das caixas em pendências deve considerar a entrada mais antiga, admitindo outras ordenações. Essa organização não constitui obrigação de seleção FIFO, permanecendo aplicável a RN- 056.

*Complementações:* PC-03.30, PC-06.04.

#### RN-262 — Vinculação pessoal da estação personalizada

Cada estação personalizada deve estar vinculada ao colaborador, mantendo sua identidade operacional independentemente do dispositivo ou da sessão de autenticação utilizada.

#### RN-263 — Unicidade da estação virtual por colaborador

Cada colaborador deve possuir uma única estação virtual, mesmo quando utilizar múltiplas sessões simultâneas, preservando as restrições de atribuição estabelecidas nas RN-057 e RN-058.

#### RN-264 — Contextos autorizados de consulta e execução

A seleção dos contextos de setor, projeto, composição e etapa na estação personalizada deve respeitar os vínculos hierárquicos e as autorizações aplicáveis ao colaborador.

#### RN-265 — Independência entre contexto de consulta e execução

A alteração do contexto de consulta ou dos filtros da estação personalizada não deve abandonar, interromper, deslocar ou redistribuir automaticamente a caixa atribuída ao colaborador.

#### RN-266 — Correspondência contextual das estantes de origem e destino

As estantes de origem e destino da estação personalizada devem corresponder aos contextos operacionais aplicáveis, preservando a mesma sequência e posição organizacional da caixa regular, conforme sua numeração e versão de fluxo.

#### RN-267 — Atuação assistida sem apropriação da estação do executor

A atuação autorizada do supervisor sobre a estação de um colaborador deve preservar a identidade da estação e do executor efetivo, não constituindo transferência automática da atribuição para o supervisor.

#### RN-268 — Abrangência global dos turnos operacionais

Os turnos operacionais devem ser configuráveis globalmente para aplicação em todos os setores, observadas as flexibilizações individuais e exceções autorizadas.

#### RN-269 — Limites temporais dos intervalos de turno

Os intervalos de turno devem possuir início inclusivo e fim exclusivo, respeitando a configuração aplicável e a continuidade dos intervalos contíguos.

#### RN-270 — Configuração da disponibilidade individual

Cada colaborador deve possuir turno habitual, disponibilidade semanal e possibilidade de exceções por data ou período, conforme as condições operacionais aplicáveis.

#### RN-271 — Autorização para flexibilização de turnos

A flexibilização da disponibilidade e dos turnos individuais deve ser realizada por supervisor autorizado ou administrador com permissão específica, preservando as condições aplicáveis.

#### RN-272 — Determinação da equipe pelo horário operacional

A identificação da equipe programada para o turno vigente deve considerar a configuração temporal aplicável e o fuso operacional America/Sao_Paulo, incluindo as exceções individuais autorizadas.

#### RN-273 — Independência da equipe programada em relação à conexão

A composição da equipe programada para um turno não deve depender da conectividade nem da existência de caixa atribuída, preservando a independência entre disponibilidade planejada, conectividade, ocupação e situação cadastral.

#### RN-274 — Encerramento de turno mediante tratamento expresso

O encerramento do horário de turno com atividade em andamento deve gerar notificação e aguardar ação expressa, não podendo determinar automaticamente interrupção, conclusão, movimentação ou encerramento da atribuição.

*Complementações:* PC-03.19.

#### RN-275 — Preservação das atribuições remanescentes de outros turnos

Atribuições que permaneçam ativas após o encerramento do turno devem continuar válidas e identificáveis em contexto próprio, até que sejam tratadas mediante operação autorizada.

#### RN-276 — Admissibilidade de atribuições fora do horário programado

O horário programado do colaborador não deve, isoladamente, impedir a atribuição autorizada de caixas fora de seu turno habitual, observadas as demais regras operacionais.

#### RN-277 — Passagem de turno pelos procedimentos de interrupção e retomada

A transferência de responsabilidade operacional entre turnos deve utilizar os procedimentos autorizados de interrupção e retomada, preservando o progresso, a autoria e o histórico das atividades.

#### RN-278 — Independência da atribuição em relação à conectividade

A perda ou o restabelecimento da conexão do colaborador não deve modificar automaticamente sua atribuição operacional, devendo a retomada da interação recuperar o estado oficial vigente.

#### RN-279 — Distinção das condições de conectividade

O acompanhamento operacional deve distinguir as condições online, offline, sem acesso direto e reconectando, sem tratá-las como status de atividade documental ou comprovação de presença física.

#### RN-280 — Limites do acompanhamento operacional de colaboradores

O acompanhamento operacional não deve constituir controle de ponto, inferência de presença física, monitoramento de tela ou de atividade pessoal, nem utilizar conectividade ou ausência de caixa como medida de produtividade do colaborador.

### 06.12. Perfis, permissões e responsabilidades

#### RN-281 — Conjunto oficial de perfis do SROD

Os perfis oficiais do SROD são Colaborador, Supervisor, Servidor, Coordenação/Gerência e Administrador, permanecendo Coordenação e Gerência inicialmente unificadas em um único perfil.

#### RN-282 — Coexistência dos perfis operacional e administrativo

Um trabalhador pode possuir um perfil operacional e um perfil administrativo adicional, preservando a independência de suas responsabilidades e autorizações.

#### RN-283 — Responsabilidade operacional do colaborador

O colaborador é responsável pela execução das etapas para as quais esteja autorizado, pelo cadastramento quando permitido e pela assunção de materiais elegíveis, observadas as regras operacionais aplicáveis.

#### RN-284 — Responsabilidade de acompanhamento do supervisor

O supervisor é responsável pelo acompanhamento e auxílio operacional aos colaboradores, podendo atribuir, redistribuir, registrar atividades assistidas e tratar exceções conforme suas autorizações específicas.

#### RN-285 — Responsabilidade do servidor sobre entradas e saídas

O recebimento, a conferência, o tratamento de divergências, a custódia e as devoluções constituem responsabilidades principais do servidor, sem excluir outras concessões expressamente autorizadas.

#### RN-286 — Responsabilidade institucional da Coordenação e Gerência

A Coordenação/Gerência possui responsabilidade de acompanhamento global da operação e alinhamento dos projetos, permanecendo suas ações operacionais sujeitas a autorização específica.

#### RN-287 — Responsabilidade administrativa granular

O administrador deve atuar exclusivamente dentro dos privilégios e escopos administrativos concedidos, não decorrendo de seu perfil autorização operacional automática.

#### RN-288 — Independência do cadastro operacional em relação às credenciais

A existência cadastral de um trabalhador não deve depender da existência de conta de autenticação ou credenciais pessoais, sendo admitida sua atuação operacional sem acesso direto ao SROD.

#### RN-289 — Independência da habilitação de acesso e da situação cadastral

O cadastro operacional, a habilitação do acesso direto e a desativação cadastral devem constituir condições distintas, não devendo uma alteração implicar automaticamente a eliminação dos registros históricos correspondentes.

#### RN-290 — Criação administrativa das contas de acesso

As contas de acesso ao SROD devem ser criadas administrativamente por responsáveis autorizados, não sendo permitido o autocadastro público.

#### RN-291 — Identificação operacional de trabalhadores sem acesso direto

Trabalhadores sem acesso direto devem permanecer identificáveis como executores das atividades efetivamente realizadas, mediante registros assistidos autorizados, preservando as RN-068 a RN-070.

#### RN-292 — Independência das dimensões de autorização

A autorização deve considerar separadamente o perfil operacional, o escopo de setor, a autorização individual por etapa e as permissões por ação, incluindo a administração independente.

#### RN-293 — Definição do escopo operacional por setor

O escopo operacional de acesso e atuação deve ser definido por setor, e não por projeto, permanecendo aplicáveis as condições de contexto das operações autorizadas.

#### RN-294 — Admissibilidade de múltiplos setores autorizados

Colaboradores, supervisores e servidores podem possuir autorização para atuar em múltiplos setores, desde que cada escopo correspondente tenha sido expressamente concedido.

#### RN-295 — Visão global da Coordenação e Gerência

O perfil Coordenação/Gerência deve possuir visão global de todos os setores, sem que essa abrangência conceda automaticamente permissões para realizar todas as ações operacionais ou administrativas.

#### RN-296 — Autorização individual por etapa

A execução de atividades em etapas operacionais deve respeitar as autorizações individuais aplicáveis, não decorrendo exclusivamente do perfil ou da autorização de acesso ao setor.

#### RN-297 — Granularidade das permissões por ação

As operações do SROD devem estar sujeitas a permissões específicas por ação, não sendo suficiente possuir acesso ao módulo, à entidade ou à etapa correspondente.

#### RN-298 — Independência do escopo administrativo

O escopo administrativo deve ser configurável independentemente do escopo operacional, não devendo a concessão de um deles implicar automaticamente a concessão do outro.

#### RN-299 — Permissões padrão por perfil

Cada perfil deve possuir permissões padrão definidas conforme a matriz aprovada na decisão 08.07, sem atribuição implícita de privilégios que não estejam previstos na matriz ou em concessões válidas.

#### RN-300 — Admissibilidade de ajustes individuais de permissão

As permissões padrão podem receber ajustes individuais autorizados mediante as configurações Herdar, Permitir e Negar, observadas as regras de escopo, autoridade de concessão e resolução aplicáveis.

#### RN-301 — Negação de acesso por padrão

A ausência de autorização efetiva para uma ação ou recurso deve resultar em negação de acesso, não sendo a falta de uma proibição expressa suficiente para conceder permissão.

#### RN-302 — Princípio do menor privilégio

As concessões de acesso devem permanecer limitadas às responsabilidades e necessidades autorizadas do trabalhador, evitando privilégios desnecessários ou indevidos.

#### RN-303 — Limitação da autoridade de concessão

Um responsável pela administração de privilégios não pode conceder permissões fora de sua autoridade de concessão nem promover elevação indevida dos próprios privilégios ou dos privilégios de terceiros.

#### RN-304 — Vigência das permissões até alteração ou revogação

As permissões concedidas permanecem vigentes até sua alteração ou revogação autorizada, não sendo previsto inicialmente um modelo de privilégios temporários.

#### RN-305 — Preservação operacional após revogação de privilégios

A alteração ou revogação de privilégios não deve apagar atividades, progresso ou histórico, nem movimentar automaticamente caixas. Atribuições remanescentes devem receber tratamento mediante redistribuição autorizada.

*Complementações:* PC-02.12, PC-03.13.

#### RN-306 — Rastreabilidade das alterações de privilégios

Todas as alterações de privilégios devem ser auditadas, preservando a identificação da operação, os privilégios afetados, a autoria e o histórico correspondente.

#### RN-307 — Cumprimento das regras de negócio independentemente das permissões

A existência de permissão para determinada ação não dispensa o cumprimento das condições de elegibilidade, atribuição, integridade e demais regras de negócio aplicáveis à operação.

#### RN-308 — Proibição de atuação assistida mediante falsa identidade

O registro assistido de atividades deve ocorrer sob a identidade do registrador autorizado, sem que este se passe pelo executor físico, preservando a distinção estabelecida nas RN-068 a RN-070.

#### RN-309 — Preservação das atribuições após encerramento de sessão

A expiração, o encerramento ou a revogação de uma sessão de autenticação não deve, por si só, interromper ou encerrar automaticamente atribuições operacionais, que permanecem sujeitas ao tratamento autorizado correspondente.

#### RN-310 — Restrição de acesso às informações operacionais e individuais

Consultas, pesquisas, contagens, relatórios, exportações, notificações, eventos e acessos diretos devem disponibilizar exclusivamente informações autorizadas. O acesso aos indicadores individuais deve permanecer restrito ao próprio trabalhador e aos responsáveis autorizados, sem exposição competitiva.

*Complementações:* AJ-06.

### 06.13. Eventos, notificações e histórico

#### RN-311 — Independência entre eventos, histórico e notificações

Os acontecimentos operacionais e administrativos, seus registros históricos e as notificações correspondentes devem constituir conceitos independentes, não devendo a alteração de uma comunicação representar automaticamente alteração do acontecimento que a originou.

#### RN-312 — Catálogo central de acontecimentos

Os acontecimentos relevantes do SROD devem ser classificados conforme catálogo central administrado mediante autorização, preservando suas definições e a consistência entre os módulos operacionais.

#### RN-313 — Correspondência entre acontecimentos efetivados e operações confirmadas

A divulgação de acontecimentos como operações efetivamente realizadas deve ocorrer somente após sua confirmação, sem confundir tentativas, falhas ou intenções de operação com alterações efetivadas do estado oficial.

#### RN-314 — Distinção entre acontecimento e necessidade de notificação

A ocorrência de um acontecimento registrado não deve implicar comunicação indiscriminada a todos os usuários, devendo a geração e a distribuição de notificações respeitar o catálogo, as responsabilidades e a matriz de destinatários aplicável.

#### RN-315 — Matriz padrão de destinatários por acontecimento

A distribuição das notificações deve respeitar uma matriz padrão de destinatários definida por acontecimento e responsabilidade, observados os ajustes administrativos autorizados.

#### RN-316 — Autorização para recebimento de notificações

Uma notificação somente deve disponibilizar informações a destinatários cuja autorização, escopo e responsabilidade sejam compatíveis com o acontecimento comunicado, observada a RN-310.

#### RN-317 — Conjunto oficial de prioridades de notificação

As notificações internas devem utilizar as prioridades Informativa, Atenção e Crítica, conforme a classificação aplicável aos acontecimentos do catálogo.

#### RN-318 — Exclusividade dos canais internos de notificação

As notificações operacionais do SROD devem permanecer exclusivamente internas, sem comunicação sonora ou utilização de canais externos de notificação, preservando as restrições de escopo aprovadas.

#### RN-319 — Persistência de notificações para destinatários offline

A ausência de conexão do destinatário elegível não deve impedir a persistência da notificação, que deverá permanecer disponível conforme as condições de autorização e retenção aplicáveis.

#### RN-320 — Natureza não bloqueante das notificações operacionais

A apresentação de notificações durante a execução operacional não deve, por si só, interromper atividades, movimentar materiais ou exigir decisões bloqueantes do usuário.

#### RN-321 — Respeito às preferências individuais de comunicação

As preferências individuais devem ser consideradas na distribuição e apresentação das notificações às quais sejam aplicáveis, sem ampliar permissões nem modificar os acontecimentos operacionais correspondentes.

#### RN-322 — Impossibilidade de supressão de notificações essenciais

As preferências individuais não podem suprimir notificações classificadas como essenciais, permanecendo obrigatórias as validações de autorização e destinatário aplicáveis.

#### RN-323 — Agrupamento de notificações sem perda de rastreabilidade

Notificações relacionadas podem ser agrupadas, desde que o agrupamento preserve a identificação e a rastreabilidade dos acontecimentos operacionais correspondentes.

#### RN-324 — Independência da leitura e do arquivamento em relação aos impedimentos

A leitura ou o arquivamento de uma notificação não deve resolver, remover ou modificar automaticamente impedimentos, reprovações, urgências ou outras condições operacionais associadas.

#### RN-325 — Retenção configurável das notificações

A retenção e o arquivamento das notificações devem obedecer à configuração autorizada, adotando inicialmente o parâmetro de 90 dias para notificações lidas ou arquivadas, sem presumir tratamento equivalente para notificações não lidas.

#### RN-326 — Independência entre retenção de notificações e histórico operacional

As políticas de retenção, arquivamento ou remoção de notificações não devem eliminar os acontecimentos históricos correspondentes, nem aplicar automaticamente seus prazos ao histórico operacional ou à auditoria.

#### RN-327 — Individualização dos acontecimentos realizados em lote

Operações realizadas em lote devem preservar o registro individualizado dos acontecimentos aplicáveis a cada entidade envolvida, independentemente do agrupamento utilizado na execução ou comunicação da operação.

*Complementações:* PC-03.29.

#### RN-328 — Informações constitutivas dos registros históricos

Os registros históricos devem contemplar entidade, acontecimento, etapas anterior e nova, status, origem, destino, causa, responsáveis e informações temporais, conforme a aplicabilidade ao tipo de acontecimento.

#### RN-329 — Distinção temporal entre execução e registro

O histórico deve preservar separadamente a data de execução e a data de registro dos acontecimentos, quando aplicáveis, sem substituir a data da atividade pelo instante em que foi registrada.

#### RN-330 — Identificação dos responsáveis pelos acontecimentos registrados

Os registros históricos devem preservar a identificação do executor físico e do registrador, conforme aplicável, atribuindo as atividades ao executor efetivo e não ao responsável exclusivamente pelo registro, observadas as RN-068 a RN-070.

#### RN-331 — Preservação das tentativas e acontecimentos sucessivos

Novas tentativas de execução, avaliações, correções e alterações operacionais devem preservar os acontecimentos anteriormente registrados, sem sobrescrever seus resultados históricos.

*Complementações:* PC-03.25.

#### RN-332 — Rastreabilidade dos acontecimentos administrativos

Alterações administrativas relevantes, incluindo configurações e privilégios, devem preservar a autoria e os acontecimentos correspondentes, observadas as regras de auditoria e autorização aplicáveis.

#### RN-333 — Preservação histórica dos acontecimentos excepcionais

Cancelamentos, reversões, retiradas, transferências, devoluções, alterações de custódia e acontecimentos de produção devem permanecer rastreáveis no histórico, sem eliminação indevida dos registros anteriores.

#### RN-334 — Correção do histórico mediante novos registros

Erros em acontecimentos anteriormente registrados devem ser tratados por novos registros corretivos autorizados e rastreáveis, preservando os registros originais e suas relações com as correções realizadas.

#### RN-335 — Restrição de acesso ao histórico e à auditoria

A consulta, recuperação e disponibilização de registros históricos e de auditoria devem respeitar as permissões e os escopos aplicáveis, preservando a proteção das informações operacionais e individuais.

#### RN-336 — Retenção institucional do histórico e da auditoria

O histórico operacional e os registros de auditoria devem obedecer à política institucional de retenção, arquivamento e recuperação autorizada, sem adoção unilateral de prazo definitivo ainda não aprovado.

#### RN-337 — Rastreabilidade dos acontecimentos de produção oficial

A produção oficial e suas correções devem possuir acontecimentos históricos próprios, vinculados aos materiais e registros contabilizados, preservando data de referência, instante de registro, autoria e retificações, conforme as RN-238 e RN-245 a RN-249.

*Complementações:* PC-05.30.

#### RN-338 — Não duplicação de acontecimentos e notificações

Reenvios, reconexões ou repetição da distribuição de uma mesma operação confirmada não devem criar acontecimentos de negócio ou notificações duplicados para o mesmo destinatário e contexto aplicável.

#### RN-339 — Preservação das alterações concorrentes

A ocorrência de alterações externas ou concorrentes não deve sobrescrever silenciosamente edições ou informações operacionais, devendo as inconsistências receber tratamento compatível com o estado oficial e com a integridade dos registros.

*Complementações:* PC-06.09.

#### RN-340 — Revalidação da autorização na distribuição e recuperação de informações

A distribuição e a recuperação de notificações e acontecimentos após reconexão devem respeitar a autorização efetiva vigente, não devendo permissões anteriormente concedidas justificar a disponibilização posterior de informações incompatíveis.

*Complementações:* PC-05.30.

### 06.14. Indicadores, metas e relatórios

#### RN-341 — Catálogo central e versionado de indicadores

Os indicadores oficiais do SROD devem possuir definições centralizadas e versionadas, preservando a consistência de suas fórmulas e critérios entre os módulos analíticos e operacionais.

*Complementações:* AJ-05.

#### RN-342 — Informações constitutivas das definições analíticas

Cada indicador oficial deve possuir definição de fórmula, unidade de medida, fonte de informação, filtros, data de referência e critérios de inclusão, exclusão e validade aplicáveis.

#### RN-343 — Data de referência específica por indicador

Cada indicador deve utilizar a dimensão temporal correspondente à sua finalidade, mantendo independentes as datas de recebimento, execução, registro, produção e devolução, conforme aplicável.

*Complementações:* AJ-05.

#### RN-344 — Aplicação dos recortes analíticos autorizados

Os indicadores e relatórios devem respeitar os recortes aplicáveis de período, setor, projeto, composição, etapa, responsável e demais condições, sem disponibilizar informações além do escopo autorizado.

#### RN-345 — Rastreabilidade dos registros constitutivos dos indicadores

Os resultados analíticos devem permitir identificar e consultar, conforme autorização, os registros e acontecimentos que fundamentam os quantitativos apresentados.

#### RN-346 — Independência entre documentos distintos e atividades realizadas

A quantidade de documentos distintos deve ser mensurada separadamente da quantidade de atividades realizadas, não devendo múltiplas atividades sobre o mesmo documento inflar a contagem de documentos únicos no recorte aplicável.

#### RN-347 — Separação entre atividades originais e retrabalho

As atividades correspondentes ao processamento original e as atividades adicionais de retrabalho devem possuir medidas distintas, preservando o esforço total conforme os critérios oficiais de cálculo.

#### RN-348 — Atribuição analítica das atividades ao executor efetivo

Os indicadores de atividades individuais devem atribuir os resultados ao executor efetivo da atividade, e não ao responsável exclusivamente por seu registro, conforme as RN-068 a RN-070.

#### RN-349 — Independência entre progresso das atividades e conclusão integral

O progresso das atividades previstas e a proporção de documentos integralmente concluídos devem ser mensurados separadamente, respeitando as etapas aplicáveis e os critérios específicos de cálculo.

#### RN-350 — Separação analítica das conclusões e condições excepcionais

As conclusões integrais, retiradas antecipadas e cancelamentos devem permanecer distinguíveis nos indicadores, não sendo permitido contabilizar uma saída excepcional ou cancelamento como conclusão operacional fictícia.

#### RN-351 — Complementaridade das medidas documentais e de páginas

Os indicadores gerais podem considerar documentos e páginas como unidades complementares, utilizando quantitativos de páginas quando disponíveis. Na produção oficial, permanecem obrigatórias as condições de validade estabelecidas no Grupo 10.

#### RN-352 — Preservação das dimensões quantitativas de recebimento e custódia

Os indicadores de recebimentos, devoluções e custódia devem preservar a distinção entre quantidades informadas, recebidas, cadastradas e devolvidas, divergências e saldos efetivos, conforme as RN-165 e RN-204 a RN-205.

*Complementações:* PC-04.05, PC-04.23.

#### RN-353 — Individualização das medidas de qualidade

Os indicadores de qualidade devem distinguir documentos avaliados, ocorrências de reprovação, correções e novas tentativas, não devendo acontecimentos sucessivos ser confundidos com documentos distintos.

#### RN-354 — Cálculo da taxa de reprovação na primeira avaliação

A taxa de reprovação deve ser calculada pela razão entre os documentos reprovados na primeira avaliação e os documentos avaliados pela primeira vez no recorte aplicável, multiplicada por cem quando apresentada em percentual.

#### RN-355 — Tratamento da ausência de denominador válido

A taxa de reprovação com denominador igual a zero não deve produzir resultado percentual fictício, devendo a ausência de base de avaliação permanecer distinguível de uma taxa efetiva de zero por cento.

*Complementações:* PC-04.05.

#### RN-356 — Independência analítica das condições dos documentos urgentes

Os indicadores de urgências devem distinguir etapa, situação, presença física, obrigação de retorno e impedimentos associados, não devendo a existência ou remoção do selo URGENTE representar automaticamente resolução da ausência física.

#### RN-357 — Distinção entre permanência e intervalos de execução

Os indicadores temporais devem distinguir a permanência dos materiais em etapas ou pendências dos intervalos de execução efetivamente registrados, conforme os acontecimentos e critérios aplicáveis.

*Complementações:* PC-02.13.

#### RN-358 — Caracterização analítica das pendências

O acompanhamento de pendências deve considerar sua situação, motivo e antiguidade, preservando a individualidade dos impedimentos e dos registros correspondentes.

*Complementações:* PC-03.30, PC-06.04.

#### RN-359 — Proibição de equiparação dos intervalos a monitoramento de trabalho ativo

Os intervalos registrados de execução, permanência ou conexão não devem ser interpretados automaticamente como tempo de trabalho físico ativo, controle de jornada ou medida direta de produtividade individual, conforme a RN-280.

#### RN-360 — Identificação de gargalos por análise conjunta

A identificação de gargalos operacionais deve considerar conjuntamente os indicadores pertinentes, não devendo ser estabelecida exclusivamente por uma medida isolada de volume, tempo, qualidade ou andamento.

#### RN-361 — Natureza exclusivamente coletiva das metas

As metas operacionais do SROD devem ser exclusivamente coletivas, admitindo configuração por setor, projeto ou etapa, sem estabelecimento de metas individuais para trabalhadores.

*Complementações:* PC-05.04.

#### RN-362 — Caráter consultivo dos indicadores e metas

Os indicadores e as metas coletivas devem possuir finalidade consultiva de acompanhamento operacional, não podendo constituir, isoladamente, condição de bloqueio de atividades ou contabilizações elegíveis.

*Complementações:* PC-05.04.

#### RN-363 — Não geração de alertas por desempenho em relação às metas

O atingimento, a superação ou o não atingimento de metas coletivas não deve gerar alertas automáticos fundamentados exclusivamente no desempenho em relação à meta.

#### RN-364 — Não utilização de previsões de conclusão

Os indicadores operacionais do SROD não devem estabelecer previsões automáticas de conclusão dos materiais ou atividades no escopo aprovado.

#### RN-365 — Acompanhamento individual restrito e não competitivo

Os indicadores individuais devem permanecer restritos aos destinatários autorizados e ser apresentados de forma humanizada, sem rankings de trabalhadores ou comparações competitivas, observadas as RN- 280 e RN-310.

#### RN-366 — Composição e referência temporal dos relatórios de produção

Os relatórios oficiais de produção devem apresentar os quantitativos de caixas, documentos e imagens válidas efetivamente contabilizados, considerando a data de referência da produção e os recortes autorizados por setor, projeto e período.

*Complementações:* AJ-05, PC-05.03, PC-05.28, PC-05.29, PC-06.07.

#### RN-367 — Níveis de consolidação dos relatórios oficiais

Os relatórios oficiais de produção devem preservar quatro níveis de detalhamento: total consolidado, agrupamento por setor e projeto, resultados por dia e relação analítica das caixas e documentos contabilizados.

*Complementações:* PC-05.29.

#### RN-368 — Preservação da referência histórica dos relatórios de produção

Os resultados dos relatórios oficiais devem ser determinados pelos quantitativos históricos confirmados e retificações aplicáveis, distinguindo o resultado originalmente confirmado do resultado oficial ajustado e permitindo rastrear suas correções, conforme as RN-245 a RN-249.

*Complementações:* PC-05.28, PC-06.07.

#### RN-369 — Independência da personalização em relação aos resultados oficiais

A seleção e a organização individual dos indicadores do Dashboard, bem como as preferências de apresentação e consulta, não devem modificar os dados, fórmulas, históricos ou permissões oficiais do SROD.

#### RN-370 — Autorização e rastreabilidade das exportações operacionais

A geração e a disponibilização de exportações operacionais devem respeitar as permissões e os escopos aplicáveis, com revalidação da autorização no download e registro de auditoria, preservando a RN-310.

*Complementações:* PC-05.29.

### 06.15. Integridade operacional e regras transversais

#### RN-371 — Integridade referencial das entidades operacionais

Os registros operacionais devem possuir relacionamentos válidos com as entidades das quais dependem, respeitando as condições de obrigatoriedade, pertencimento institucional, compatibilidade e integridade aplicáveis.

*Complementações:* EF-01, PC-04.11, PC-06.01.

#### RN-372 — Validade obrigatória das informações operacionais

A criação ou alteração de registros deve respeitar os tipos, campos obrigatórios, valores permitidos e demais critérios de validade definidos para a entidade e o contexto aplicável.

#### RN-373 — Aplicabilidade das configurações de metadados por projeto

Os metadados documentais devem respeitar as configurações aplicáveis ao projeto, incluindo tipos, obrigatoriedade e critérios de validação, não sendo permitido utilizar indiscriminadamente configurações pertencentes a contextos incompatíveis.

*Complementações:* PC-01.12.

#### RN-374 — Versionamento das configurações de metadados

As configurações de metadados dinâmicos devem ser versionadas, preservando as referências necessárias para interpretar os valores e registros históricos conforme a configuração aplicável.

*Complementações:* PC-01.12, PC-01.13.

#### RN-375 — Preservação histórica nas alterações de configurações

Alterações autorizadas de configurações operacionais não devem eliminar silenciosamente valores históricos, modificar identificadores protegidos ou reinterpretar registros anteriores de maneira incompatível com suas referências originais.

*Complementações:* PC-01.12, PC-01.13.

#### RN-376 — Autoridade do estado operacional confirmado

O estado oficial das entidades deve ser determinado pelas operações efetivamente confirmadas, não podendo estados visuais, informações temporárias, preferências ou cópias locais substituir o registro operacional oficial.

#### RN-377 — Uniformidade das regras entre modalidades de interação

Uma mesma operação de negócio deve respeitar as mesmas condições de autorização, contexto e integridade independentemente da interface, modalidade de interação ou serviço utilizado para solicitá- la.

#### RN-378 — Validação das condições vigentes no momento da operação

A confirmação de operações deve considerar as permissões, os vínculos, a elegibilidade e o estado oficial vigentes, não sendo suficiente a validade dessas condições no momento de uma consulta anterior.

#### RN-379 — Alteração controlada das dimensões operacionais

Alterações de etapa, status, localização e demais dimensões operacionais controladas devem decorrer dos casos de uso e acontecimentos autorizados correspondentes, não sendo permitida sua edição livre em desacordo com as regras aplicáveis.

#### RN-380 — Não efetivação de operações incompatíveis

Uma solicitação que não satisfaça as condições obrigatórias de autorização ou integridade não deve produzir alteração operacional incompatível, preservando o estado oficial válido e os registros de auditoria aplicáveis.

#### RN-381 — Confirmação indivisível das operações críticas

Operações de natureza indivisível devem confirmar conjuntamente todas as alterações necessárias de estado, vínculos, histórico e acontecimentos correspondentes, não sendo permitida efetivação parcial incompatível.

*Complementações:* AJ-07, PC-02.18, PC-04.22, PC-05.24, PC-06.08.

#### RN-382 — Preservação da consistência após falha operacional

A falha de uma operação indivisível deve preservar a consistência do estado oficial anterior, sem manter alterações parciais que representem uma operação incompleta como efetivada.

*Complementações:* PC-02.18, PC-05.24, PC-06.08.

#### RN-383 — Definição da unidade de integridade das operações em lote

Cada modalidade de operação em lote deve possuir comportamento de confirmação definido conforme sua natureza, distinguindo operações independentes de operações indivisíveis.

*Complementações:* AJ-07, PC-02.14, PC-02.18, PC-05.24, PC-06.08.

#### RN-384 — Admissibilidade condicionada de sucesso parcial em lotes

Operações em lote compostas por atividades independentes podem admitir sucesso parcial quando previsto para a modalidade correspondente, preservando a validade e a individualidade dos resultados confirmados.

*Complementações:* AJ-07, PC-02.14, PC-02.18, PC-05.24, PC-06.08.

#### RN-385 — Identificação individual dos resultados de operações em lote

Operações em lote que admitam sucesso parcial devem permitir distinguir os itens confirmados, rejeitados e demais resultados aplicáveis, não devendo a confirmação de parte do lote representar sucesso integral.

*Complementações:* AJ-07, PC-02.14, PC-02.18, PC-05.24, PC-06.08.

#### RN-386 — Preservação das restrições de negócio diante da concorrência

Operações simultâneas de usuários, sessões ou processos distintos devem preservar as restrições de unicidade, exclusividade, disponibilidade, custódia e não duplicidade aplicáveis, sem admitir resultados incompatíveis por concorrência.

*Complementações:* PC-06.09.

#### RN-387 — Prevenção de duplicidade por reenvio da mesma operação

A repetição de uma mesma solicitação não deve produzir novamente seus efeitos de negócio quando estes já tiverem sido efetivados, devendo o resultado anteriormente confirmado ser recuperado quando possível.

*Complementações:* PC-06.10.

#### RN-388 — Distinção entre reenvios e novas operações legítimas

A prevenção de duplicidade deve preservar a possibilidade de registrar novas operações legitimamente distintas, inclusive novas tentativas, correções, avaliações e demais acontecimentos sucessivos autorizados.

#### RN-389 — Tratamento de resultados operacionais desconhecidos

Quando não houver informação suficiente para determinar o resultado de uma solicitação, sua condição deve permanecer não confirmada para o usuário até a verificação do estado oficial, sem presumir sucesso ou falha.

*Complementações:* PC-02.17, PC-06.10.

#### RN-390 — Recuperação do estado oficial após desconexão

O restabelecimento da conexão deve permitir recuperar o estado operacional oficial vigente, preservando operações já confirmadas e evitando duplicidade, perda de progresso ou alterações fictícias de atribuição e localização.

*Complementações:* PC-06.10.

#### RN-391 — Não efetivação de operações em modo offline

O SROD não deve admitir funcionamento operacional offline nem considerar operações locais sem confirmação como alterações efetivadas do estado oficial, preservando a independência entre desconexão e responsabilidade operacional.

#### RN-392 — Distinção entre exclusão técnica, cancelamento e desativação

A exclusão técnica, o cancelamento e a desativação devem constituir tratamentos distintos, não sendo permitido utilizar a exclusão para contornar as regras de preservação de identidade, vínculos e histórico.

*Complementações:* PC-01.13, PC-01.14.

#### RN-393 — Exclusão condicionada à integridade e às dependências

A exclusão técnica somente deve ser admitida nos casos autorizados pelas regras aplicáveis, sem produzir relacionamentos inválidos, eliminar indevidamente registros históricos ou permitir reutilização de identificadores protegidos.

*Complementações:* PC-01.14.

#### RN-394 — Preservação da identidade e do histórico em correções

Correções cadastrais ou operacionais devem preservar as identidades protegidas e os acontecimentos anteriores conforme as regras específicas de cada entidade, utilizando registros corretivos quando exigido.

*Complementações:* PC-01.08, PC-01.10, PC-03.11, PC-03.14, PC-04.02, PC-05.13, PC-05.17.

#### RN-395 — Preservação dos registros institucionais na transição de sistemas

A reconstrução do SROD não constitui autorização para excluir informações institucionais anteriores. Eventual migração deve preservar etiquetas, identificadores operacionais válidos e histórico aplicável, conforme inventário, validação e autorização correspondentes.

#### RN-396 — Restrição do armazenamento ao escopo de controle documental

O SROD deve limitar o armazenamento documental aos registros operacionais, metadados e identificadores previstos, não constituindo repositório dos PDFs digitalizados nem dos comprovantes de remessas e devoluções, conforme as RN-181 e RN-182.

#### RN-397 — Independência dos registros em relação ao rastreamento físico automático

O controle da localização e da movimentação dos materiais deve decorrer dos acontecimentos operacionais confirmados, não sendo previsto rastreamento automático de materiais por sensores, de veículos por GPS ou de localização pessoal.

*Complementações:* AJ-08, PC-01.15, PC-02.17.

#### RN-398 — Preservação dos limites humanizados do acompanhamento

O SROD não deve introduzir gamificação, mecanismos competitivos ou alertas automáticos fundamentados em indicadores operacionais, preservando a finalidade consultiva e humanizada do acompanhamento estabelecida nas RN-280 e RN-361 a RN-365.

#### RN-399 — Independência das regras oficiais em relação às preferências

Preferências individuais, configurações de apresentação e modalidades de navegação não devem modificar regras de negócio, permissões, registros históricos ou condições oficiais de validade das operações.

#### RN-400 — Prevalência das definições oficialmente aprovadas

Os comportamentos operacionais do SROD devem respeitar a documentação vigente e as decisões expressamente aprovadas. Alterações normativas exigem análise de impacto, aprovação, atualização documental e validação, não sendo permitida sua substituição silenciosa por conveniências de implementação ou decisões ainda pendentes.

*Complementações:* EF-06, EF-07, EF-08, PC-06.12.

## 07. Regras transversais de integridade e complementações aprovadas

O Grupo 15 preserva as regras transversais; este registro reúne os atos aprovados que complementam, especificam ou substituem parcialmente os enunciados-base sem renumerá-los.

### 07.1. Ajustes AJ

**AJ-01 — Alerta de exaustão do sequencial (RN-028):** RN-028 · DOC-00 §07 A regra determina o bloqueio da emissão quando atingir 99999, mas não explicita a emissão do alerta. Proposta Acrescentar: “A exaustão deverá ser comunicada aos responsáveis autorizados, exigindo nova configuração autorizada.” O limiar de alerta antecipado permanecia pendente no momento do AJ-01; posteriormente definido em 95% (PC-01.06).

**AJ-02 — Configuração das regras de geração (RN-030):** RN-030 · DOC-00 §07 O Documento Mestre prevê também a prévia dos identificadores gerados. Proposta Manter a regra de configuração e versionamento. Encaminhar a funcionalidade de prévia ao DOC-02, vinculada à RN-030, sem acrescentar obrigação de interface à regra de negócio.

**AJ-03 — Continuidade com divergências abertas (RN-175):** RN-175 · DOC-00 §09.4 É necessário evitar interpretações que permitam bloqueio seletivo exclusivamente pela existência de divergência. Proposta Explicitar: “A existência de divergência aberta não deve, por si só, provocar bloqueio geral ou seletivo da operação, permanecendo aplicáveis as restrições independentes de integridade.”

**AJ-04 — Elegibilidade para produção após CQ (RN-217):** RN-217 · DOC-00 §08.2 A regra não explicita que o Arquivamento ainda pendente não impede a produção isoladamente. Proposta Acrescentar: “A não conclusão do Arquivamento, quando aplicável, não constitui, por si só, impedimento para a produção oficial.”

**AJ-05 — Abrangência da dimensão de produção oficial (RN-366):** RN-366 · DOC-00 §17.2 Os relatórios confirmados estão previstos, mas a dimensão analítica também deve acompanhar estoque elegível e comparação com CQ. Proposta Preservar a regra de relatórios oficiais. Vincular estoque elegível, evolução da produção e comparação com CQ às RN-216, RN-341 e RN-343 e aos indicadores específicos do DOC-02.

**AJ-06 — Proteção das informações autorizadas (RN-310):** RN-310 · DOC-00 §§14 e 22.5 A restrição é transversal e alcança também os dados disponibilizados por cache. Proposta Explicitar a aplicação da regra às informações recuperadas por mecanismos de cache, mantendo sua implementação no DOC-11.

**AJ-07 — Confirmação indivisível (RN-381):** RN-381 · DOC-00 §§22.2–22.3 A obrigação transversal deve estar expressamente vinculada à natureza da operação, sem eliminar os lotes com sucesso parcial. Proposta Manter o enunciado aprovado e incluir referência normativa às RN-383–385.

**AJ-08 — Correspondência entre localização real e registrada (RN-397):** RN-397 · DOC-00 §§04 e 21 O sistema registra acontecimentos, mas não consegue observar ou verificar autonomamente a posição física do material. Proposta Acrescentar esclarecimento de que a localização registrada não constitui comprovação independente da localização física real.

### 07.2. Decisões PC — enunciados registrados pelo usuário

**PC-01.01 — Formato do ano na etiqueta: B — Quatro dígitos (AAAA).**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-023, RN-025.

**PC-01.02 — Código operacional do setor: C — Código configurável sem formato global.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-023, RN-027.

**PC-01.03 — Código operacional do projeto na etiqueta: A — Dois dígitos, de 01 a 99, com unicidade dentro do setor.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-023, RN-024, RN-027.

**PC-01.04 — Código da composição documental: A — Uma letra maiúscula de A a Z, única dentro do projeto no setor.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-006, RN-017, RN-021, RN-023, RN-024.

**PC-01.05 — Separadores da etiqueta: A — Sem separadores, conforme os exemplos do DOC-00.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-023.

**PC-01.06 — Limiar de alerta de exaustão: C — 95% da capacidade.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-028.

**PC-01.07 — Alteração dos códigos de setor, projeto e composição já utilizados: B — Bloquear alterações ordinárias após a primeira emissão, admitindo procedimento excepcional autorizado e rastreável sem edição direta de etiquetas.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-021, RN-027, RN-031, RN-032.

**PC-01.08 — Correção excepcional da composição de caixa com documentos: C — Aplicar cancelamento e novo registro aos documentos cuja etiqueta seja afetada, com vínculo histórico e análise das dependências operacionais.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-021, RN-032, RN-394.

**PC-01.09 — Fórmulas do ID GPE Interno e nomenclatura PDF: B — Fórmulas configuráveis por projeto, com definição concreta durante sua preparação cadastral.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-029, RN-030.

**PC-01.10 — Correção de metadados utilizados em campos gerados: C — Preservar a etiqueta conforme suas regras específicas; permitir regeneração controlada do ID GPE Interno e nomenclatura PDF mediante configuração aplicável, validação e histórico.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-029, RN-031, RN-033, RN-394.

**PC-01.11 — Entidades com identificadores internos numéricos: B — Entidades de domínio com identidade própria e persistente, preservando a independência dos identificadores técnicos.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-009, RN-012, RN-013.

**PC-01.12 — Nova obrigatoriedade de metadado em documentos existentes: B — Aplicar a configuração aos novos cadastros, preservar a versão dos existentes e exigir migração expressa quando necessária.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-373, RN-374, RN-375.

**PC-01.13 — Desativação de campos de metadados: B — Retirar o campo da utilização na nova configuração, preservando valores e versões históricas.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-374, RN-375, RN-392.

**PC-01.14 — Exclusão de entidades e configurações estruturais: B — Admitir exclusão autorizada somente quando não houver histórico, dependências ou identidade protegida; nos demais casos, utilizar desativação ou tratamento específico.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-046, RN-047, RN-392, RN-393.

**PC-01.15 — Reposicionamento após alteração do número da caixa: B — Recalcular a posição virtual pela numeração vigente e registrar expressamente a reorganização física quando necessária, preservando etapa, atribuição, ID e histórico.**

Fonte: aprovação pp. 508–509. RNs indexadas: RN-020, RN-251, RN-253, RN-255, RN-397.

**PC-02.01 — Flexibilidade de ordenação das etapas: B — Ordem configurável por setor, respeitando uma matriz obrigatória de dependências.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-037, RN-040, RN-043.

**PC-02.02 — Matriz mínima de dependências: A — Adotar integralmente a matriz proposta na seção 5.1.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-037, RN-038, RN-040, RN-041, RN-042.

Matriz aprovada (pp. 535–536): Cadastramento — nenhuma dependência, primeira etapa; Higienização — Cadastramento; Digitalização — Higienização; Validação — Digitalização; Remontagem — Digitalização; CQ — Digitalização e Validação; Arquivamento — Remontagem e CQ; etapas adicionais — dependências definidas mediante configuração autorizada. As dependências não significam execução paralela; cada fluxo mantém sequência ordenada. Arquivamento opcional.

**PC-02.03 — Inclusão de etapas adicionais: B — Permitir etapas adicionais provenientes do catálogo central, mediante autorização, definição de dependências e nova versão do fluxo.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-045, RN-048.

**PC-02.04 — Documento incluído em caixa de versão anterior: B — Adotar a versão aplicável à caixa, quando a inclusão for autorizada.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-049, RN-050, RN-054.

**PC-02.05 — Transferência entre caixas de versões diferentes: B — Permitir mediante análise de compatibilidade e adequação autorizada à versão de destino, preservando atividades válidas, etiqueta e histórico.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-011, RN-051, RN-183, RN-184, RN-186.

**PC-02.06 — Preservação de atividades durante migração: B — Preservar atividades reconhecidas como equivalentes e válidas; registrar as novas obrigações e eventuais incompatibilidades, sem conclusões fictícias.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-051, RN-052, RN-067.

**PC-02.07 — Alterações que exigem nova versão estrutural: B — Alterações de ordem, composição de etapas, dependências ou significado operacional; mudanças exclusivamente visuais não exigem nova versão estrutural.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-048.

**PC-02.08 — Desativação de etapa utilizada por versões anteriores: B — Impedir sua inclusão em novas configurações, preservando sua execução nas versões anteriores em que permaneça aplicável, salvo migração autorizada.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-045, RN-047, RN-049.

**PC-02.09 — Encerramento do cadastramento da caixa: B — Exigir confirmação expressa da finalização do conjunto documental da caixa, independentemente do encerramento de toda a remessa.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-053, RN-054, RN-071.

**PC-02.10 — Inclusão de documentos após encerramento cadastral da caixa: B — Exigir reabertura autorizada, análise da situação operacional e tratamento das atividades aplicáveis, sem regressão automática dos documentos existentes.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-049, RN-053, RN-054, RN-077.

**PC-02.11 — Critérios de elegibilidade para atribuição: A — Adotar as condições mínimas da seção 5.6, incluindo elegibilidade específica para correção e retomada.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-055, RN-057, RN-058, RN-062, RN-156.

Condições mínimas (pp. 521–522): caixa disponível para a atividade solicitada; setor e etapa autorizados; permissão efetiva para assumir a caixa; ausência de outra atribuição ativa incompatível, de outra caixa regular ativa do trabalhador e de condição terminal incompatível; impedimentos compatíveis com a finalidade. Atribuição específica de correção ou retomada pode ser elegível mesmo em pendências.

**PC-02.12 — Redistribuição de caixa em execução: B — Exigir ação autorizada, confirmação da nova responsabilidade e tratamento das atividades em andamento, preservando progresso e autoria.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-061, RN-067, RN-070, RN-305.

**PC-02.13 — Duração de atividade concluída diretamente: B — Preservar a conclusão e registrar duração indeterminada quando não houver início válido, excluindo-a de cálculos que dependam dessa duração.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-065, RN-083, RN-357.

**PC-02.14 — Conclusão de atividades independentes em lote: B — Admitir sucesso parcial, com validação e confirmação indivisível por documento e resultado individualizado.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-066, RN-067, RN-383, RN-384, RN-385.

**PC-02.15 — Encerramento da atribuição regular: B — Encerrar mediante encaminhamento, interrupção, redistribuição ou outra operação autorizada aplicável e confirmada, sem liberação automática pela simples conclusão.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-061, RN-071, RN-072, RN-125, RN-155.

**PC-02.16 — Tratamento de caixa sem documentos ativos: B — Não atribuir conclusão ou produção fictícia; permitir tratamento administrativo autorizado, considerando custódia e histórico.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-079, RN-114, RN-216.

**PC-02.17 — Movimentação física com falha de registro: B — Verificar o estado oficial e a localização física efetiva, reconciliar a divergência mediante operação autorizada e impedir duplicidade.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-071, RN-072, RN-214, RN-389, RN-397.

**PC-02.18 — Unidade de atomicidade das operações regulares: B — Aplicar atomicidade por atividade independente, por cadastro individual e por movimentação indivisível de caixa; detalhar lotes compostos de remessa e produção conforme suas regras específicas.**

Fonte: aprovação pp. 531–533. RNs indexadas: RN-381, RN-382, RN-383, RN-384, RN-385.

**PC-03.01 — Matriz de transições de status: A — Adotar a matriz proposta na seção 5.1, mediante operações autorizadas e preservação das tentativas.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-081, RN-082, RN-083, RN-084, RN-085, RN-086, RN-087, RN-088, RN-139, RN-147, RN-151.

Matriz aprovada (p. 572): AGUARDANDO → iniciar → EM EXECUÇÃO; AGUARDANDO → concluir diretamente → CONCLUÍDO; EM EXECUÇÃO → interromper → INTERROMPIDO; EM EXECUÇÃO → concluir → CONCLUÍDO; INTERROMPIDO → retomar → EM EXECUÇÃO; CONCLUÍDO → reprovar → REPROVADO; REPROVADO → executar correção → nova tentativa de correção, preservando reprovação anterior; REPROVADO → aceitar correção em nova avaliação → nova conclusão válida, preservando histórico. Aplicar PC-03.02.

**PC-03.02 — Conclusão de atividade interrompida: B — Exigir retomada autorizada antes da conclusão, preservando os intervalos registrados.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-085, RN-088, RN-156.

**PC-03.03 — Precedência das situações derivadas da caixa: A — Adotar a ordem DEVOLVIDA, CONCLUÍDA, EM PENDÊNCIAS, APTA PARA ENCAMINHAMENTO, EM EXECUÇÃO e DISPONÍVEL, apenas para apresentação principal.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-089, RN-090, RN-091, RN-092, RN-093, RN-094, RN-095, RN-096.

**PC-03.04 — Representação do cancelamento da caixa: B — Preservar CANCELADO como condição cadastral separada, impedindo operações incompatíveis e mantendo a situação derivada aplicável.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-089, RN-109, RN-114.

**PC-03.05 — Origem do selo PENDENTE: B — Permitir origem manual autorizada ou derivação de condição prevista, com identificação da causa e de seu tratamento.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-101.

**PC-03.06 — Múltiplas causas do selo PENDENTE: B — Registrar cada causa independentemente, mantendo o selo enquanto existir causa aplicável não resolvida.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-101, RN-104, RN-157.

**PC-03.07 — Selos operacionais após cancelamento ou retirada: B — Encerrar as demandas incompatíveis com a condição terminal, preservando os selos e causas anteriores no histórico e as obrigações de custódia ainda existentes.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-109, RN-112.

**PC-03.08 — Coexistência de CANCELADO e RETIRADA: B — Admitir coexistência quando representarem fatos cadastrais e de custódia distintos, validamente registrados, sem reativação automática.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-109, RN-110, RN-111, RN-112.

**PC-03.09 — Destinação física de material cancelado: B — Preservar a custódia até destinação formal autorizada, sem presumir descarte, destruição ou saída física.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-113, RN-214.

**PC-03.10 — Cancelamento após produção confirmada: B — Preservar a produção originalmente confirmada e exigir análise e tratamento por retificação autorizada, quando aplicável.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-113, RN-114, RN-116, RN-247.

**PC-03.11 — Reativação quando existe cadastro substituto: B — Impedir a reativação incompatível até que o cadastro substituto receba tratamento autorizado e a unicidade operacional seja validada.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-116, RN-394.

**PC-03.12 — Reversão da condição RETIRADA: B — Permitir correção somente quando o evento de saída tiver sido registrado incorretamente; nova entrada física real constitui novo recebimento.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-111, RN-211, RN-213.

**PC-03.13 — Condições operacionais após reativação: B — Revalidar progresso, vínculos, impedimentos e elegibilidade, preservando atividades válidas e exigindo atribuição autorizada quando necessária.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-116, RN-305.

**PC-03.14 — Correção cadastral com substituição de registro: B — Vincular os registros, reconciliar a identidade física e exigir validação expressa das atividades aproveitáveis; tratar produção e devoluções pelas regras específicas.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-032, RN-116, RN-394.

**PC-03.15 — Elegibilidade para retirada temporária de urgente: A — Adotar as condições mínimas propostas na seção 5.5.1.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-117, RN-118, RN-121, RN-122, RN-124.

Condições mínimas (pp. 547–548): documento fisicamente disponível e sob custódia; localização e atribuição atuais conhecidas; retirada sem atribuições ou atividades simultâneas incompatíveis; registro da responsabilidade individual; criação do impedimento na caixa original. Confirmação autorizada, preservando progresso válido.

**PC-03.16 — Atribuição e redistribuição de urgentes individuais: B — Permitir atribuição e redistribuição individual autorizada, sem duplicidade de responsabilidade sobre a mesma atividade e sem limite quantitativo artificial.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-059, RN-061, RN-123, RN-128.

**PC-03.17 — Retorno de urgente em etapa mais avançada: B — Preservar atividades válidas e ajustar expressamente atribuições individuais incompatíveis no retorno, sem regressão automática.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-077, RN-126, RN-127.

**PC-03.18 — Cancelamento de urgente fisicamente ausente: B — Preservar o impedimento de ausência até retorno físico ou destinação definitiva formalmente registrada.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-107, RN-113, RN-124, RN-129.

**PC-03.19 — Destinação dos urgentes no encerramento do turno: B — Permitir continuidade, interrupção, encaminhamento, retorno ou redistribuição individual mediante ação autorizada e condições aplicáveis.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-133, RN-274.

**PC-03.20 — Retorno parcial de múltiplos urgentes: B — Resolver individualmente cada ausência, preservando as obrigações restantes e admitindo outras atividades compatíveis sem avanço irregular.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-124, RN-127, RN-157.

**PC-03.21 — Falha identificada em etapa distante: B — Registrar pendência excepcional de qualidade e encaminhar para análise autorizada, impedindo avanço incompatível e sem retorno direto ou em cadeia; eventual alteração dessa restrição exige revisão normativa expressa.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-087, RN-139, RN-140, RN-141, RN-158.

**PC-03.22 — Falha identificada no Cadastramento: B — Utilizar validação e correção cadastral, incluindo cancelamento e novo registro quando a etiqueta for afetada.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-032, RN-135, RN-139.

**PC-03.23 — Catálogos de motivos de reprovação e interrupção: B — Manter catálogos configuráveis por natureza e contexto aplicável, com valores iniciais definidos e validados nos DOC-05 e DOC-06.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-137, RN-138, RN-152, RN-153.

**PC-03.24 — Múltiplas reprovações que exigem correções diferentes: B — Organizar as correções por etapa e documento afetado, com sequência autorizada e sem atribuições regulares simultâneas para a caixa.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-143, RN-148, RN-149, RN-150.

**PC-03.25 — Registro das tentativas de retrabalho: B — Registrar novas tentativas de correção e avaliação, vinculadas à reprovação correspondente, preservando os resultados anteriores.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-063, RN-088, RN-150, RN-151, RN-331.

**PC-03.26 — Elegibilidade para retomada com impedimentos simultâneos: B — Permitir tratamento e retomada específicos quando compatíveis com os impedimentos restantes, sem autorizar avanço regular incompatível.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-055, RN-075, RN-156, RN-157, RN-158.

**PC-03.27 — Interrupção coletiva das atividades da caixa: B — Interromper somente atividades efetivamente em execução abrangidas pela operação, preservando as demais condições e os urgentes independentes.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-152, RN-155, RN-156.

**PC-03.28 — Momento de resolução da reprovação: B — Resolver exclusivamente após aceitação expressa em nova avaliação autorizada, preservando o selo até esse momento.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-103, RN-147, RN-151.

**PC-03.29 — Motivo e observação em reprovação em lote: B — Permitir aplicação de motivo e observação comuns quando verdadeiramente aplicáveis, preservando registros individuais e possibilidade de especificação por documento.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-137, RN-138, RN-327.

**PC-03.30 — Data de entrada nas pendências e reingressos: B — Preservar a data de entrada durante a permanência contínua nas pendências, registrar datas individuais de cada causa e estabelecer nova entrada após saída efetiva e posterior reingresso.**

Fonte: aprovação pp. 567–570. RNs indexadas: RN-261, RN-358.

**PC-04.01 — Formato do identificador operacional da remessa: B — Identificador configurável por cliente ou projeto.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-159.

**PC-04.02 — Imutabilidade da identificação da remessa: B — Preservar ID interno e identificador operacional após emissão, permitindo correção autorizada da referência externa e demais campos compatíveis, com histórico.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-159, RN-173, RN-394.

**PC-04.03 — Informações obrigatórias do recebimento: B — Exigir cliente, projeto, setor, data efetiva, responsável e identificação dos materiais conforme disponíveis; admitir referência externa, quantidades ainda não informadas e observações quando aplicável.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-160, RN-161, RN-162.

**PC-04.04 — Entregas parciais da mesma remessa: B — Permitir múltiplos acontecimentos de recebimento vinculados à mesma remessa, quando corresponderem à mesma origem planejada e ao mesmo contexto institucional.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-003, RN-004, RN-162, RN-165.

**PC-04.05 — Quantidades desconhecidas: B — Distinguir quantidade não informada de zero, permitindo complementação autorizada e rastreável. As medidas calculadas devem sinalizar ausência de base válida quando necessário.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-165, RN-169, RN-173, RN-352, RN-355.

**PC-04.06 — Disponibilidade para cadastramento: B — Permitir disponibilização autorizada dos materiais efetivamente recebidos e identificados, mesmo com conferência geral ou entregas complementares em andamento, respeitando as condições independentes de integridade.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-163, RN-175, RN-176.

**PC-04.07 — Catálogo de divergências de recebimento: B — Manter catálogo configurável de tipos e motivos, incluindo diferenças quantitativas, identificação e incompatibilidades documentais; preservar observações e valores originais.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-170, RN-171, RN-173.

**PC-04.08 — Transições e reabertura de divergências: B — Permitir análise, esclarecimento, resolução e retorno autorizado à análise, inclusive reabertura justificada de divergência resolvida, com histórico dos acontecimentos.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-172, RN-174.

**PC-04.09 — Divergências abertas no encerramento cadastral: B — Permitir encerramento cadastral após conferência e tratamento formal das divergências, mesmo quando alguma aguardar esclarecimento; exigir resolução integral no encerramento definitivo.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-177, RN-178, RN-210.

**PC-04.10 — Reabertura cadastral de remessa com processamento realizado: B — Permitir reabertura autorizada, justificada e rastreável, preservando atividades válidas e registros de produção e devolução; analisar dependências e realizar nova conferência.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-179, RN-211.

**PC-04.11 — Correção de vínculos institucionais da remessa: B — Permitir correção autorizada antes de existirem dependências incompatíveis. Após cadastramento de materiais, exigir análise individual das identidades, vínculos, custódia e produção, sem alterar diretamente etiquetas protegidas.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-003, RN-032, RN-159, RN-371.

**PC-04.12 — Transferências entre remessas diferentes: B — Permitir transferências autorizadas entre caixas do mesmo cliente, setor, projeto e composição, respeitando compatibilidade de fluxo, disponibilidade e demais condições operacionais.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-011, RN-183, RN-184.

**PC-04.13 — Preservação da remessa de origem documental: B — Preservar a remessa de recebimento original e registrar separadamente a caixa atual e sua remessa correspondente.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-007, RN-011, RN-185, RN-186.

**PC-04.14 — Atribuição dos saldos após transferência: B — Manter o saldo documental vinculado à origem de recebimento e a distribuição física vinculada à caixa atual; baixar a custódia da origem quando ocorrer saída efetiva.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-185, RN-186, RN-204, RN-205.

**PC-04.15 — Elegibilidade das caixas para transferência: B — Exigir disponibilidade física, custódia válida, compatibilidade institucional e de fluxo, autorização e inexistência de conflitos de atribuição, impedimento ou condição terminal.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-184, RN-076.

**PC-04.16 — Transferências e substituições após produção confirmada: B — Preservar a contabilização histórica, registrar a transferência ou substituição autorizada e encaminhar eventuais efeitos quantitativos ao procedimento de retificação definido no Bloco 05.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-032, RN-183, RN-186, RN-247.

**PC-04.17 — Conferência anterior à devolução: B — Conferir a identificação e a presença efetiva dos materiais envolvidos, distinguir retiradas anteriores, validar as condições da modalidade de saída e registrar a confirmação autorizada.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-193, RN-196, RN-197.

**PC-04.18 — Documentos ausentes em devolução antecipada: B — Exigir retorno físico, retirada definitiva já formalizada ou outra destinação individual autorizada e registrada, compatível com a devolução da caixa.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-200, RN-201.

**PC-04.19 — Saída física de documentos cancelados: B — Permitir destinação ou devolução autorizada, registrando os itens efetivamente entregues e preservando cancelamento e histórico, sem considerar conclusão regular fictícia.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-113, RN-198, RN-199, RN-203.

**PC-04.20 — Estorno ou correção de devolução: B — Registrar correção ou estorno vinculado ao acontecimento original, com justificativa, autoria, conferência física e análise das dependências de produção, custódia e encerramento.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-211, RN-212.

**PC-04.21 — Novo recebimento físico no mesmo setor: B — Criar novo recebimento e novo registro documental com nova etiqueta quando o material for efetivamente recebido novamente, permitindo vínculo histórico com o cadastro anterior quando identificado.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-008, RN-207, RN-213.

**PC-04.22 — Atomicidade das devoluções consolidadas: B — Permitir preparação e validação individual dos itens, mas exigir confirmação indivisível do conjunto efetivamente entregue, após ajuste expresso da seleção.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-187, RN-189, RN-190, RN-191, RN-192, RN-381.

**PC-04.23 — Cálculo dos saldos de custódia: B — Calcular saldos distintos de caixas e documentos a partir dos acontecimentos efetivos de entrada, constituição, transferência, correção e saída, distinguindo origem e localização atual, sem duplicar materiais.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-204, RN-205, RN-206, RN-207, RN-352.

**PC-04.24 — Reabertura de remessa definitivamente encerrada: B — Admitir reabertura excepcional autorizada e auditada para correção de acontecimento ou obrigação de custódia indevidamente encerrada. Novas entregas físicas independentes devem constituir novo recebimento.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-209, RN-210, RN-211.

**PC-04.25 — Encerramento com documentos transferidos ainda sob custódia: B — Exigir resolução de todas as obrigações de custódia originárias da remessa, inclusive documentos acondicionados em caixas de outras remessas.**

Fonte: aprovação pp. 602–605. RNs indexadas: RN-209, RN-210, RN-204.

**PC-05.01 — Datas futuras de produção: B — Permitir datas futuras, preservando o instante real de confirmação e exigindo elegibilidade no momento da confirmação.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-236, RN-237, RN-238.

**PC-05.02 — Data de referência anterior ao CQ: B — Permitir, desde que o material esteja elegível no momento da confirmação, sem alterar datas históricas de execução ou exigir justificativa exclusivamente pela data escolhida.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-217, RN-236, RN-237, RN-238.

**PC-05.03 — Apresentação de produção confirmada com referência futura: B — Reconhecer a contabilização como confirmada imediatamente, utilizando a data de referência nos relatórios e preservando a data efetiva de confirmação.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-236, RN-238, RN-244, RN-366.

**PC-05.04 — Unidade e periodicidade das metas coletivas: B — Permitir metas coletivas configuráveis por contexto autorizado, indicador, unidade e período, distinguindo metas de atividades das metas de produção oficial, sempre consultivas.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-225, RN-361, RN-362.

**PC-05.05 — Documento não urgente retirado após CQ: B — Permitir sua contabilização com a caixa de origem, quando elegível, preservando a retirada e impedindo duplicidade.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-134, RN-198, RN-227, RN-235.

**PC-05.06 — Urgente retirado após CQ cuja caixa original não será contabilizada: B — Admitir contabilização excepcional autorizada do documento, vinculada à caixa original, sem gerar nova unidade de caixa e sem duplicidade.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-134, RN-220, RN-227, RN-243.

**PC-05.07 — Caixa devolvida antecipadamente com todos os documentos aplicáveis aprovados no CQ: B — Permitir contabilização posterior quando todas as demais condições de elegibilidade forem satisfeitas, preservando a saída excepcional e as etapas não executadas.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-203, RN-216, RN-217.

**PC-05.08 — Caixa devolvida antecipadamente com CQ parcialmente concluído: B — Admitir contabilização excepcional dos documentos com CQ concluído e imagens válidas, sem considerar os demais documentos concluídos.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-203, RN-217, RN-227, RN-235.

**PC-05.09 — Quantidade de caixas em produção excepcional parcial: B — Contabilizar somente documentos e imagens elegíveis, mantendo a referência à caixa original e identificando separadamente a ocorrência excepcional, sem somá-la como caixa integralmente elegível.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-219, RN-227, RN-231, RN-242.

**PC-05.10 — Documento cancelado após produção confirmada: B — Preservar o resultado originalmente confirmado e avaliar a validade do trabalho contabilizado. Retificar ou estornar quando constatada incorreção, mediante autorização.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-113, RN-234, RN-245, RN-247.

**PC-05.11 — Transferência de documento anteriormente contabilizado: B — Preservar a contabilização histórica e impedir nova contabilização ativa do documento na caixa de destino, permitindo contabilizar os demais documentos elegíveis.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-183, RN-220, RN-243.

**PC-05.12 — Documentos novos ou transferidos para caixa já contabilizada: B — Admitir contabilização complementar dos documentos ainda não contabilizados e posteriormente elegíveis, vinculada à caixa real, sem repetir sua unidade de caixa.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-220, RN-221, RN-243, RN-247.

**PC-05.13 — Substituição de cadastro após produção confirmada: B — Reconciliar a identidade física e os vínculos entre registros, preservando o histórico e impedindo nova contabilização do mesmo trabalho; realizar retificação quando necessária.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-032, RN-220, RN-243, RN-247, RN-394.

**PC-05.14 — Quantidade de imagens igual a zero: B — Exigir quantidade inteira positiva de páginas válidas para cada documento contabilizado.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-219, RN-229, RN-230, RN-231.

**PC-05.15 — Quantidade ausente ou inválida: B — Impedir a contabilização enquanto existir quantidade ausente ou inválida entre os documentos aplicáveis, exigindo regularização autorizada.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-219, RN-241.

**PC-05.16 — Limites e validação das quantidades: B — Exigir inteiros positivos e coerência com o resultado válido, sem estabelecer limite institucional máximo arbitrário; detalhar capacidades técnicas e eventuais validações adicionais.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-219, RN-229, RN-230.

**PC-05.17 — Correção quantitativa após CQ e antes da produção: B — Permitir correção autorizada e auditada, com revalidação da quantidade e da elegibilidade, distinguindo erro de registro de falha real de qualidade.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-230, RN-241, RN-394.

**PC-05.18 — Correção das quantidades após produção confirmada: B — Preservar os valores originais e efetuar retificação oficial vinculada quando a correção afetar o resultado contabilizado.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-245, RN-247, RN-248.

**PC-05.19 — Duração e liberação das reservas: B — Manter as reservas vinculadas à elaboração até confirmação, remoção, cancelamento ou liberação autorizada, sem expiração automática inicialmente.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-240.

**PC-05.20 — Perda de elegibilidade após seleção: B — Impedir confirmação da seleção incompatível, identificar os itens afetados e exigir tratamento ou remoção expressa antes de nova tentativa.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-241, RN-242.

**PC-05.21 — Reserva e continuidade do fluxo físico: B — Permitir atividades e movimentações compatíveis, revalidando alterações que afetem a composição, os quantitativos ou a elegibilidade.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-215, RN-240, RN-241.

**PC-05.22 — Complementação de produção diária já confirmada: B — Permitir complementação por novo registro vinculado à produção diária existente, com seleção, reserva, confirmação e histórico próprios.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-221, RN-223, RN-239, RN-244, RN-247.

**PC-05.23 — Situações da entidade Produção: A — Adotar EM ELABORAÇÃO, CONFIRMADA, CANCELADA, RETIFICADA e ESTORNADA, sendo as duas últimas derivadas dos registros corretivos.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-239, RN-244, RN-250.

**PC-05.24 — Atomicidade das contabilizações e ajustes: B — Exigir confirmação indivisível de cada produção, complementação, retificação ou estorno, incluindo itens, quantitativos, reservas afetadas e registros históricos correspondentes.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-242, RN-381, RN-382, RN-383, RN-384, RN-385.

**PC-05.25 — Reabertura versus registros corretivos: B — Manter a confirmação original e realizar complementações, retificações ou estornos por novos registros vinculados.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-245, RN-247, RN-248, RN-249.

**PC-05.26 — Estorno e nova contabilização do material: B — Permitir nova contabilização quando os efeitos anteriores correspondentes tiverem sido validamente estornados e as condições atuais forem satisfeitas, preservando os vínculos históricos.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-220, RN-243, RN-247.

**PC-05.27 — Retificação de produção utilizada em devolução regular: B — Preservar a saída física registrada, corrigir a produção mediante autorização e registrar análise da inconsistência quando a retificação afetar a condição que fundamentou a devolução.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-195, RN-211, RN-247.

**PC-05.28 — Reprodução de relatórios históricos: A — Apresentar exclusivamente o resultado atualizado.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-249, RN-366, RN-368.

**PC-05.29 — Formato institucional dos relatórios de produção: B — Preservar o conteúdo normativo e os quatro níveis de detalhamento aprovados, permitindo modelos institucionais configuráveis sem alterar fórmulas, quantitativos ou permissões; detalhar os modelos nos DOC-02 e DOC-10.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-366, RN-367, RN-370.

**PC-05.30 — Autorizações e acontecimentos de produção: B — Manter permissões específicas para elaboração, seleção, confirmação, cancelamento, complementação, retificação, estorno e consulta; registrar acontecimentos individualizados e encaminhar as matrizes de permissões e notificações aos DOC-04 e DOC-02.**

Fonte: aprovação pp. 642–646. RNs indexadas: RN-226, RN-337, RN-340.

**PC-06.01 — Validade e unicidade dos códigos setoriais: B — Exigir códigos não vazios, únicos entre setores e validados conforme configuração autorizada, sem largura global fixa. Detalhar caracteres, normalização e limites técnicos no DOC-06.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-023, RN-027, RN-371.

**PC-06.02 — Precedência das configurações de identificação da remessa: B — Priorizar configuração específica do projeto e, na sua ausência, herdar a configuração do cliente. Sem configuração válida, impedir emissão do identificador operacional, preservando o reconhecimento da entrada física real.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-159, RN-162.

**PC-06.03 — Retorno de urgente atrasado em relação à caixa: B — Registrar retorno efetivo, preservar atividades válidas, tratar individualmente as atividades faltantes mediante autorização e impedir avanço regular incompatível, sem regressão automática dos demais documentos.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-077, RN-126, RN-127, RN-158.

**PC-06.04 — Ordenação complementar das caixas em pendências: B — Manter a antiguidade da permanência como ordenação padrão, com filtros e ordenações complementares por causa, etapa e elegibilidade; preservar a livre seleção autorizada, sem FIFO obrigatório.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-261, RN-358.

**PC-06.05 — Cancelamento de caixa após produção confirmada: B — Preservar a produção originalmente confirmada, avaliar a validade dos itens contabilizados e realizar retificação ou estorno somente quando necessário e autorizado, sem alterar automaticamente a custódia.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-114, RN-245, RN-247.

**PC-06.06 — Contabilização da unidade de caixa após reorganização documental: B — Exigir ausência de contabilização ativa da própria caixa e existência de documentos elegíveis ainda não contabilizados para acrescentar unidade de caixa em produção regular. Não gerar unidades por mera reorganização física e preservar as exceções de produção parcial.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-216, RN-220, RN-227, RN-243.

**PC-06.07 — Relatórios atualizados versus histórico de produção: A — Apresentar exclusivamente o resultado atualizado nos relatórios oficiais, preservando consulta e reconstrução dos resultados anteriores no histórico e na auditoria autorizada, sem exigir seletor de versões nos relatórios.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-249, RN-366, RN-368.

**PC-06.08 — Atomicidade dos recebimentos: B — Confirmar de maneira indivisível cada acontecimento de recebimento e seus registros constitutivos, permitindo acontecimentos independentes de entrega parcial. Não presumir individualização ou quantidades ainda desconhecidas.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-162, RN-381, RN-382, RN-383, RN-384, RN-385.

**PC-06.09 — Resolução de conflitos em alterações concorrentes: B — Identificar conflitos, impedir sobrescrita incompatível, apresentar o estado atual ao responsável autorizado e exigir revisão ou reaplicação consciente da alteração. Combinações automáticas somente quando comprovadamente compatíveis e previstas.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-339, RN-386.

**PC-06.10 — Resultado desconhecido de operação sem recuperação imediata: B — Manter a condição de resultado desconhecido, impedir repetições incompatíveis, permitir consulta e reconciliação autorizada e, quando necessário, realizar conferência física e correção rastreável. Não inventar confirmação ou falha.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-387, RN-389, RN-390.

**PC-06.11 — Encaminhamento de falhas tardias sem solução normativa disponível: A — Preservar a decisão PC-03.21, manter a lacuna expressamente registrada e impedir implementação de retorno a etapa distante sem revisão normativa específica. Permitir a aprovação documental com essa limitação.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-139, RN-140, RN-141, RN-158.

**PC-06.12 — Reconciliação e encaminhamento das pendências restantes: A — Aprovar a classificação reconciliada, atualizá-la conforme as decisões deste bloco, preservar todos os identificadores e encaminhar os detalhamentos restantes aos documentos competentes, impedindo implementação de funcionalidades com pendências impeditivas.**

Fonte: aprovação pp. 677–679. RNs indexadas: RN-400.

Conservar 134 IDs P-RN; aplicar a reconciliação da seção 09, as decisões EF-01–08 e as dependências remanescentes antes da implementação ou homologação afetada.

### 07.3. Encerramento EF

**EF-01 — Unicidade dos identificadores de remessa:** Exigir unicidade do identificador operacional dentro do contexto cliente, setor e projeto, preservando o ID interno como identidade global.

**EF-02 — Reserva histórica dos códigos institucionais:** Impedir a reutilização de códigos de setor, projeto e composição já utilizados em etiquetas para identificar outras entidades dentro do mesmo escopo.

**EF-03 — Correção da data de produção:** Corrigir referências temporais incorretas mediante registros vinculados de ajuste, preservando a confirmação original, a unicidade diária e a não duplicidade ativa.

**EF-04 — Validação da produção excepcional:** Distinguir a validação integral dos documentos aplicáveis à produção regular da validação dos documentos selecionados em produção excepcional autorizada, sem exclusão arbitrária de materiais.

**EF-05 — Situação após complementação:** Manter a produção CONFIRMADA quando houver somente complementações válidas. Utilizar RETIFICADA para correções e ESTORNADA quando houver reversão integral dos efeitos oficiais aplicáveis.

**EF-06 — Atualização do Documento Mestre:** Autorizar a consolidação do DOC-00 v1.1 com as decisões complementares aprovadas, preservando a versão 1.0 e sem nova votação das mesmas definições.

**EF-07 — Simplificação da governança documental:** Adotar o procedimento simplificado da seção 7, avaliando somente decisões novas, conflitos e pendências impeditivas. Dispensar versões intermediárias obrigatórias quando houver conferência integral e autorização expressa de emissão.

**EF-08 — Encerramento das pendências do DOC-01:** Aceitar os detalhamentos remanescentes nos documentos responsáveis e preservar a limitação da P-RN-041, sem exigir resolução antecipada de questões técnicas ou institucionais que não impeçam a consolidação das regras.

## 09. Inconsistências, lacunas e pendências

### 09.1. Classificação reconciliada

83 resolvidas no âmbito normativo, 15 parcialmente resolvidas, 36 encaminhadas e zero integralmente abertas, conforme PC-06.12 e EF-08. A P-RN-041 permanece limitação normativa aceita; é proibido implementar retorno a etapa distante sem revisão expressa. A recuperação das escolhas não significa verificação de todos os detalhes técnicos.

| ID | Questão recuperada | Situação | Decisão / destino | Fonte (p.) |
|---|---|---|---|---|
| P-RN-001 | Definir os caracteres e limites dos códigos de setor, projeto e composição. | Parcialmente resolvida | PC-01.02–04; PC-06.01; EF-02; DOC-06 | 21 |
| P-RN-004 | Definir as fórmulas e variáveis do ID GPE Interno. | Parcialmente resolvida | PC-01.09; DOC-06/configuração institucional | 21 |
| P-RN-005 | Definir as fórmulas e variáveis da nomenclatura PDF. | Parcialmente resolvida | PC-01.09; DOC-06/configuração institucional | 21 |
| P-RN-041 | Definir o tratamento de não conformidades identificadas tardiamente, cuja origem não corresponda à etapa imediatamente anterior. | Parcialmente resolvida | PC-03.21; PC-06.11; EF-08; DOC-01/05 — limitação aceita | 139 |
| P-RN-043 | Definir o catálogo inicial de motivos de reprovação e interrupção, incluindo critérios de manutenção e desativação. | Parcialmente resolvida | PC-03.23; DOC-05/06 | 139 |
| P-RN-055 | Definir o catálogo inicial de motivos e tipos de divergência, incluindo critérios de identificação e tratamento. | Parcialmente resolvida | PC-04.07; DOC-05/06 | 172 |
| P-RN-070 | Definir as fórmulas completas de saldo por remessa, incluindo transferências, constituições internas, cancelamentos e destinações excepcionais. | Parcialmente resolvida | PC-04.23; DOC-02/06 | 207 |
| P-RN-076 | Definir os limites e validações aplicáveis às quantidades de imagens por documento. | Parcialmente resolvida | PC-05.16; DOC-06/11/13 | 245 |
| P-RN-088 | Definir o tratamento de calendários, feriados e dias sem expediente previsto. | Encaminhada | DOC-05 | 288 |
| P-RN-089 | Definir o escopo dos turnos especiais e das exceções de disponibilidade individual. | Encaminhada | DOC-04/05 | 288 |
| P-RN-090 | Definir o tratamento de alterações da configuração global dos turnos com atribuições em andamento. | Encaminhada | DOC-05 | 288 |
| P-RN-091 | Definir o tratamento de notificações de encerramento de turno quando houver múltiplas sessões ou exceções individuais. | Encaminhada | DOC-02/05/11 | 288 |
| P-RN-092 | Definir as condições de tratamento das atribuições remanescentes entre turnos e os responsáveis por sua redistribuição. | Encaminhada | DOC-04/05 | 288 |
| P-RN-093 | Definir a representação da equipe programada quando o colaborador possuir situação cadastral inativa ou incompatível com o trabalho previsto. | Encaminhada | DOC-04/05 | 288 |
| P-RN-094 | Definir o tratamento operacional de turnos especiais que atravessem a mudança de data, caso sejam admitidos. | Encaminhada | DOC-05 | 288 |
| P-RN-095 | Transcrever e reconciliar a matriz integral de permissões padrão aprovada na decisão 08.07. | Encaminhada | DOC-04 | 324 |
| P-RN-096 | Definir a precedência completa entre permissões padrão, ajustes individuais e eventuais conflitos de escopo. | Encaminhada | DOC-04 | 324 |
| P-RN-097 | Definir os limites de autoridade de concessão e revogação para cada privilégio administrativo. | Encaminhada | DOC-04 | 324 |
| P-RN-098 | Definir as condições de habilitação, desabilitação e reativação do acesso direto de trabalhadores. | Encaminhada | DOC-04/11 | 324 |
| P-RN-099 | Definir os procedimentos de tratamento das atribuições remanescentes quando houver desativação cadastral ou revogação de privilégios. | Encaminhada | DOC-04/05 | 324 |
| P-RN-100 | Definir o tratamento de alterações de perfil, setor e etapa autorizada durante atividades em andamento. | Encaminhada | DOC-04/05 | 324 |
| P-RN-101 | Definir os limites de atuação assistida e as condições de autorização do executor e do registrador para cada operação. | Encaminhada | DOC-04/05 | 324 |
| P-RN-102 | Definir o alcance da visão global da Coordenação/Gerência em relação às informações individuais restritas. | Encaminhada | DOC-04 | 324 |
| P-RN-103 | Definir os responsáveis autorizados a consultar indicadores individuais e registros de auditoria. | Encaminhada | DOC-04 | 325 |
| P-RN-104 | Definir a distribuição integral das permissões específicas de produção, incluindo seleção, confirmação, estorno e retificação. | Parcialmente resolvida | PC-05.30; DOC-04 | 325 |
| P-RN-105 | Formalizar o catálogo integral de acontecimentos operacionais e administrativos. | Encaminhada | DOC-02/06 | 361 |
| P-RN-106 | Formalizar a matriz padrão de destinatários por acontecimento e responsabilidade. | Encaminhada | DOC-02/04 | 361 |
| P-RN-107 | Definir a prioridade e a classificação de essencialidade de cada tipo de notificação. | Encaminhada | DOC-02 | 361 |
| P-RN-108 | Definir os critérios de agrupamento e individualização das notificações relacionadas. | Encaminhada | DOC-02/07 | 361 |
| P-RN-109 | Definir a retenção e a destinação das notificações não lidas. | Encaminhada | DOC-02/03 | 362 |
| P-RN-110 | Definir o marco inicial da contagem de retenção e as diferenças entre arquivamento e eventual exclusão de notificações. | Encaminhada | DOC-02/06 | 362 |
| P-RN-111 | Definir o tratamento das notificações persistidas quando o destinatário perde posteriormente sua autorização. | Encaminhada | DOC-04/11 | 362 |
| P-RN-112 | Formalizar os acontecimentos e destinatários específicos de produção, estorno e retificação. | Parcialmente resolvida | PC-05.30; DOC-02/04/11 | 362 |
| P-RN-113 | Definir a política institucional de retenção dos registros históricos e de auditoria. | Encaminhada | DOC-03/06/14 | 362 |
| P-RN-114 | Definir os procedimentos autorizados de arquivamento e recuperação dos registros históricos. | Encaminhada | DOC-06/11 | 362 |
| P-RN-115 | Definir as informações obrigatórias e condicionais para cada tipo de acontecimento histórico. | Encaminhada | DOC-06 | 362 |
| P-RN-116 | Definir as condições de registro posterior de atividades, incluindo correções de datas e preservação da autoria. | Encaminhada | DOC-05/06 | 362 |
| P-RN-117 | Formalizar o catálogo integral de indicadores, incluindo fórmulas, unidades e critérios de cálculo. | Encaminhada | DOC-02 | 402 |
| P-RN-118 | Reconciliar as sete dimensões analíticas originalmente aprovadas com a dimensão de produção oficial. | Encaminhada | DOC-02/07 | 402 |
| P-RN-119 | Definir os recortes da taxa de reprovação e a identificação da primeira avaliação no contexto de cada etapa e período. | Encaminhada | DOC-02 | 402 |
| P-RN-120 | Definir os denominadores dos indicadores de progresso, incluindo etapas opcionais, documentos cancelados e retirados. | Encaminhada | DOC-02 | 402 |
| P-RN-121 | Definir os critérios completos de classificação das atividades originais, retrabalho e esforço total. | Encaminhada | DOC-02 | 402 |
| P-RN-122 | Definir as datas de referência específicas de cada indicador e os efeitos de registros posteriores à execução. | Encaminhada | DOC-02/06 | 402 |
| P-RN-123 | Definir as fórmulas de permanência, espera e execução, incluindo atividades sem início registrado e intervalos incompletos. | Parcialmente resolvida | PC-02.13; DOC-02 | 402 |
| P-RN-124 | Definir os critérios de análise conjunta para identificação de gargalos e tratamento de dados insuficientes. | Encaminhada | DOC-02 | 402 |
| P-RN-125 | Definir o tratamento de alterações nas fórmulas dos indicadores e a reprodução de resultados históricos calculados por versões anteriores. | Encaminhada | DOC-02/06 | 402 |
| P-RN-126 | Definir o formato institucional definitivo dos relatórios de produção oficial e seus campos obrigatórios. | Parcialmente resolvida | PC-05.29; DOC-02/10 | 402 |
| P-RN-127 | Formalizar os critérios completos de validade dos metadados dinâmicos e sua aplicação a diferentes projetos. | Parcialmente resolvida | PC-01.09–10, PC-01.12–13; DOC-02/06 | 442 |
| P-RN-129 | Formalizar a unidade de integridade e a admissibilidade de sucesso parcial para cada modalidade de operação em lote. | Parcialmente resolvida | PC-02.18; PC-04.22; PC-05.24; PC-06.08; DOC-05/11 | 442 |
| P-RN-133 | Definir os procedimentos de tratamento de inconsistências históricas identificadas em registros anteriores. | Parcialmente resolvida | PC-03.14; PC-04.20; PC-05.18; PC-06.10; DOC-05/12 | 443 |
| P-RN-134 | Definir os critérios institucionais de preservação e eventual migração dos dados anteriores, após inventário e avaliação de qualidade. | Encaminhada | DOC-12/13/14 | 443 |

### 09.2. Pontos de controle de coerência

As sobreposições devem preservar as regras, segundo CF-02. A matriz mínima de dependências e transições está em §07.2. As condições anteriores de produção integral e uma única confirmação diária devem ser lidas com as exceções e complementações PC-05 e EF. O ano tem quatro dígitos, código setorial largura variável; o exemplo de 13 caracteres não é comprimento global obrigatório. A eventual reutilização de códigos históricos é vedada pela EF-02. O histórico de resultados anteriores permanece preservado, mesmo quando relatórios oficiais mostram exclusivamente resultados atualizados. A regra de retirada física não implica conclusão operacional.

### 09.3. Conferência documental ainda necessária

O texto-base das 400 regras foi recuperado e confrontado com as 400 aprovações. O registro P-RN e a indexação dos atos complementares foram reconstruídos para conferência. Não foi concluída a revisão semântica individual de todos os vínculos, nem a transcrição de matrizes originais cujos valores não aparecem integralmente na camada textual. Esta versão não certifica ausência de conflitos normativos.

## Anexo C — Referências de decisões substituídas ou rejeitadas

| Origem | Entendimento anterior | Definição vigente |
|---|---|---|
| 06.12 | Reexecução de atividades afetadas conforme dependências | Retrabalho exclusivamente na etapa imediatamente anterior; sem retorno em cadeia automático. |
| 07.09 | Anexos comprobatórios opcionais | Não armazenar comprovantes; registro mantido externamente via e-mail. |
| 14.01 | Preservar/evoluir código do Design System | Reconstrução desde o início, preservando fundamentos. |
| 01.08 / 15.01 | Avaliar reaproveitamento do código existente | Reconstrução integral de frontend/backend; preservar histórico e avaliar dados. |
| 14.02 | SROD XS como nome abrangente | Design System SROD. |
| 02.01 / 15.12 | UUID como sugestão de ID interno | IDs operacionais numéricos sequenciais; ID técnico Auth separado. |
| 15.10 / 16.43 | Prisma como recomendação de acesso | Supabase JS e SQL/RPC para operações críticas. |
| 11.22 / 15.38 | Tecnologia de tempo real em aberto | SSE com HTTP e tratamento da duração/reconexão na Vercel. |
| 15.46–15.47 | Hospedagem a definir; Docker proposto | Vercel; Docker para desenvolvimento/testes e usos compatíveis. |
| 12 / 17 | Produção confundida com atividades/conclusão | Produção oficial independente, com snapshot e data de referência. |
| 07.14 / 17.21 | Devolver regularmente caixa concluída | Exigir também produção confirmada; preservar exceções antecipadas. |
| 12.19 / 17.11–17.13 | Páginas complementares quando disponíveis | Obrigatoriedade de quantitativo válido na produção, por documento; imagens/páginas mesma unidade. |
| 16.04 / 16.47 | Três formatos oficiais propostos | Markdown único oficial; Word/PDF auxiliares da entrega v0.2. |

As três primeiras linhas registram propostas expressamente rejeitadas. Outras linhas registram alternativas substituídas ou complementadas, não novas rejeições contabilizadas.

## Complementações funcionais posteriores

Consultar DOC-02 §§08–10 e DOC-14 §09; Anexo D da edição anterior é registro histórico.
