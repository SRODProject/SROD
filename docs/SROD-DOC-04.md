# SROD-DOC-04 — Perfis e Permissões

**Versão:** 2.0 | **Data:** 18/12/2026 | **Situação:** reestruturação para aprovação; não substitui a edição oficial até aprovação expressa.

**Fonte:** SROD-DOC-04_v1.1.md. **Destino:** `docs/SROD-DOC-04.md`.

Autoridade por identidade, perfil, escopo, etapa e ação. PER-001–293 estáveis. Permissão não cria funcionalidade. Negar quando não verificável. As matrizes e condições específicas são vinculantes em conjunto.

Aplicar o conjunto DOC-00 a DOC-05 e DOC-14. IDs preservados; decisões posteriores expressas prevalecem no próprio escopo. Não inferir autorização, regra ou requisito a partir de associação editorial. Conflitos e pendências impeditivas devem ser resolvidos antes de implementar a parte afetada. As limitações anteriores permanecem (DOC-14 §12.2). Menções a emissões, auditorias e versões anteriores são históricas, não certificações desta reestruturação. Referências a seções suprimidas devem ser consultadas na versão-fonte identificada no cabeçalho.

## 3. Modelo normativo de autorização

1. Validar identidade e acesso habilitado (incluindo situação cadastral aplicável); distinguir executor físico sem credenciais de registrador autenticado.
2. Identificar ação e domínio; negar ações inexistentes, proibidas, indefinidas ou sem permissão verificável.
3. Validar escopo setorial, etapa individual quando aplicável e escopo administrativo independente; exigir ambos nos atos mistos. Não criar escopo autônomo por projeto/composição.
4. Validar admissibilidade da concessão por perfil e a autoridade da concessão. Negação individual aplicável prevalece sobre Permitir individual aplicável, que prevalece sobre Herdar padrão. Ausência de autorização efetiva implica negação.
5. Validar todas as dependências, atribuições, estados, elegibilidade e regras de negócio, inclusive concorrência/atomicidade conforme RN/RF. Confirmar no servidor; não confiar em interface, cache ou inscrição em eventos.
6. Auditar autoria e operação, preservar registros históricos; revogar acesso sem deslocar automaticamente materiais. Não criar privilégios temporários. Exceções de disponibilidade não são privilégios temporários.

Padrões administrativos não decorrem automaticamente do perfil Administrador. Um usuário exclusivamente administrativo não herda permissões operacionais; um usuário que acumula perfis não usa o privilégio de um domínio para substituir a autorização de outro.

### 3.1 Perfis e responsabilidades

| Perfil | Responsabilidade e limites |
|---|---|
| Colaborador (COL) | Executar etapas e cadastramento autorizado; assumir materiais elegíveis; consultar próprios registros e indicadores previstos. |
| Supervisor (SUP) | Acompanhar, atribuir, redistribuir, auxiliar e tratar exceções conforme permissões concretas; assistência não é assumir identidade alheia. |
| Servidor (SER) | Recebimento, conferência, divergências, custódia e devoluções; demais operações somente quando autorizadas. |
| Coordenação/Gerência (CG) | Perfil unificado, visão global consolidada; operações e detalhamentos individuais dependem de autorização efetiva. |
| Administrador (ADM) | Privilégios administrativos específicos globais ou setoriais; não concede automaticamente acesso operacional, aos indicadores ou ao banco de dados. |

Admite-se um perfil operacional, cumulável com o administrativo, ou acesso exclusivamente administrativo (DOC04:02.01). Não há hierarquia de herança entre perfis operacionais. Trabalhadores sem credenciais permanecem identificáveis como executores físicos; o registro assistido é realizado por Supervisor autenticado e autorizado. Cadastro, habilitação de acesso e situação cadastral são distintos; a desativação cadastral bloqueia autenticação e novas atividades, revoga sessões e preserva o histórico e as atribuições até tratamento autorizado.

### 3.2 Resolução de permissões

| Célula aplicável | Ajuste individual / condição | Resultado de autorização da ação |
|---|---|---|
| P | Herdar, condições satisfeitas | Padrão efetivo, sujeito a todas as validações. |
| P ou I | Permitir válido, concedente competente, condições satisfeitas | Autorização efetiva, sem ultrapassar escopo/etapa/regras. |
| I | Herdar ou ausência de concessão válida | Negar. |
| P ou I | Negar aplicável, ainda que exista Permitir sobreposto | Negar. |
| N | Qualquer tentativa de concessão ao perfil | Negar; concessão não admitida. |
| NA | Dimensão não aplicável, agrupador ou interface técnica | Não conceder nem executar como privilégio desse domínio. |
| Qualquer | Autorização indeterminada, acesso desabilitado, condição obrigatória ausente, operação proibida/indefinida | Negar. |

A decisão de permitir acima nunca substitui as condições normativas da operação. Ajustes por ação podem restringir setor e etapa quando aplicável; a negação explícita prevalece inclusive sobre concessão específica sobreposta. A concessão é permanente até alteração/revogação; não existe modelo de privilégio temporário inicial. Impedir autoelevação, alteração direta dos próprios privilégios, concessão além da autoridade e perda da última conta habilitada com autoridade suficiente para administração e recuperação de acessos. Justificar e auditar alterações; mudanças de padrão exigem análise de impacto e confirmação expressa.

### 3.3 Escopos, ações próprias e operações cumulativas

M significa operação com dimensões administrativas e operacionais a distinguir. PER-001–005 e PER-167–170 admitem a autoridade operacional ou administrativa expressamente definida para a ação, no respectivo domínio; não exigem automaticamente acumular perfis. PER-056 e PER-063 exigem cumulativamente privilégios administrativo e operacional quando há efeitos sobre materiais existentes. A administração isolada de uma configuração sem efeito operacional não concede acesso aos materiais. Ações próprias H são limitadas à identidade habilitada e aos dados/funcionalidades previstos; não são privilégios administrativos. PER-280 preserva a consulta própria prevista em AUD-08, separada de PER-005. Os próprios indicadores/histórico previstos para trabalhador habilitado (14.02/15.02) não conferem consulta a terceiros nem acesso automático ao módulo operacional por ser Administrador; quando a pessoa também é trabalhador, a condição pessoal e os dados efetivamente aplicáveis são validados separadamente.

PER-108, PER-109 e PER-283 são condições cumulativas, não autorizações isoladas de operação. Famílias de relatório e catálogo sem ação concreta são agrupadores de rastreabilidade, não privilégios concedíveis. Os quatro registros de interface técnica PER-220–223 não são privilégios do aplicativo; dependem de autorização técnica própria e procedimentos nos DOC-11/12. Nenhuma concessão administrativa implica acesso direto à infraestrutura ou ao banco.

## 4. Condições vinculantes

### 4.2 PC-02.11 — atribuição regular (Estrutura pp. 521–522; aprovação p. 532, A)

Caixa disponível para atividade; setor autorizado; etapa autorizada; permissão efetiva para assumir; ausência de outra atribuição ativa incompatível; ausência de outra caixa regular ativa; ausência de condição terminal incompatível; impedimentos compatíveis com finalidade. Pendências podem permitir atribuição específica de correção/retomada.

### 4.3 PC-03.01 — transições (Estrutura pp. 541–542; aprovação p. 567, A)

| Origem | Ação | Resultado |
|---|---|---|
| AGUARDANDO | Iniciar | EM EXECUÇÃO |
| AGUARDANDO | Concluir diretamente | CONCLUÍDO |
| EM EXECUÇÃO | Interromper | INTERROMPIDO |
| EM EXECUÇÃO | Concluir | CONCLUÍDO |
| INTERROMPIDO | Retomar | EM EXECUÇÃO |
| CONCLUÍDO | Reprovar mediante avaliação autorizada | REPROVADO |
| REPROVADO | Executar correção | Preservar reprovação e registrar tentativa |
| REPROVADO | Aceitar correção em nova avaliação | Nova conclusão válida, preservando histórico |

PC-03.02 exige retomada antes de concluir atividade interrompida. PC-03.28 exige aceitação; não editar status livremente. P-RN-041 preservada: não autorizar retorno distante.

### 4.4 PC-03.15 — retirada temporária (Estrutura pp. 547–548; aprovação pp. 568–569, A)

Confirmação autorizada e: documento fisicamente disponível sob custódia; localização e atribuição conhecidas; ausência de atribuições/atividades simultâneas incompatíveis; responsabilidade individual registrada; impedimento correspondente na caixa original. Preservar progresso. Retorno físico encerra/ajusta atribuição incompatível; não regride atividades válidas.

## 5. Catálogo integrado de permissões

Os IDs PER-001–279 anteriores são preservados; PER-280–283 individualizam definições expressamente aprovadas (AUD-08, RN-312/05.10/13.07 e 15.09/10), sem novo ato de conteúdo. A coluna domínio classifica editorialmente a ação. As matrizes dos §§6–7 completam cada entrada com distribuição por perfil e admissibilidade de concessão. P = padrão; I = individual admitida, sem ativação automática; N = não admitida; NA = não aplicável, conforme §3.2. Origem H = histórica; D = derivação editorial; C = complementação aprovada; D+C combina fontes. Nenhuma linha classificada N, NA ou condicional autoriza execução fora de seus limites.

Escopos: S = setor autorizado; E = setor e etapa autorizada; G = global consolidado; A = administrativo global/setorial conforme privilégio; AG = administrativo global; H = própria identidade/trabalhador habilitado; M = domínios operacional e administrativo conforme §3.3; T = autorização técnica externa. Ação/descrição, escopo, condições, distribuição e referências formam conjuntamente a especificação. Os RF relacionados foram selecionados pela ação ou condição descrita na fonte; as referências de origem/consulta preservam a trilha e são contextuais quando não constituírem condição direta. As referências abreviadas a decisões de blocos 01–16 nesta tabela são DOC04, salvo qualificação histórica ou outro namespace expressamente indicado.

| ID | Domínio | Ação / descrição | Escopo | Condições específicas | RF relacionado / base direta |
|---|---|---|---|---|---|
| PER-001 | Trabalhadores | Cadastrar trabalhador | M | Supervisor ou administrador especificamente autorizado, cadastro sem credenciais. | RF-067 |
| PER-002 | Trabalhadores | Alterar cadastro de trabalhador | M | Autoridade conforme AUD-08; preservar histórico. | RF-067 |
| PER-003 | Trabalhadores | Desativar cadastro de trabalhador | M | Autoridade conforme AUD-08; bloquear acesso, revogar sessões e preservar atribuições. | RF-067 |
| PER-004 | Trabalhadores | Reativar cadastro de trabalhador | M | Autoridade conforme AUD-08; reativação cadastral não reativa credenciais automaticamente. | RF-067 |
| PER-005 | Trabalhadores | Consultar cadastro de trabalhador | M | Consulta administrativa de cadastro: P SUP; I SER/CG; N COL; ADM mediante privilégio específico. Consulta dos próprios dados previstos é distinta (PER-280); não expor dados de terceiros; mínimo necessário. | RF-067 |
| PER-006 | Contas e sessões | Criar conta | A | Sem autocadastro; revisão antes da reativação; proteger última conta; auditar. | RF-067, RF-093 |
| PER-007 | Contas e sessões | Habilitar acesso | A | Sem autocadastro; revisão antes da reativação; proteger última conta; auditar. | RF-067, RF-093 |
| PER-008 | Contas e sessões | Desabilitar acesso | A | Sem autocadastro; revisão antes da reativação; proteger última conta; auditar. | RF-067, RF-093 |
| PER-009 | Contas e sessões | Reativar acesso | A | Sem autocadastro; revisão antes da reativação; proteger última conta; auditar. | RF-067, RF-093 |
| PER-010 | Contas e sessões | Recuperar credenciais administrativamente | A | Identidade comprovada, meio seguro temporário e limitado; não revelar senha existente; revogar sessões anteriores. | RF-093 |
| PER-011 | Contas e sessões | Revogar sessão de terceiro | A | Escopo e informação mínima; sessão não encerra atribuição por si. | RF-093 |
| PER-012 | Contas e sessões | Consultar sessão de terceiro | A | Escopo e informação mínima; sessão não encerra atribuição por si. | RF-093 |
| PER-013 | Privilégios | Conceder privilégio | A | Autoridade granular; justificativa e auditoria; sem autoelevação; último responsável protegido; padrão exige impacto e confirmação. | RF-068, RF-069 |
| PER-014 | Privilégios | Alterar privilégio | A | Autoridade granular; justificativa e auditoria; sem autoelevação; último responsável protegido; padrão exige impacto e confirmação. | RF-068, RF-069 |
| PER-015 | Privilégios | Revogar privilégio | A | Autoridade granular; justificativa e auditoria; sem autoelevação; último responsável protegido; padrão exige impacto e confirmação. | RF-068, RF-069 |
| PER-016 | Privilégios | Delegar autoridade de concessão | A | Autoridade granular; justificativa e auditoria; sem autoelevação; último responsável protegido; padrão exige impacto e confirmação. | RF-068, RF-069 |
| PER-017 | Privilégios | Alterar padrão de perfil | A | Autoridade granular; justificativa e auditoria; sem autoelevação; último responsável protegido; padrão exige impacto e confirmação. | RF-068, RF-069 |
| PER-018 | Privilégios | Atribuir perfil operacional | A | Autoridade específica por privilégio e escopo; sem autoalteração; tratar incompatibilidades. | RF-066, RF-068, RF-069 |
| PER-019 | Privilégios | Atribuir perfil Administrador | A | Autoridade específica por privilégio e escopo; sem autoalteração; tratar incompatibilidades. | RF-066, RF-068, RF-069 |
| PER-020 | Privilégios | Alterar escopo operacional | A | Autoridade específica por privilégio e escopo; sem autoalteração; tratar incompatibilidades. | RF-068, RF-069 |
| PER-021 | Privilégios | Alterar escopo administrativo | A | Autoridade específica por privilégio e escopo; sem autoalteração; tratar incompatibilidades. | RF-068, RF-069 |
| PER-022 | Privilégios | Alterar autorização de etapa | A | Autoridade específica por privilégio e escopo; sem autoalteração; tratar incompatibilidades. | RF-068, RF-069 |
| PER-023 | Configuração institucional | Consultar cliente | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-024 | Configuração institucional | Cadastrar cliente | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-025 | Configuração institucional | Alterar cliente | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-026 | Configuração institucional | Desativar cliente | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-027 | Configuração institucional | Reativar cliente | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-028 | Configuração institucional | Excluir cliente | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-029 | Configuração institucional | Consultar setor | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-030 | Configuração institucional | Cadastrar setor | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-031 | Configuração institucional | Alterar setor | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-032 | Configuração institucional | Desativar setor | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-033 | Configuração institucional | Reativar setor | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-034 | Configuração institucional | Excluir setor | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-035 | Configuração institucional | Consultar projeto | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-036 | Configuração institucional | Cadastrar projeto | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-037 | Configuração institucional | Alterar projeto | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-038 | Configuração institucional | Desativar projeto | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-039 | Configuração institucional | Reativar projeto | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-040 | Configuração institucional | Excluir projeto | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-041 | Configuração institucional | Consultar composição | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-042 | Configuração institucional | Cadastrar composição | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-043 | Configuração institucional | Alterar composição | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-044 | Configuração institucional | Desativar composição | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-045 | Configuração institucional | Reativar composição | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-046 | Configuração institucional | Excluir composição | A | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-001, RF-091 |
| PER-047 | Configuração institucional | Consultar etapa do catálogo central | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-011, RF-091 |
| PER-048 | Configuração institucional | Cadastrar etapa do catálogo central | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-011, RF-091 |
| PER-049 | Configuração institucional | Alterar etapa do catálogo central | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-011, RF-091 |
| PER-050 | Configuração institucional | Desativar etapa do catálogo central | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-011, RF-091 |
| PER-051 | Configuração institucional | Reativar etapa do catálogo central | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-011, RF-091 |
| PER-052 | Configuração institucional | Excluir etapa do catálogo central | AG | Ação somente se admitida para a entidade; dependências, histórico, códigos e exclusão protegidos; autorização global quando AG. | RF-011, RF-091 |
| PER-053 | Configuração institucional | Consultar fluxo setorial | A | Setor aplicável, dependências e versão preservada. | RF-010, RF-012 |
| PER-054 | Configuração institucional | Configurar fluxo setorial | A | Setor aplicável, dependências e versão preservada. | RF-010, RF-012 |
| PER-055 | Configuração institucional | Publicar versão de fluxo | A | Setor aplicável, dependências e versão preservada. | RF-012 |
| PER-056 | Configuração institucional | Migrar materiais entre versões de fluxo | M | Exige cumulativamente privilégio administrativo e autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10; validar compatibilidade e preservação. | RF-012 |
| PER-057 | Configuração institucional | Consultar configuração de metadados | A | Projeto dentro do setor autorizado; versão e validação; não regenerar automaticamente. | RF-087 |
| PER-058 | Configuração institucional | Configurar metadados | A | Projeto dentro do setor autorizado; versão e validação; não regenerar automaticamente. | RF-087 |
| PER-059 | Configuração institucional | Publicar versão de metadados | A | Projeto dentro do setor autorizado; versão e validação; não regenerar automaticamente. | RF-087 |
| PER-060 | Configuração institucional | Consultar regra de geração | A | Projeto dentro do setor autorizado; versão e validação; não regenerar automaticamente. | RF-008 |
| PER-061 | Configuração institucional | Configurar regra de geração | A | Projeto dentro do setor autorizado; versão e validação; não regenerar automaticamente. | RF-008 |
| PER-062 | Configuração institucional | Publicar versão de regra de geração | A | Projeto dentro do setor autorizado; versão e validação; não regenerar automaticamente. | RF-008 |
| PER-063 | Configuração institucional | Corrigir configuração estrutural excepcional | M | Analisar dependências; exigir privilégio administrativo específico e, se afetar materiais, autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10. | RF-001, RF-009, RF-012, RF-091 |
| PER-064 | Configuração institucional | Consultar catálogo auxiliar | A | Instanciar por catálogo e ação normativamente prevista; abrangência aplicável; família não constitui autorização genérica. Agrupador de rastreabilidade; não conceder ou executar diretamente. | DOC04:05.10; agrupador não executável |
| PER-065 | Configuração institucional | Administrar catálogo auxiliar por ação | A | Instanciar por catálogo e ação normativamente prevista; abrangência aplicável; família não constitui autorização genérica. Agrupador de rastreabilidade; não conceder ou executar diretamente. | DOC04:05.10; agrupador não executável |
| PER-066 | Remessas e cadastro | Consultar remessas | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. | RF-038, RF-040, RF-042 |
| PER-067 | Remessas e cadastro | Registrar recebimento | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. | RF-038 |
| PER-068 | Remessas e cadastro | Registrar conferência | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. Conferência de materiais não equivale a confirmar devolução; aplicar autorizações específicas da operação logística. | RF-040, RF-041 |
| PER-069 | Remessas e cadastro | Resolver divergências | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. | RF-041 |
| PER-070 | Remessas e cadastro | Encerrar cadastramento da remessa | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. Preservar PC-04.09 e RF-042: conferência e tratamento formal, inclusive aguardando esclarecimento quando permitido; não exigir solução definitiva por mera conveniência. | RF-042 |
| PER-071 | Remessas e cadastro | Registrar devolução regular | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. | RF-046 |
| PER-072 | Remessas e cadastro | Registrar retirada antecipada | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. | RF-047 |
| PER-073 | Remessas e cadastro | Encerrar remessa definitivamente | S | Aplicar condições próprias da operação e autorização efetiva; classificação histórica preservada no §4.1; traço classificado N somente por AUD-03. | RF-049 |
| PER-074 | Remessas e cadastro | Cadastrar remessa | S | Distribuição derivada do recebimento. | RF-038 |
| PER-075 | Remessas e cadastro | Registrar recebimento complementar | S | Distribuição derivada do recebimento. | RF-038 |
| PER-076 | Remessas e cadastro | Registrar divergência | S | P nos quatro perfis; atividade de origem autorizada. | RF-041 |
| PER-077 | Remessas e cadastro | Analisar divergência | S | Distribuição histórica de resolução; não presumir concessão COL. | RF-041 |
| PER-078 | Remessas e cadastro | Esclarecer divergência | S | Distribuição histórica de resolução; não presumir concessão COL. | RF-041 |
| PER-079 | Remessas e cadastro | Reabrir divergência | S | Distribuição histórica de resolução; não presumir concessão COL. | RF-041 |
| PER-080 | Remessas e cadastro | Disponibilizar material para cadastramento | S | Material apto, respeitar condições de recebimento. | RF-039 |
| PER-081 | Remessas e cadastro | Cadastrar caixa | E | Etapa de Cadastramento, condições de identidade, integridade e encerramento próprias. | RF-004, RF-013 |
| PER-082 | Remessas e cadastro | Cadastrar documento | E | Etapa de Cadastramento, condições de identidade, integridade e encerramento próprias. | RF-006, RF-013 |
| PER-083 | Remessas e cadastro | Alterar numeração de caixa | E | Etapa de Cadastramento, condições de identidade, integridade e encerramento próprias. | RF-005 |
| PER-084 | Remessas e cadastro | Alterar composição permitida | E | Etapa de Cadastramento, condições de identidade, integridade e encerramento próprias. | RF-005 |
| PER-085 | Remessas e cadastro | Editar metadados | E | Etapa de Cadastramento, condições de identidade, integridade e encerramento próprias. | RF-009, RF-087 |
| PER-086 | Remessas e cadastro | Encerrar cadastro da caixa | E | Etapa de Cadastramento, condições de identidade, integridade e encerramento próprias. | RF-013 |
| PER-087 | Remessas e cadastro | Reabrir cadastro de caixa | S | COL expressamente não conceder; dependências e autorização aplicáveis. | RF-013 |
| PER-088 | Remessas e cadastro | Reabrir cadastro de remessa | S | COL expressamente não conceder; dependências e autorização aplicáveis. | RF-042 |
| PER-089 | Remessas e cadastro | Corrigir remessa ordinariamente | S | Somente campos compatíveis com regras de negócio. | RF-038, RF-040 |
| PER-090 | Remessas e cadastro | Corrigir cadastro excepcionalmente | S | Concessão individual e permissões de cancelamento/cadastro quando aplicáveis; sem editar etiqueta diretamente. | RF-009 |
| PER-091 | Remessas e cadastro | Substituir registro por correção de etiqueta | S | Concessão individual e permissões de cancelamento/cadastro quando aplicáveis; sem editar etiqueta diretamente. Substituição cadastral não é nova entrada física (RF-009); impedir dupla contabilização e preservar identidade histórica, atividades aproveitáveis e custódia conforme normas vigentes. | RF-009 |
| PER-092 | Remessas e cadastro | Regenerar ID GPE Interno | S | Regras de geração, operação autorizada e condições próprias; sem edição direta. | RF-008, RF-009 |
| PER-093 | Remessas e cadastro | Regenerar nomenclatura PDF | S | Regras de geração, operação autorizada e condições próprias; sem edição direta. | RF-008, RF-009 |
| PER-094 | Atribuição e assistência | Consultar caixas | S | Consulta não equivale a atribuição. Não exceder escopo nem expor registros restritos. | RF-014, RF-095, RF-096 |
| PER-095 | Atribuição e assistência | Consultar documentos | S | Consulta não equivale a atribuição. Não exceder escopo nem expor registros restritos. | RF-095, RF-096 |
| PER-096 | Atribuição e assistência | Assumir caixa | E | Oito condições PC-02.11, exclusividade regular. | RF-014 |
| PER-097 | Atribuição e assistência | Atribuir caixa a terceiro | E | Validar executor elegível e escopo/etapa; não abandonar ou movimentar material automaticamente. | RF-015 |
| PER-098 | Atribuição e assistência | Redistribuir atribuição de caixa | E | Validar executor elegível e escopo/etapa; não abandonar ou movimentar material automaticamente. | RF-015 |
| PER-099 | Atribuição e assistência | Liberar atribuição de terceiro | E | Validar executor elegível e escopo/etapa; não abandonar ou movimentar material automaticamente. | RF-015 |
| PER-100 | Atribuição e assistência | Liberar atribuição própria | E | P condicionado à autorização efetiva para assumir e às condições de liberação; não amplia assunção. | RF-015 |
| PER-101 | Atribuição e assistência | Registrar execução assistida | E | Assistência: P SUP, N demais; cadastramento, execução, interrupção, retomada, conclusão, correção e encaminhamento ordinário, com autorizações cumulativas; excluir atos administrativos, produção, decisões excepcionais e confirmações logísticas privativas. Registrar executor e registrador, justificar por contexto. A habilitação do executor físico não exige credencial; exigir sua elegibilidade e autorização operacional aplicável, distinta do acesso de autenticação. Não simular identidade; registrar responsável efetivo. | RF-018, RF-062, RF-070 |
| PER-102 | Atividades e CQ | Iniciar atividade própria | E | Atribuição válida e transição admitida; não concluir interrompida diretamente. | RF-016, RF-021 |
| PER-103 | Atividades e CQ | Concluir atividade própria | E | Atribuição válida e transição admitida; não concluir interrompida diretamente. | RF-016, RF-021 |
| PER-104 | Atividades e CQ | Interromper atividade própria | E | Atribuição válida e transição admitida; não concluir interrompida diretamente. Motivo catalogado, observação quando exigida e nunca justificativas pessoais sensíveis; encaminhamento à pendência mediante confirmação física quando aplicável (RN-152–155). | RF-016, RF-021, RF-036 |
| PER-105 | Atividades e CQ | Retomar atividade própria | E | Atribuição válida e transição admitida; não concluir interrompida diretamente. Retomada autorizada antes de concluir atividade interrompida, preservando intervalos, identidade e progresso; não elimina outros impedimentos (RN-156–158; PC-03.02). | RF-016, RF-021, RF-037 |
| PER-106 | Atividades e CQ | Concluir atividades em lote | E | Permissão independente; autorização de execução, etapa e atribuição; preservar regras de lote. | RF-017 |
| PER-107 | Atividades e CQ | Encaminhar caixa | E | Condições de encaminhamento; transferência indivisível. Inclui encaminhamento operacional às pendências apenas nas hipóteses previstas, com o motivo e a confirmação física pertinentes (RF-019/028/034/036/037); não substitui a autorização concreta de interrupção, reprovação ou regularização. | RF-019, RF-028, RF-034, RF-036, RF-037, RF-096 |
| PER-108 | Atividades e CQ | Intervir em atividade de terceiro | E | Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação. | RF-015, RF-036, RF-037 |
| PER-109 | Atividades e CQ | Executar CQ | E | Autorização etapa CQ e ação concreta; não substitui iniciar/concluir/reprovar. Autorização contextual cumulativa de CQ; exigir a PER concreta e a autorização individual da etapa; não é operação isolada que conclui CQ. | RF-016, RF-033, RF-035 |
| PER-110 | Atividades e CQ | Reprovar documento individualmente | E | Avaliação autorizada; correção não apaga reprovação; aceitação em nova avaliação; etapa aplicável. Modalidade individual; lote exige PER-258. | RF-033 |
| PER-111 | Atividades e CQ | Registrar correção | E | Avaliação autorizada; correção não apaga reprovação; aceitação em nova avaliação; etapa aplicável. | RF-030, RF-034, RF-035 |
| PER-112 | Atividades e CQ | Registrar retrabalho | E | Avaliação autorizada; correção não apaga reprovação; aceitação em nova avaliação; etapa aplicável. | RF-030, RF-034, RF-035 |
| PER-113 | Atividades e CQ | Aceitar correção | E | Avaliação autorizada; correção não apaga reprovação; aceitação em nova avaliação; etapa aplicável. | RF-035 |
| PER-114 | Atividades e CQ | Encaminhar retrabalho de terceiro | E | Gestão de terceiro, não reexecução em cadeia. | RF-015, RF-034, RF-035 |
| PER-115 | Atividades e CQ | Redistribuir retrabalho de terceiro | E | Gestão de terceiro, não reexecução em cadeia. | RF-015, RF-034, RF-035 |
| PER-116 | Atividades e CQ | Regularizar registro de atividade excepcionalmente | E | Justificativa, auditoria, hipóteses normativas; sem edição livre de status. | RF-075, RF-091 |
| PER-117 | Condições especiais | Atribuir urgência | S | Selo não implica retirada física. | RF-023, RF-027 |
| PER-118 | Condições especiais | Remover urgência | S | Selo não implica retirada física. | RF-023, RF-027 |
| PER-119 | Condições especiais | Retirar temporariamente documento urgente | E | Cinco condições PC-03.15 e confirmação autorizada. | RF-027 |
| PER-120 | Condições especiais | Assumir documento urgente | E | Etapa e atribuição individual, preservação do progresso. | RF-027, RF-031 |
| PER-121 | Condições especiais | Encaminhar documento urgente individualmente | E | Etapa e atribuição individual, preservação do progresso. | RF-027, RF-031 |
| PER-122 | Condições especiais | Atribuir documento urgente a terceiro | E | Distribuição 07.03; responsabilidade individual. | RF-027, RF-031 |
| PER-123 | Condições especiais | Registrar retorno físico de urgente | S | Confirmar retorno físico; tratar atribuição incompatível; não presumir retorno pela conclusão. | RF-029 |
| PER-124 | Condições especiais | Registrar pendência | S | Registrar causa e contexto válido. | RF-023, RF-037 |
| PER-125 | Condições especiais | Resolver pendência | S | Respeitar autoridade exigida pelo tipo de impedimento; cumulatividade 09.12. Impedimento por ausência física exige retorno confirmado ou retirada definitiva formalizada (PER-123/134), nunca simples edição de selo; reprovação somente após aceitação da correção (PER-113). | RF-023, RF-037 |
| PER-126 | Condições especiais | Cancelar documento | S | Permissões distintas, justificativa e regras de cancelamento/reversão; custódia e produção independentes. | RF-025 |
| PER-127 | Condições especiais | Cancelar caixa | S | Permissões distintas, justificativa e regras de cancelamento/reversão; custódia e produção independentes. | RF-025 |
| PER-128 | Condições especiais | Reverter cancelamento de documento | S | Permissões distintas, justificativa e regras de cancelamento/reversão; custódia e produção independentes. | RF-026 |
| PER-129 | Condições especiais | Reverter cancelamento de caixa | S | Permissões distintas, justificativa e regras de cancelamento/reversão; custódia e produção independentes. | RF-026 |
| PER-130 | Custódia | Transferir documento definitivamente | S | Compatibilidade institucional e normativa, preservar etiqueta e histórico. | RF-044 |
| PER-131 | Custódia | Consultar localização e custódia | S | Escopo autorizado; distinguir localização virtual e física. | RF-048, RF-095 |
| PER-132 | Custódia | Retirar antecipadamente caixa | S | Distribuição histórica, autorização por entidade e saída física confirmada. | RF-047 |
| PER-133 | Custódia | Retirar antecipadamente documento | S | Distribuição histórica, autorização por entidade e saída física confirmada. | RF-047 |
| PER-134 | Custódia | Retirar definitivamente urgente | S | Distribuição histórica, autorização por entidade e saída física confirmada. | RF-029, RF-047 |
| PER-135 | Custódia | Corrigir movimentação logística | S | Hipóteses normativamente admitidas, justificativa e auditoria; novo registro, não apagar saída. | RF-050 |
| PER-136 | Custódia | Regularizar devolução | S | Hipóteses normativamente admitidas, justificativa e auditoria; novo registro, não apagar saída. | RF-050 |
| PER-137 | Custódia | Regularizar retirada | S | Hipóteses normativamente admitidas, justificativa e auditoria; novo registro, não apagar saída. | RF-050 |
| PER-138 | Custódia | Reabrir remessa encerrada | S | Hipóteses normativamente admitidas, justificativa e auditoria; novo registro, não apagar saída. | RF-050 |
| PER-139 | Custódia | Consultar registros de custódia | S | Somente localização/custódia e informações autorizadas; detalhe protegido depende de permissão própria. Distinguir saldo de origem de distribuição física atual conforme RF-048 e DOC-02 §10.6. | RF-048 |
| PER-140 | Custódia | Emitir registros de custódia | S | P SER; I SUP/CG; N COL (AUD-05). Exigir acesso efetivo aos registros e recortes autorizados; ação independente de consulta e de alteração. Não equivale a relatório analítico genérico; aplicar também a autorização de relatório quando cabível. | RF-048, RF-086, RF-102 |
| PER-141 | Custódia | Exportar registros de custódia | S | P SER; I SUP/CG; N COL (AUD-05). Exigir acesso efetivo aos registros e recortes autorizados; ação independente de consulta e de alteração. Não equivale a relatório analítico genérico; aplicar também a autorização de relatório quando cabível. | RF-048, RF-086, RF-102 |
| PER-142 | Custódia | Preparar devolução | S | Não presumir confirmação/estorno por autorização de consulta ou correção; delimitar com permissões históricas. | RF-045 |
| PER-143 | Custódia | Estornar saída logística | S | Não presumir confirmação/estorno por autorização de consulta ou correção; delimitar com permissões históricas. | RF-050 |
| PER-144 | Custódia | Registrar nova entrada após saída real | S | Não presumir confirmação/estorno por autorização de consulta ou correção; delimitar com permissões históricas. | RF-050 |
| PER-145 | Produção oficial | Consultar caixas elegíveis para produção | S | Setor, data, seleção manual, elegibilidade; reserva e revalidação normativas; COL excluído pela RN-226. | RF-051 |
| PER-146 | Produção oficial | Criar produção diária | S | Setor, data, seleção manual, elegibilidade; reserva e revalidação normativas; COL excluído pela RN-226. | RF-052 |
| PER-147 | Produção oficial | Incluir caixa na produção | S | Setor, data, seleção manual, elegibilidade; reserva e revalidação normativas; COL excluído pela RN-226. | RF-052, RF-055 |
| PER-148 | Produção oficial | Remover caixa da produção | S | Setor, data, seleção manual, elegibilidade; reserva e revalidação normativas; COL excluído pela RN-226. | RF-052, RF-055 |
| PER-149 | Produção oficial | Alterar data de produção em elaboração | S | Setor, data, seleção manual, elegibilidade; reserva e revalidação normativas; COL excluído pela RN-226. Livre escolha da data de referência, inclusive futura ou anterior ao CQ, sem justificativa apenas pela data, preservando autoria, data efetiva e instante real (RF-054). | RF-054 |
| PER-150 | Produção oficial | Confirmar produção | S | Concessão independente; revalidar, confirmar atomicamente, sem duplicação. Quando confirmar e fechar no mesmo ato, exigir PER-151 cumulativamente; não criar estado adicional. | RF-056 |
| PER-151 | Produção oficial | Fechar registro diário de produção | S | Exigir cumulativamente PER-150 e PER-151 no ato de confirmação que encerra elaboração; não criar estado ou ato independente não previsto. | RF-056 |
| PER-152 | Produção oficial | Retificar produção confirmada | S | Novo registro vinculado, justificativa e auditoria, sem reabrir original. | RF-058 |
| PER-153 | Produção oficial | Consultar produção oficial e histórico | S | Não abrange automaticamente auditoria nem exportação. | RF-059, RF-076, RF-085 |
| PER-154 | Produção oficial | Emitir registro oficial de produção | S | Níveis aprovados e dados autorizados, referência de emissão. | RF-085, RF-086 |
| PER-155 | Produção oficial | Exportar registro oficial de produção | S | Níveis aprovados e dados autorizados, referência de emissão. | RF-085, RF-086 |
| PER-156 | Produção oficial | Cancelar elaboração de produção | S | I SUP/SER/CG; N COL; cancelamento apenas nas hipóteses normativas, sem apagar histórico. | RF-055 |
| PER-157 | Produção oficial | Complementar produção confirmada | S | I SUP/SER/CG; N COL; complementar conforme regras vigentes, sem duplicidade. | RF-058 |
| PER-158 | Produção oficial | Estornar produção confirmada | S | I SUP/SER/CG; N COL; estorno conforme regras vigentes, preservar histórico. | RF-058 |
| PER-159 | Produção oficial | Liberar reserva administrativamente | S | I SUP/SER/CG; N COL; justificativa e auditoria; independente de remoção ordinária. | RF-055 |
| PER-160 | Produção oficial | Consultar situação de contabilização do material | S | Consulta operacional limitada aos materiais autorizados; não concede acesso ao módulo de produção. | RF-059 |
| PER-161 | Turnos e estação | Consultar catálogo de turnos | AG | Somente atos normativamente admitidos; proteger histórico e dependências. | RF-063 |
| PER-162 | Turnos e estação | Cadastrar turno global | AG | Somente atos normativamente admitidos; proteger histórico e dependências. | RF-063 |
| PER-163 | Turnos e estação | Alterar turno global | AG | Somente atos normativamente admitidos; proteger histórico e dependências. | RF-063 |
| PER-164 | Turnos e estação | Desativar turno global | AG | Somente atos normativamente admitidos; proteger histórico e dependências. | RF-063 |
| PER-165 | Turnos e estação | Reativar turno global | AG | Somente atos normativamente admitidos; proteger histórico e dependências. | RF-063 |
| PER-166 | Turnos e estação | Excluir turno global | AG | Somente atos normativamente admitidos; proteger histórico e dependências. | RF-063 |
| PER-167 | Turnos e estação | Configurar turno habitual | M | Escopo setorial ou administrativo aplicável; P SUP e I ADM; N demais. | RF-063 |
| PER-168 | Turnos e estação | Configurar disponibilidade semanal | M | Escopo setorial ou administrativo aplicável; P SUP e I ADM; N demais. | RF-063 |
| PER-169 | Turnos e estação | Flexibilizar disponibilidade individual | M | Escopo setorial ou administrativo aplicável; P SUP e I ADM; N demais. | RF-063 |
| PER-170 | Turnos e estação | Autorizar turno especial ou exceção por data/período | M | Exceção de disponibilidade não é privilégio temporário; P SUP, I ADM, N demais. | RF-063 |
| PER-171 | Turnos e estação | Consultar equipe programada | S | COL somente programação própria; visão de inativos não implica disponibilidade. Distinguir equipe programada, disponibilidade efetiva para atribuição, situação cadastral e conectividade; preservar programação histórica dos inativos. | RF-063 |
| PER-172 | Turnos e estação | Consultar própria programação | H | Trabalhador habilitado e contexto operacional aplicável, não assumir identidade alheia. | RF-063 |
| PER-173 | Turnos e estação | Acessar própria estação de trabalho | H | Trabalhador habilitado e contexto operacional aplicável, não assumir identidade alheia. | RF-062, RF-094 |
| PER-174 | Turnos e estação | Consultar conectividade da equipe | S | Informação mínima operacional, não sessões ou vigilância pessoal. Não inferir presença física, jornada, atividade pessoal ou produtividade (RN-279/280; RNF-016). | RF-065 |
| PER-175 | Notificações | Consultar próprias notificações | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-176 | Notificações | Marcar própria notificação lida/não lida | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-177 | Notificações | Marcar todas próprias como lidas | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-178 | Notificações | Arquivar própria notificação | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-179 | Notificações | Desarquivar própria notificação | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-180 | Notificações | Expandir agrupamento próprio | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-181 | Notificações | Configurar próprias preferências de notificação | H | Inerente ao usuário habilitado; administrador apenas próprios registros; conteúdo autorizado, retenção e obrigatoriedade preservadas. | RF-073 |
| PER-182 | Notificações | Consultar registros administrativos de entrega | A | Apenas configuração/rotina admitida, preservar histórico, destinatários e não duplicidade; retenção não é exclusão de auditoria. | RF-072, RF-073, RF-077 |
| PER-183 | Notificações | Consultar falhas de entrega | A | Apenas configuração/rotina admitida, preservar histórico, destinatários e não duplicidade; retenção não é exclusão de auditoria. Consulta técnica de falhas de entrega não é alteração de retenção; proteger conteúdo e diagnóstico. | RF-072, RF-073, RF-077 |
| PER-184 | Notificações | Reprocessar entrega | A | Apenas configuração/rotina admitida, preservar histórico, destinatários e não duplicidade; retenção não é exclusão de auditoria. Reprocessar somente o mesmo evento legítimo, com destinatário revalidado e sem duplicidade, sem criar novo acontecimento. | RF-072, RF-073, RF-077 |
| PER-185 | Notificações | Administrar configurações de notificações por ação | A | Apenas configuração/rotina admitida, preservar histórico, destinatários e não duplicidade; retenção não é exclusão de auditoria. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-072, RF-074 |
| PER-186 | Notificações | Administrar retenção de notificações | A | Apenas configuração/rotina admitida, preservar histórico, destinatários e não duplicidade; retenção não é exclusão de auditoria. Notificações nunca lidas nem arquivadas não expiram automaticamente inicialmente; 90 dias configuráveis desde primeira leitura/primeiro arquivamento, o que ocorrer primeiro, sem reiniciar; rotina autorizada não elimina histórico/auditoria (RNF-113–115; DOC02:03.09/10). | RF-074 |
| PER-187 | Indicadores e preferências | Acessar Dashboard | S | Apresentar exclusivamente dados autorizados. | RF-102 |
| PER-188 | Indicadores e preferências | Consultar próprios indicadores | H | Trabalhador habilitado; só indicadores aprovados aplicáveis. | RF-084 |
| PER-189 | Indicadores e preferências | Consultar indicadores consolidados setoriais | S | Escopo autorizado; sem novos indicadores. | RF-078, RF-079, RF-080, RF-081, RF-082, RF-083, RF-084, RF-102 |
| PER-190 | Indicadores e preferências | Consultar indicadores individuais de terceiros | S | Não expor competitivamente; finalidade autorizada e detalhe restrito. | RF-084 |
| PER-191 | Indicadores e preferências | Consultar indicadores gerenciais globais | G | CG: visão global consolidada; N aos demais perfis conforme AUD-16; não amplia acesso a registros individuais. | RF-078, RF-084, RF-094, RF-102 |
| PER-192 | Indicadores e preferências | Comparar nominalmente trabalhadores quando previsto | S | Catálogo vigente não prevê autorização para ranking/comparação competitiva; não executável enquanto não houver funcionalidade nominal expressamente prevista; mesmo uma concessão não autoriza operação ausente. Preservar a decisão condicional 14.06. Nenhuma comparação nominal fica habilitada por esta edição; a matriz I é apenas a admissibilidade condicional expressamente aprovada, sem autorização de execução. | RF-084 |
| PER-193 | Indicadores e preferências | Configurar metas coletivas | S | Metas exclusivamente coletivas e consultivas; sem alerta de desempenho. | RF-084 |
| PER-194 | Indicadores e preferências | Administrar configuração de indicadores por ação | A | Somente configurações admitidas, sem alteração livre de fórmula nem ampliação do catálogo. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-078 |
| PER-195 | Indicadores e preferências | Consultar relatório por categoria | S | Família não executável; instanciar por categoria oficial; autorização de consulta dos dados. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-085, RF-086, RF-102 |
| PER-196 | Indicadores e preferências | Gerar relatório por categoria | S | Família não executável; instanciar por categoria oficial; autorização de consulta dos dados. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-085, RF-086, RF-102 |
| PER-197 | Indicadores e preferências | Exportar indicador ou relatório por categoria | S | Família não executável; instanciar por categoria oficial; concessão individual, consulta efetiva. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-085, RF-086, RF-102 |
| PER-198 | Indicadores e preferências | Personalizar próprio Dashboard | H | Somente opções disponíveis/autorizadas; preferências não alteram regras nem acesso. Somente se houver autorização efetiva do Dashboard; preferências pessoais não concedem consulta operacional a administrador exclusivo. | RF-086, RF-102 |
| PER-199 | Indicadores e preferências | Configurar próprias preferências de aparência e movimento | H | Somente opções disponíveis/autorizadas; preferências não alteram regras nem acesso. | RF-097 |
| PER-200 | Indicadores e preferências | Configurar próprias preferências de consulta | H | Somente opções disponíveis/autorizadas; preferências não alteram regras nem acesso. | RF-098 |
| PER-201 | Indicadores e preferências | Restaurar próprias preferências | H | Somente opções disponíveis/autorizadas; preferências não alteram regras nem acesso. | RF-099 |
| PER-202 | Histórico e auditoria | Consultar histórico operacional | S | Somente registros autorizados; não confundir com auditoria. | RF-075 |
| PER-203 | Histórico e auditoria | Consultar próprio histórico de atividades | H | Proteger dados de terceiros. | RF-075 |
| PER-204 | Histórico e auditoria | Consultar histórico individual de terceiros | S | Escopo e finalidade autorizada. | RF-075 |
| PER-205 | Histórico e auditoria | Consultar auditoria operacional | S | Permissão distinta de histórico comum. | RF-076 |
| PER-206 | Histórico e auditoria | Consultar auditoria administrativa por categoria | A | Categorias e escopo; segurança independente. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-076 |
| PER-207 | Histórico e auditoria | Consultar auditoria de segurança | A | Categorias e escopo; segurança independente. | RF-076 |
| PER-208 | Histórico e auditoria | Exportar histórico operacional | S | I aos perfis autorizáveis na categoria; consulta efetiva, finalidade e escopo. Revalidar no download e auditar emissão quando aplicável (RN-370; RNF-090/096). | RF-075, RF-086 |
| PER-209 | Histórico e auditoria | Exportar histórico individual | S | I aos perfis autorizáveis na categoria; consulta efetiva, distinguir próprio de terceiros. Exigir PER-203 para próprio histórico ou PER-204 para terceiros, conforme recorte; N COL para acesso a histórico de terceiros não é contornável pela exportação. | RF-075, RF-086 |
| PER-210 | Histórico e auditoria | Exportar auditoria operacional | S | I SUP/SER/CG; consulta efetiva de auditoria, finalidade e escopo. | RF-076, RF-086 |
| PER-211 | Histórico e auditoria | Exportar auditoria administrativa | A | Permissões independentes, finalidade, escopo e categoria. Agrupador de rastreabilidade; não conceder ou executar diretamente. | RF-076, RF-086 |
| PER-212 | Histórico e auditoria | Exportar auditoria de segurança | A | Permissões independentes, finalidade, escopo e categoria. | RF-076, RF-086 |
| PER-213 | Segurança e técnica | Consultar incidente de segurança | A | Responsável designado e autorizado; contenção usa permissões das medidas concretas, não autorização irrestrita. | RNF-125; DOC03:07.04; DOC04:15.09/10 |
| PER-214 | Segurança e técnica | Investigar incidente de segurança | A | Responsável designado e autorizado; contenção usa permissões das medidas concretas, não autorização irrestrita. | RNF-125; DOC03:07.04; DOC04:15.09/10 |
| PER-215 | Segurança e técnica | Acompanhar incidente de segurança | A | Responsável designado e autorizado; contenção usa permissões das medidas concretas, não autorização irrestrita. Acompanhar e verificar encerramento conforme responsabilidade; contenção exige PER-283 e medidas concretas autorizadas. | RNF-125; DOC03:07.04; DOC04:15.09/10 |
| PER-216 | Segurança e técnica | Consultar saúde técnica | A | Privilégios técnicos de monitoramento independentes dos indicadores operacionais. | RNF-099–105; DOC03:07.04; DOC04:15.11 |
| PER-217 | Segurança e técnica | Consultar disponibilidade técnica | A | Privilégios técnicos de monitoramento independentes dos indicadores operacionais. | RNF-099–105; DOC03:07.04; DOC04:15.11 |
| PER-218 | Segurança e técnica | Consultar desempenho técnico | A | Privilégios técnicos de monitoramento independentes dos indicadores operacionais. | RNF-099–105; DOC03:07.04; DOC04:15.11 |
| PER-219 | Segurança e técnica | Consultar falhas técnicas | A | Privilégios técnicos de monitoramento independentes dos indicadores operacionais. | RNF-099–105; DOC03:07.04; DOC04:15.11 |
| PER-220 | Segurança e técnica | Executar manutenção por categoria | T | Autorização técnica externa específica; não concedida automaticamente por perfil; procedimentos DOC-11/12; famílias a detalhar. | RNF-106–110, RNF-121; DOC04:15.12/13 |
| PER-221 | Segurança e técnica | Executar recuperação por categoria | T | Autorização técnica externa específica; não concedida automaticamente por perfil; procedimentos DOC-11/12; famílias a detalhar. | RNF-106–110, RNF-121; DOC04:15.12/13 |
| PER-222 | Segurança e técnica | Acessar infraestrutura diretamente | T | Autorização técnica independente, não é permissão da aplicação; registros de interface documental. | RNF-010/030/105; DOC04:15.13 |
| PER-223 | Segurança e técnica | Acessar banco de dados diretamente | T | Autorização técnica independente, não é permissão da aplicação; registros de interface documental. | RNF-010/030/105; DOC04:15.13 |
| PER-224 | Relatórios e exportações | Consultar relatório de recebimentos | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-066; dados de recebimento autorizados. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-038, RF-040, RF-041, RF-081 |
| PER-225 | Relatórios e exportações | Gerar relatório de recebimentos | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-066; dados de recebimento autorizados. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-038, RF-040, RF-041, RF-081 |
| PER-226 | Relatórios e exportações | Exportar relatório de recebimentos | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-066; dados de recebimento autorizados. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-038, RF-040, RF-041, RF-081 |
| PER-227 | Relatórios e exportações | Consultar relatório de devoluções | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-066, PER-131 e PER-139, conforme conteúdo. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-045, RF-046, RF-047, RF-048, RF-081 |
| PER-228 | Relatórios e exportações | Gerar relatório de devoluções | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-066, PER-131 e PER-139, conforme conteúdo. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-045, RF-046, RF-047, RF-048, RF-081 |
| PER-229 | Relatórios e exportações | Exportar relatório de devoluções | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-066, PER-131 e PER-139, conforme conteúdo. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-045, RF-046, RF-047, RF-048, RF-081 |
| PER-230 | Relatórios e exportações | Consultar relatório de custódia | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-131 e PER-139, conforme conteúdo. Não criar categoria, indicador ou formato novo. Relatório analítico não permite emitir/exportar registros formais de custódia sem PER-140/141, conforme a ação e o conteúdo. | RF-086, RF-102, RF-048, RF-081 |
| PER-231 | Relatórios e exportações | Gerar relatório de custódia | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-131 e PER-139, conforme conteúdo. Não criar categoria, indicador ou formato novo. Relatório analítico não permite emitir/exportar registros formais de custódia sem PER-140/141, conforme a ação e o conteúdo. | RF-086, RF-102, RF-048, RF-081 |
| PER-232 | Relatórios e exportações | Exportar relatório de custódia | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-131 e PER-139, conforme conteúdo. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; PER-141 adicional quando exportar registro de custódia; AUD-05 não dispensa concessão específica de relatório. RN-370; RNF-096. Relatório analítico não permite emitir/exportar registros formais de custódia sem PER-140/141, conforme a ação e o conteúdo. | RF-086, RF-102, RF-048, RF-081 |
| PER-233 | Relatórios e exportações | Consultar relatório de andamento | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se consolidado setorial; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-020, RF-022, RF-080 |
| PER-234 | Relatórios e exportações | Gerar relatório de andamento | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se consolidado setorial; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-020, RF-022, RF-080 |
| PER-235 | Relatórios e exportações | Exportar relatório de andamento | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se consolidado setorial; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-020, RF-022, RF-080 |
| PER-236 | Relatórios e exportações | Consultar relatório de atividades | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-202; PER-203/204 se histórico individual; PER-188/189/190 se indicador. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-016, RF-075, RF-079, RF-084 |
| PER-237 | Relatórios e exportações | Gerar relatório de atividades | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-202; PER-203/204 se histórico individual; PER-188/189/190 se indicador. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-016, RF-075, RF-079, RF-084 |
| PER-238 | Relatórios e exportações | Exportar relatório de atividades | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-202; PER-203/204 se histórico individual; PER-188/189/190 se indicador. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-016, RF-075, RF-079, RF-084 |
| PER-239 | Relatórios e exportações | Consultar relatório de qualidade | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095/202; PER-188/189/190 conforme recorte analítico. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-033, RF-035, RF-082 |
| PER-240 | Relatórios e exportações | Gerar relatório de qualidade | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095/202; PER-188/189/190 conforme recorte analítico. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-033, RF-035, RF-082 |
| PER-241 | Relatórios e exportações | Exportar relatório de qualidade | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095/202; PER-188/189/190 conforme recorte analítico. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-033, RF-035, RF-082 |
| PER-242 | Relatórios e exportações | Consultar relatório de pendências | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se indicador consolidado; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-037, RF-061, RF-083 |
| PER-243 | Relatórios e exportações | Gerar relatório de pendências | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se indicador consolidado; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-037, RF-061, RF-083 |
| PER-244 | Relatórios e exportações | Exportar relatório de pendências | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se indicador consolidado; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-037, RF-061, RF-083 |
| PER-245 | Relatórios e exportações | Consultar relatório de urgências | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se indicador consolidado; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-027, RF-028, RF-029, RF-030, RF-031, RF-083 |
| PER-246 | Relatórios e exportações | Gerar relatório de urgências | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se indicador consolidado; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-027, RF-028, RF-029, RF-030, RF-031, RF-083 |
| PER-247 | Relatórios e exportações | Exportar relatório de urgências | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-094/095; PER-189 se indicador consolidado; PER-188/190 se individual. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. | RF-086, RF-102, RF-027, RF-028, RF-029, RF-030, RF-031, RF-083 |
| PER-248 | Relatórios e exportações | Consultar relatório de histórico | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-202; PER-203/204 se individual; PER-205 se auditoria operacional. Não inclui auditoria administrativa ou de segurança. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-075, RF-076 |
| PER-249 | Relatórios e exportações | Gerar relatório de histórico | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-202; PER-203/204 se individual; PER-205 se auditoria operacional. Não inclui auditoria administrativa ou de segurança. Não criar categoria, indicador ou formato novo. | RF-086, RF-102, RF-075, RF-076 |
| PER-250 | Relatórios e exportações | Exportar relatório de histórico | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-202; PER-203/204 se individual; PER-205 se auditoria operacional. Não inclui auditoria administrativa ou de segurança. Não criar categoria, indicador ou formato novo. Concessão individual independente, revalidar autorização na disponibilização, auditar; Exigir também PER-208/209/210, conforme conteúdo. RN-370; RNF-096. | RF-086, RF-102, RF-075, RF-076 |
| PER-251 | Relatórios e exportações | Consultar relatório de produção oficial | S | Filho de PER-195. Exigir consulta efetiva dos dados e recorte autorizado; PER-153; quatro níveis previstos em DOC02:05.01–05.07; dados autorizados. Não criar categoria, indicador ou formato novo. Para emissão/exportação oficial, exigir PER-154/155 conforme ação; resultado atualizado, anteriores apenas no histórico/auditoria autorizados (RF-085; RNF-097). | RF-086, RF-102, RF-085 |
| PER-252 | Relatórios e exportações | Gerar relatório de produção oficial | S | Filho de PER-196. Exigir consulta efetiva dos dados e recorte autorizado; PER-153; quatro níveis previstos em DOC02:05.01–05.07; dados autorizados. Não criar categoria, indicador ou formato novo. Exigir também PER-154 para emissão oficial; resultado atualizado, referência única, níveis autorizados. Para emissão/exportação oficial, exigir PER-154/155 conforme ação; resultado atualizado, anteriores apenas no histórico/auditoria autorizados (RF-085; RNF-097). | RF-086, RF-102, RF-085 |
| PER-253 | Relatórios e exportações | Exportar relatório de produção oficial | S | Filho de PER-197. Exigir consulta efetiva dos dados e recorte autorizado; PER-153; quatro níveis previstos em DOC02:05.01–05.07; dados autorizados. Não criar categoria, indicador ou formato novo. Exigir também PER-154 para emissão oficial e PER-155 para exportação oficial; resultado atualizado, referência única, níveis autorizados. Concessão individual independente, revalidar autorização na disponibilização, auditar; RN-370; RNF-096. Para emissão/exportação oficial, exigir PER-154/155 conforme ação; resultado atualizado, anteriores apenas no histórico/auditoria autorizados (RF-085; RNF-097). | RF-086, RF-102, RF-085 |
| PER-254 | Relatórios e exportações | Exportar indicadores próprios | H | Filho de PER-197; concessão individual e autorização efetiva de PER-188; limitar aos indicadores aprovados, sem rankings; auditar e revalidar disponibilização. Revalidar a autorização na disponibilização/download e auditar a exportação. | RF-084, RF-086 |
| PER-255 | Relatórios e exportações | Exportar indicadores consolidados setoriais | S | Filho de PER-197; concessão individual e autorização efetiva de PER-189; limitar aos indicadores aprovados, sem rankings; auditar e revalidar disponibilização. Revalidar a autorização na disponibilização/download e auditar a exportação. | RF-084, RF-086 |
| PER-256 | Relatórios e exportações | Exportar indicadores individuais de terceiros | S | Filho de PER-197; concessão individual e autorização efetiva de PER-190; limitar aos indicadores aprovados, sem rankings; auditar e revalidar disponibilização. Revalidar a autorização na disponibilização/download e auditar a exportação. | RF-084, RF-086 |
| PER-257 | Relatórios e exportações | Exportar indicadores gerenciais globais | G | Filho de PER-197; concessão individual e autorização efetiva de PER-191; limitar aos indicadores aprovados, sem rankings; auditar e revalidar disponibilização. Revalidar a autorização na disponibilização/download e auditar a exportação. | RF-084, RF-086 |
| PER-258 | Atividades e CQ | Reprovar documentos em lote | E | Autorização distinta de PER-110; mesma distribuição aprovada para reprovação em DOC04:08.07; exigir avaliação autorizada, etapa, elegibilidade e motivo/observação por documento. Motivo e observação comuns somente quando aplicáveis; individualizar resultados. Não permitir reprovação da caixa. | RF-033 |
| PER-259 | Catálogos auxiliares | Consultar catálogo de motivos de reprovação | A | Filho de PER-064; privilégio independente por catálogo e ação; escopo conforme natureza e contexto. Valores iniciais e procedimentos DOC-05/06; não alterar registros históricos nem autorizar exclusão indevida. | RF-033 |
| PER-260 | Catálogos auxiliares | Configurar catálogo de motivos de reprovação | A | Filho de PER-065; privilégio independente por catálogo e ação; escopo conforme natureza e contexto. Valores iniciais e procedimentos DOC-05/06; não alterar registros históricos nem autorizar exclusão indevida. Não autorizar exclusão, desativação ou outra modalidade de manutenção não especificada; individualizar essas ações, quando definidas pelos DOC-05/06, antes de habilitá-las. Não conceder privilégio genérico de administração. | RF-033 |
| PER-261 | Catálogos auxiliares | Consultar catálogo de motivos de interrupção | A | Filho de PER-064; privilégio independente por catálogo e ação; escopo conforme natureza e contexto. Valores iniciais e procedimentos DOC-05/06; não alterar registros históricos nem autorizar exclusão indevida. | RF-036 |
| PER-262 | Catálogos auxiliares | Configurar catálogo de motivos de interrupção | A | Filho de PER-065; privilégio independente por catálogo e ação; escopo conforme natureza e contexto. Valores iniciais e procedimentos DOC-05/06; não alterar registros históricos nem autorizar exclusão indevida. Não autorizar exclusão, desativação ou outra modalidade de manutenção não especificada; individualizar essas ações, quando definidas pelos DOC-05/06, antes de habilitá-las. Não conceder privilégio genérico de administração. | RF-036 |
| PER-263 | Catálogos auxiliares | Consultar catálogo de tipos e motivos de divergência | A | Filho de PER-064; privilégio independente por catálogo e ação; escopo conforme natureza e contexto. Valores iniciais e procedimentos DOC-05/06; não alterar registros históricos nem autorizar exclusão indevida. | RF-041 |
| PER-264 | Catálogos auxiliares | Configurar catálogo de tipos e motivos de divergência | A | Filho de PER-065; privilégio independente por catálogo e ação; escopo conforme natureza e contexto. Valores iniciais e procedimentos DOC-05/06; não alterar registros históricos nem autorizar exclusão indevida. Não autorizar exclusão, desativação ou outra modalidade de manutenção não especificada; individualizar essas ações, quando definidas pelos DOC-05/06, antes de habilitá-las. Não conceder privilégio genérico de administração. | RF-041 |
| PER-265 | Notificações | Consultar configurações de notificações | A | Filho de PER-185. Consulta administrativa; não consultar conteúdo pessoal de terceiros. O catálogo central de acontecimentos possui consulta específica (PER-281), independente desta configuração de notificações. | RF-072, RF-074 |
| PER-266 | Notificações | Alterar configurações admitidas de notificações | A | Filho de PER-185. Não alterar eventos, destinatários ou obrigatoriedade aprovados sem revisão normativa; não substituir PER-186. Não substitui PER-282 (configuração do catálogo de acontecimentos). | RF-072, RF-074 |
| PER-267 | Indicadores | Consultar configuração do catálogo de indicadores | A | Filho de PER-194. Consulta administrativa sem acesso automático aos valores operacionais. | RF-078 |
| PER-268 | Indicadores | Configurar metadados autorizados do catálogo de indicadores | A | Filho de PER-194. Preservar fórmulas e catálogo fechado; unidade, fonte e versão apenas nos limites aprovados; alteração normativa depende de aprovação. | RF-078 |
| PER-269 | Auditoria administrativa | Consultar auditoria administrativa de alterações de privilégios e escopos | A | Filho de PER-206; privilégio específico no escopo aplicável; restringir informação protegida. Exportação exige consulta efetiva e auditoria de emissão. Segurança independente (PER-207/212). | RF-076 |
| PER-270 | Auditoria administrativa | Exportar auditoria administrativa de alterações de privilégios e escopos | A | Filho de PER-211; privilégio específico no escopo aplicável; restringir informação protegida. Exportação exige consulta efetiva e auditoria de emissão. Segurança independente (PER-207/212). | RF-076 |
| PER-271 | Auditoria administrativa | Consultar auditoria administrativa de alterações de entidades e configurações | A | Filho de PER-206; privilégio específico no escopo aplicável; restringir informação protegida. Exportação exige consulta efetiva e auditoria de emissão. Segurança independente (PER-207/212). | RF-076 |
| PER-272 | Auditoria administrativa | Exportar auditoria administrativa de alterações de entidades e configurações | A | Filho de PER-211; privilégio específico no escopo aplicável; restringir informação protegida. Exportação exige consulta efetiva e auditoria de emissão. Segurança independente (PER-207/212). | RF-076 |
| PER-273 | Quantitativos de páginas | Registrar quantitativo de páginas na digitalização | E | Etapa Digitalização e atribuição válida; registrar por documento, sem contagem acumulada indevida. | RF-053 |
| PER-274 | Quantitativos de páginas | Conferir e corrigir ordinariamente quantitativo de páginas na Validação e CQ | E | Etapa Validação ou CQ autorizada e atribuição válida; conferir e corrigir quando necessário no curso ordinário da etapa, preservando rastreabilidade (RN-230). Após CQ, aplicar PER-275; não autoriza alteração direta dos totais oficiais. | RF-053 |
| PER-275 | Quantitativos de páginas | Corrigir excepcionalmente quantitativo de páginas | E | Após CQ e antes da confirmação: autorização, justificativa, auditoria e revalidação da quantidade e da elegibilidade, distinguindo erro de registro de falha real de qualidade (PC-05.17). Após confirmação: preservar os valores originais e exigir retificação oficial vinculada quando afetar o resultado contabilizado (PC-05.18), com PER-152 quando aplicável; vedada edição direta dos totais. Correção ordinária na Validação/CQ permanece em PER-274. | RF-053 |
| PER-276 | Modelos de relatório | Configurar modelos institucionais de relatórios | A | Escopo global ou setorial conforme modelo; preservar campos mínimos, fórmulas, catálogo, quantitativos e autorizações. | RF-085, RF-086 |
| PER-277 | Auditoria e destinação | Autorizar arquivamento de auditoria | A | Política aprovada, elegibilidade, justificativa e auditoria; execução técnica independente; bloquear enquanto condições indefinidas. | RF-076 |
| PER-278 | Auditoria e destinação | Autorizar destinação de dados conforme política | A | Política aprovada, elegibilidade, impedimentos, justificativa e auditoria; execução técnica independente; bloquear enquanto condições indefinidas; sem exclusão irrestrita. | RF-091 |
| PER-279 | Auditoria e destinação | Autorizar recuperação de auditoria | A | Privilégio independente de arquivamento; política aprovada, justificativa e auditoria; execução técnica independente; bloquear enquanto condições indefinidas. | RF-076 |
| PER-280 | Dados próprios | Consultar próprios dados cadastrais previstos | H | Identidade habilitada; somente próprios dados previstos e vinculados à conta/trabalhador, sem consulta administrativa ou edição de dados de terceiros; AUD-08. Não cria tela ou dados além dos previstos. | RF-067, RF-070 |
| PER-281 | Catálogo de acontecimentos | Consultar configuração do catálogo central de acontecimentos | AG | Privilégio administrativo global específico, restrito à configuração; não concede consulta a ocorrências, registros pessoais ou auditoria. | RF-071 |
| PER-282 | Catálogo de acontecimentos | Configurar catálogo central de acontecimentos nas hipóteses admitidas | AG | Privilégio global específico e independente de PER-266. Preservar definições, eventos e destinatários aprovados; somente parâmetros expressamente admitidos; alteração normativa requer aprovação. Não registrar acontecimento fictício. | RF-071, RF-072 |
| PER-283 | Segurança e técnica | Conduzir contenção autorizada de incidente de segurança | A | Privilégio administrativo específico para responsável designado; contextual e cumulativo com cada medida concreta autorizada, como PER-008/011/015, respeitando escopo, auditoria e proteção da última conta. Não é permissão emergencial irrestrita, não habilita execução técnica externa. | RNF-125; DOC03:07.04; DOC04:15.09/10 |
| PER-284 | Catálogos | Desativar categorias e motivos de reprovação | A | Filho de PER-065; concessão individual independente; escopo global ou setorial conforme privilégio, sem alteração global por autoridade setorial. Identidade/acesso habilitados, dependências, impacto, justificativa, confirmação expressa e auditoria; impedir novas seleções, preservar ocorrências e histórico. Consulta administrativa correspondente quando necessária; seleção operacional independente; exclusão não admitida. | RF-033 |
| PER-285 | Catálogos | Reativar categorias e motivos de reprovação | A | Filho de PER-065; concessão individual independente; escopo global ou setorial conforme privilégio, sem alteração global por autoridade setorial. Identidade preservada, configuração e aplicabilidade válidas, dependências sem incompatibilidade impeditiva, justificativa e auditoria; categoria/tipo inativo impede seleção. Consulta administrativa correspondente quando necessária; seleção operacional independente; exclusão não admitida. | RF-033 |
| PER-286 | Catálogos | Desativar categorias e motivos de interrupção | A | Filho de PER-065; concessão individual independente; escopo global ou setorial conforme privilégio, sem alteração global por autoridade setorial. Identidade/acesso habilitados, dependências, impacto, justificativa, confirmação expressa e auditoria; impedir novas seleções, preservar ocorrências e histórico. Consulta administrativa correspondente quando necessária; seleção operacional independente; exclusão não admitida. | RF-036 |
| PER-287 | Catálogos | Reativar categorias e motivos de interrupção | A | Filho de PER-065; concessão individual independente; escopo global ou setorial conforme privilégio, sem alteração global por autoridade setorial. Identidade preservada, configuração e aplicabilidade válidas, dependências sem incompatibilidade impeditiva, justificativa e auditoria; categoria/tipo inativo impede seleção. Consulta administrativa correspondente quando necessária; seleção operacional independente; exclusão não admitida. | RF-036 |
| PER-288 | Catálogos | Desativar tipos e motivos de divergência | A | Filho de PER-065; concessão individual independente; escopo global ou setorial conforme privilégio, sem alteração global por autoridade setorial. Identidade/acesso habilitados, dependências, impacto, justificativa, confirmação expressa e auditoria; impedir novas seleções, preservar ocorrências e histórico. Consulta administrativa correspondente quando necessária; seleção operacional independente; exclusão não admitida. | RF-041 |
| PER-289 | Catálogos | Reativar tipos e motivos de divergência | A | Filho de PER-065; concessão individual independente; escopo global ou setorial conforme privilégio, sem alteração global por autoridade setorial. Identidade preservada, configuração e aplicabilidade válidas, dependências sem incompatibilidade impeditiva, justificativa e auditoria; categoria/tipo inativo impede seleção. Consulta administrativa correspondente quando necessária; seleção operacional independente; exclusão não admitida. | RF-041 |
| PER-290 | Calendário | Consultar configuração do calendário operacional global | AG | Consulta administrativa específica, sem privilégio de alteração ou acesso operacional automático; abrangência global. | RF-063 |
| PER-291 | Calendário | Configurar calendário operacional global | AG | Cadastro manual: incluir, classificar, configurar efeito, data/período/recorrência, alterar futuro, encerrar vigência futura ou cancelar acontecimento ainda não aplicado com justificativa; sem retroatividade ordinária, exclusão ou importação. Apresentar e revalidar impacto; preservar histórico, atividades e atribuições. Escopo global; não alterar turnos ou horários individuais automaticamente. | RF-063 |
| PER-292 | Calendário | Consultar configuração das exceções do calendário setorial | A | Consulta administrativa específica, sem privilégio de alteração ou acesso operacional automático; somente setor autorizado. | RF-063 |
| PER-293 | Calendário | Configurar exceções do calendário setorial | A | Cadastro manual: incluir, classificar, configurar efeito, data/período/recorrência, alterar futuro, encerrar vigência futura ou cancelar acontecimento ainda não aplicado com justificativa; sem retroatividade ordinária, exclusão ou importação. Apresentar e revalidar impacto; preservar histórico, atividades e atribuições. Restrito ao setor, sem alterar calendário global ou horários individuais. | RF-063 |

## 6. Matriz operacional

COL, SUP, SER e CG são os quatro perfis operacionais. P/I/N/NA conforme §3.2. Nenhuma concessão substitui as condições do catálogo. Ações H são da própria identidade. PER-195–197 são agrupadores não executáveis; as linhas concretas estão abaixo.

| ID | Permissão | COL | SUP | SER | CG | Origem |
|---|---|---|---|---|---|---|
| PER-001 | Cadastrar trabalhador | N | P | N | N | C; AUD-08 |
| PER-002 | Alterar cadastro de trabalhador | N | P | N | N | C; AUD-08 |
| PER-003 | Desativar cadastro de trabalhador | N | P | N | N | C; AUD-08 |
| PER-004 | Reativar cadastro de trabalhador | N | P | N | N | C; AUD-08 |
| PER-005 | Consultar cadastro de trabalhador | N | P | I | I | C; AUD-08 |
| PER-056 | Migrar materiais entre versões de fluxo | N | I | I | I | C; AUD-10 |
| PER-063 | Corrigir configuração estrutural excepcional | N | I | I | I | C; AUD-10 |
| PER-066 | Consultar remessas | P | P | P | P | H |
| PER-067 | Registrar recebimento | I | I | P | I | H |
| PER-068 | Registrar conferência | I | I | P | I | H |
| PER-069 | Resolver divergências | N | I | P | I | H; AUD-03 |
| PER-070 | Encerrar cadastramento da remessa | I | P | P | I | H |
| PER-071 | Registrar devolução regular | N | I | P | I | H; AUD-03 |
| PER-072 | Registrar retirada antecipada | N | I | P | I | H; AUD-03 |
| PER-073 | Encerrar remessa definitivamente | N | I | P | I | H; AUD-03 |
| PER-074 | Cadastrar remessa | I | I | P | I | D |
| PER-075 | Registrar recebimento complementar | I | I | P | I | D |
| PER-076 | Registrar divergência | P | P | P | P | C; AUD-09 |
| PER-077 | Analisar divergência | N | I | P | I | D; AUD-03 |
| PER-078 | Esclarecer divergência | N | I | P | I | D; AUD-03 |
| PER-079 | Reabrir divergência | N | I | P | I | D; AUD-03 |
| PER-080 | Disponibilizar material para cadastramento | N | I | P | I | C; AUD-03 |
| PER-081 | Cadastrar caixa | P | I | I | I | C |
| PER-082 | Cadastrar documento | P | I | I | I | C |
| PER-083 | Alterar numeração de caixa | P | I | I | I | C |
| PER-084 | Alterar composição permitida | P | I | I | I | C |
| PER-085 | Editar metadados | P | I | I | I | C |
| PER-086 | Encerrar cadastro da caixa | P | I | I | I | C |
| PER-087 | Reabrir cadastro de caixa | N | P | P | I | C |
| PER-088 | Reabrir cadastro de remessa | N | P | P | I | C |
| PER-089 | Corrigir remessa ordinariamente | N | I | P | I | C; AUD-03 |
| PER-090 | Corrigir cadastro excepcionalmente | N | I | I | I | C; AUD-03 |
| PER-091 | Substituir registro por correção de etiqueta | N | I | I | I | C; AUD-03 |
| PER-092 | Regenerar ID GPE Interno | I | I | I | I | C |
| PER-093 | Regenerar nomenclatura PDF | I | I | I | I | C |
| PER-094 | Consultar caixas | P | P | P | P | C |
| PER-095 | Consultar documentos | P | P | P | P | C |
| PER-096 | Assumir caixa | P | I | I | I | C |
| PER-097 | Atribuir caixa a terceiro | N | P | I | I | C; AUD-03 |
| PER-098 | Redistribuir atribuição de caixa | N | P | I | I | C; AUD-03 |
| PER-099 | Liberar atribuição de terceiro | N | P | I | I | C; AUD-03 |
| PER-100 | Liberar atribuição própria | P | P | P | P | C |
| PER-101 | Registrar execução assistida | N | P | N | N | C; AUD-13 |
| PER-102 | Iniciar atividade própria | P | I | I | I | C |
| PER-103 | Concluir atividade própria | P | I | I | I | C |
| PER-104 | Interromper atividade própria | P | I | I | I | C |
| PER-105 | Retomar atividade própria | P | I | I | I | C |
| PER-106 | Concluir atividades em lote | P | I | I | I | C; AUD-04 |
| PER-107 | Encaminhar caixa | P | I | I | I | C |
| PER-108 | Intervir em atividade de terceiro | N | P | I | I | C; AUD-03; autorização contextual cumulativa; sem execução isolada |
| PER-109 | Executar CQ | P | I | I | I | C |
| PER-110 | Reprovar documento individualmente | P | I | I | I | C |
| PER-111 | Registrar correção | P | I | I | I | C |
| PER-112 | Registrar retrabalho | P | I | I | I | C |
| PER-113 | Aceitar correção | P | I | I | I | C |
| PER-114 | Encaminhar retrabalho de terceiro | N | P | I | I | C; AUD-03 |
| PER-115 | Redistribuir retrabalho de terceiro | N | P | I | I | C; AUD-03 |
| PER-116 | Regularizar registro de atividade excepcionalmente | N | I | I | I | C; AUD-03 |
| PER-117 | Atribuir urgência | I | P | P | I | C |
| PER-118 | Remover urgência | I | P | P | I | C |
| PER-119 | Retirar temporariamente documento urgente | N | P | I | I | C; AUD-03 |
| PER-120 | Assumir documento urgente | P | I | I | I | C |
| PER-121 | Encaminhar documento urgente individualmente | P | I | I | I | C |
| PER-122 | Atribuir documento urgente a terceiro | N | P | I | I | C; AUD-03 |
| PER-123 | Registrar retorno físico de urgente | I | P | P | I | C |
| PER-124 | Registrar pendência | P | P | P | P | C |
| PER-125 | Resolver pendência | I | P | I | I | C |
| PER-126 | Cancelar documento | N | I | I | I | C; AUD-03 |
| PER-127 | Cancelar caixa | N | I | I | I | C; AUD-03 |
| PER-128 | Reverter cancelamento de documento | N | I | I | I | C; AUD-03 |
| PER-129 | Reverter cancelamento de caixa | N | I | I | I | C; AUD-03 |
| PER-130 | Transferir documento definitivamente | I | P | I | I | C |
| PER-131 | Consultar localização e custódia | P | P | P | P | C |
| PER-132 | Retirar antecipadamente caixa | N | I | P | I | D; AUD-03 |
| PER-133 | Retirar antecipadamente documento | N | I | P | I | D; AUD-03 |
| PER-134 | Retirar definitivamente urgente | N | I | P | I | D; AUD-03 |
| PER-135 | Corrigir movimentação logística | N | I | I | I | C; AUD-03 |
| PER-136 | Regularizar devolução | N | I | I | I | C; AUD-03 |
| PER-137 | Regularizar retirada | N | I | I | I | C; AUD-03 |
| PER-138 | Reabrir remessa encerrada | N | I | I | I | C; AUD-03 |
| PER-139 | Consultar registros de custódia | P | P | P | P | D |
| PER-140 | Emitir registros de custódia | N | I | P | I | C; AUD-05 |
| PER-141 | Exportar registros de custódia | N | I | P | I | C; AUD-05 |
| PER-142 | Preparar devolução | N | I | P | I | C; AUD-14 |
| PER-143 | Estornar saída logística | N | I | I | I | C; AUD-15 |
| PER-144 | Registrar nova entrada após saída real | I | I | P | I | C; AUD-15 |
| PER-145 | Consultar caixas elegíveis para produção | N | P | P | P | C+D |
| PER-146 | Criar produção diária | N | P | P | P | C+D |
| PER-147 | Incluir caixa na produção | N | P | P | P | C+D |
| PER-148 | Remover caixa da produção | N | P | P | P | C+D |
| PER-149 | Alterar data de produção em elaboração | N | P | P | P | C+D |
| PER-150 | Confirmar produção | N | I | I | I | C |
| PER-151 | Fechar registro diário de produção | N | I | I | I | C |
| PER-152 | Retificar produção confirmada | N | I | I | I | C |
| PER-153 | Consultar produção oficial e histórico | N | P | P | P | C |
| PER-154 | Emitir registro oficial de produção | N | I | I | I | C |
| PER-155 | Exportar registro oficial de produção | N | I | I | I | C |
| PER-156 | Cancelar elaboração de produção | N | I | I | I | D+C; AUD-01 |
| PER-157 | Complementar produção confirmada | N | I | I | I | D+C; AUD-01 |
| PER-158 | Estornar produção confirmada | N | I | I | I | D+C; AUD-01 |
| PER-159 | Liberar reserva administrativamente | N | I | I | I | D+C; AUD-02 |
| PER-160 | Consultar situação de contabilização do material | P | P | P | P | C; AUD-12 |
| PER-167 | Configurar turno habitual | N | P | N | N | C; AUD-11 |
| PER-168 | Configurar disponibilidade semanal | N | P | N | N | C; AUD-11 |
| PER-169 | Flexibilizar disponibilidade individual | N | P | N | N | C; AUD-11 |
| PER-170 | Autorizar turno especial ou exceção por data/período | N | P | N | N | C; AUD-11 |
| PER-171 | Consultar equipe programada | N | P | P | P | C |
| PER-172 | Consultar própria programação | P | P | P | P | C |
| PER-173 | Acessar própria estação de trabalho | P | P | P | P | C |
| PER-174 | Consultar conectividade da equipe | N | P | I | I | C; AUD-03 |
| PER-175 | Consultar próprias notificações | P | P | P | P | C+D |
| PER-176 | Marcar própria notificação lida/não lida | P | P | P | P | C+D |
| PER-177 | Marcar todas próprias como lidas | P | P | P | P | C+D |
| PER-178 | Arquivar própria notificação | P | P | P | P | C+D |
| PER-179 | Desarquivar própria notificação | P | P | P | P | C+D |
| PER-180 | Expandir agrupamento próprio | P | P | P | P | C+D |
| PER-181 | Configurar próprias preferências de notificação | P | P | P | P | C+D |
| PER-187 | Acessar Dashboard | P | P | P | P | C |
| PER-188 | Consultar próprios indicadores | P | P | P | P | C |
| PER-189 | Consultar indicadores consolidados setoriais | I | P | P | P | C |
| PER-190 | Consultar indicadores individuais de terceiros | N | P | I | I | C; AUD-03 |
| PER-191 | Consultar indicadores gerenciais globais | N | N | N | P | C; AUD-16 |
| PER-192 | Comparar nominalmente trabalhadores quando previsto | N | I | I | I | C; AUD-03; condicional, não executável sem funcionalidade expressamente aprovada; I não habilita execução |
| PER-193 | Configurar metas coletivas | N | I | I | P | C; AUD-03 |
| PER-195 | Consultar relatório por categoria | NA | NA | NA | NA | C; AUD-06 |
| PER-196 | Gerar relatório por categoria | NA | NA | NA | NA | C; AUD-06 |
| PER-197 | Exportar indicador ou relatório por categoria | NA | NA | NA | NA | C; AUD-06 |
| PER-198 | Personalizar próprio Dashboard | P | P | P | P | C+D |
| PER-199 | Configurar próprias preferências de aparência e movimento | P | P | P | P | C+D |
| PER-200 | Configurar próprias preferências de consulta | P | P | P | P | C+D |
| PER-201 | Restaurar próprias preferências | P | P | P | P | C+D |
| PER-202 | Consultar histórico operacional | P | P | P | P | C |
| PER-203 | Consultar próprio histórico de atividades | P | P | P | P | C |
| PER-204 | Consultar histórico individual de terceiros | N | P | I | I | C; AUD-03 |
| PER-205 | Consultar auditoria operacional | N | I | I | I | C; AUD-03 |
| PER-208 | Exportar histórico operacional | I | I | I | I | C; AUD-07 |
| PER-209 | Exportar histórico individual | I | I | I | I | C; AUD-07 |
| PER-210 | Exportar auditoria operacional | N | I | I | I | C; AUD-07 |
| PER-224 | Consultar relatório de recebimentos | P | P | P | P | D+C |
| PER-225 | Gerar relatório de recebimentos | P | P | P | P | D+C |
| PER-226 | Exportar relatório de recebimentos | I | I | I | I | D+C |
| PER-227 | Consultar relatório de devoluções | P | P | P | P | D+C |
| PER-228 | Gerar relatório de devoluções | P | P | P | P | D+C |
| PER-229 | Exportar relatório de devoluções | I | I | I | I | D+C |
| PER-230 | Consultar relatório de custódia | P | P | P | P | D+C |
| PER-231 | Gerar relatório de custódia | P | P | P | P | D+C |
| PER-232 | Exportar relatório de custódia | I | I | I | I | D+C |
| PER-233 | Consultar relatório de andamento | P | P | P | P | D+C |
| PER-234 | Gerar relatório de andamento | P | P | P | P | D+C |
| PER-235 | Exportar relatório de andamento | I | I | I | I | D+C |
| PER-236 | Consultar relatório de atividades | P | P | P | P | D+C |
| PER-237 | Gerar relatório de atividades | P | P | P | P | D+C |
| PER-238 | Exportar relatório de atividades | I | I | I | I | D+C |
| PER-239 | Consultar relatório de qualidade | P | P | P | P | D+C |
| PER-240 | Gerar relatório de qualidade | P | P | P | P | D+C |
| PER-241 | Exportar relatório de qualidade | I | I | I | I | D+C |
| PER-242 | Consultar relatório de pendências | P | P | P | P | D+C |
| PER-243 | Gerar relatório de pendências | P | P | P | P | D+C |
| PER-244 | Exportar relatório de pendências | I | I | I | I | D+C |
| PER-245 | Consultar relatório de urgências | P | P | P | P | D+C |
| PER-246 | Gerar relatório de urgências | P | P | P | P | D+C |
| PER-247 | Exportar relatório de urgências | I | I | I | I | D+C |
| PER-248 | Consultar relatório de histórico | P | P | P | P | D+C |
| PER-249 | Gerar relatório de histórico | P | P | P | P | D+C |
| PER-250 | Exportar relatório de histórico | I | I | I | I | D+C |
| PER-251 | Consultar relatório de produção oficial | N | P | P | P | D+C |
| PER-252 | Gerar relatório de produção oficial | N | I | I | I | D+C |
| PER-253 | Exportar relatório de produção oficial | N | I | I | I | D+C |
| PER-254 | Exportar indicadores próprios | I | I | I | I | D+C |
| PER-255 | Exportar indicadores consolidados setoriais | I | I | I | I | D+C |
| PER-256 | Exportar indicadores individuais de terceiros | N | I | I | I | D+C |
| PER-257 | Exportar indicadores gerenciais globais | N | N | N | I | D+C |
| PER-258 | Reprovar documentos em lote | P | I | I | I | D+C |
| PER-273 | Registrar quantitativo de páginas na digitalização | P | I | I | I | C; CF04-01 |
| PER-274 | Conferir e corrigir ordinariamente quantitativo de páginas na Validação e CQ | P | I | I | I | C; CF04-01 |
| PER-275 | Corrigir excepcionalmente quantitativo de páginas | N | I | I | I | C; CF04-01 |
| PER-280 | Consultar próprios dados cadastrais previstos | P | P | P | P | D+C; AUD-08; somente própria identidade |

### 6.1. Individualização de relatórios e indicadores

O DOC-02 §08.3 define dez categorias. As decisões 14.10–11 e AUD-06 determinam autorizações independentes por categoria. As permissões PER-195–197 são agrupadores históricos não executáveis. Os filhos abaixo possuem IDs próprios; a distribuição inicial é derivada da permissão de consulta do conteúdo, cumulativamente com as autorizações de recorte, registros e dados individuais. A permissão padrão do relatório não implica permissão padrão de todos os seus recortes. A autorização mais restritiva prevalece; a emissão/exportação de produção exige também PER-154/155. Custódia e histórico mantêm seus controles específicos.

| Categoria oficial | Consultar | Gerar | Exportar |
|---|---|---|---|
| recebimentos | PER-224 | PER-225 | PER-226 |
| devoluções | PER-227 | PER-228 | PER-229 |
| custódia | PER-230 | PER-231 | PER-232 |
| andamento | PER-233 | PER-234 | PER-235 |
| atividades | PER-236 | PER-237 | PER-238 |
| qualidade | PER-239 | PER-240 | PER-241 |
| pendências | PER-242 | PER-243 | PER-244 |
| urgências | PER-245 | PER-246 | PER-247 |
| histórico | PER-248 | PER-249 | PER-250 |
| produção oficial | PER-251 | PER-252 | PER-253 |

Os quatro níveis de produção são recortes do mesmo relatório oficial, não novas categorias. Permissões de exportação de indicadores são separadas pelos quatro tipos de acesso já aprovados. Nenhuma nova medida ou relatório é criado por esta individualização.

## 7. Matriz administrativa, ações próprias e interfaces técnicas

I exige concessão administrativa expressa, nunca herdada automaticamente do perfil Administrador. P nas ações H é acesso próprio, não privilégio administrativo. NA indica agrupador não executável ou interface técnica fora da aplicação. Escopo M conforme §3.3. A ausência de uma linha operacional na matriz administrativa não é concessão tácita.

| ID | Permissão | ADM/identidade | Escopo | Origem |
|---|---|---|---|---|
| PER-001 | Cadastrar trabalhador | I | M | C |
| PER-002 | Alterar cadastro de trabalhador | I | M | C; AUD-08 |
| PER-003 | Desativar cadastro de trabalhador | I | M | C; AUD-08 |
| PER-004 | Reativar cadastro de trabalhador | I | M | C; AUD-08 |
| PER-005 | Consultar cadastro de trabalhador | I | M | C; AUD-08 |
| PER-006 | Criar conta | I | A | C |
| PER-007 | Habilitar acesso | I | A | C |
| PER-008 | Desabilitar acesso | I | A | C |
| PER-009 | Reativar acesso | I | A | C |
| PER-010 | Recuperar credenciais administrativamente | I | A | C |
| PER-011 | Revogar sessão de terceiro | I | A | C |
| PER-012 | Consultar sessão de terceiro | I | A | C |
| PER-013 | Conceder privilégio | I | A | C |
| PER-014 | Alterar privilégio | I | A | C |
| PER-015 | Revogar privilégio | I | A | C |
| PER-016 | Delegar autoridade de concessão | I | A | C |
| PER-017 | Alterar padrão de perfil | I | A | C |
| PER-018 | Atribuir perfil operacional | I | A | C |
| PER-019 | Atribuir perfil Administrador | I | A | C |
| PER-020 | Alterar escopo operacional | I | A | C |
| PER-021 | Alterar escopo administrativo | I | A | C |
| PER-022 | Alterar autorização de etapa | I | A | C |
| PER-023 | Consultar cliente | I | AG | C |
| PER-024 | Cadastrar cliente | I | AG | C |
| PER-025 | Alterar cliente | I | AG | C |
| PER-026 | Desativar cliente | I | AG | C |
| PER-027 | Reativar cliente | I | AG | C |
| PER-028 | Excluir cliente | I | AG | C |
| PER-029 | Consultar setor | I | AG | C |
| PER-030 | Cadastrar setor | I | AG | C |
| PER-031 | Alterar setor | I | AG | C |
| PER-032 | Desativar setor | I | AG | C |
| PER-033 | Reativar setor | I | AG | C |
| PER-034 | Excluir setor | I | AG | C |
| PER-035 | Consultar projeto | I | A | C |
| PER-036 | Cadastrar projeto | I | A | C |
| PER-037 | Alterar projeto | I | A | C |
| PER-038 | Desativar projeto | I | A | C |
| PER-039 | Reativar projeto | I | A | C |
| PER-040 | Excluir projeto | I | A | C |
| PER-041 | Consultar composição | I | A | C |
| PER-042 | Cadastrar composição | I | A | C |
| PER-043 | Alterar composição | I | A | C |
| PER-044 | Desativar composição | I | A | C |
| PER-045 | Reativar composição | I | A | C |
| PER-046 | Excluir composição | I | A | C |
| PER-047 | Consultar etapa do catálogo central | I | AG | C |
| PER-048 | Cadastrar etapa do catálogo central | I | AG | C |
| PER-049 | Alterar etapa do catálogo central | I | AG | C |
| PER-050 | Desativar etapa do catálogo central | I | AG | C |
| PER-051 | Reativar etapa do catálogo central | I | AG | C |
| PER-052 | Excluir etapa do catálogo central | I | AG | C |
| PER-053 | Consultar fluxo setorial | I | A | C |
| PER-054 | Configurar fluxo setorial | I | A | C |
| PER-055 | Publicar versão de fluxo | I | A | C |
| PER-056 | Migrar materiais entre versões de fluxo | I | M | C |
| PER-057 | Consultar configuração de metadados | I | A | C |
| PER-058 | Configurar metadados | I | A | C |
| PER-059 | Publicar versão de metadados | I | A | C |
| PER-060 | Consultar regra de geração | I | A | C |
| PER-061 | Configurar regra de geração | I | A | C |
| PER-062 | Publicar versão de regra de geração | I | A | C |
| PER-063 | Corrigir configuração estrutural excepcional | I | M | C |
| PER-064 | Consultar catálogo auxiliar | NA | A | C; agrupador não executável |
| PER-065 | Administrar catálogo auxiliar por ação | NA | A | C; agrupador não executável |
| PER-161 | Consultar catálogo de turnos | I | AG | C |
| PER-162 | Cadastrar turno global | I | AG | C |
| PER-163 | Alterar turno global | I | AG | C |
| PER-164 | Desativar turno global | I | AG | C |
| PER-165 | Reativar turno global | I | AG | C |
| PER-166 | Excluir turno global | I | AG | C |
| PER-167 | Configurar turno habitual | I | M | C |
| PER-168 | Configurar disponibilidade semanal | I | M | C |
| PER-169 | Flexibilizar disponibilidade individual | I | M | C |
| PER-170 | Autorizar turno especial ou exceção por data/período | I | M | C; AUD-11 |
| PER-175 | Consultar próprias notificações | P | H | C+D |
| PER-176 | Marcar própria notificação lida/não lida | P | H | C+D |
| PER-177 | Marcar todas próprias como lidas | P | H | C+D |
| PER-178 | Arquivar própria notificação | P | H | C+D |
| PER-179 | Desarquivar própria notificação | P | H | C+D |
| PER-180 | Expandir agrupamento próprio | P | H | C+D |
| PER-181 | Configurar próprias preferências de notificação | P | H | C+D |
| PER-182 | Consultar registros administrativos de entrega | I | A | C |
| PER-183 | Consultar falhas de entrega | I | A | C |
| PER-184 | Reprocessar entrega | I | A | C |
| PER-185 | Administrar configurações de notificações por ação | NA | A | C; agrupador não executável |
| PER-186 | Administrar retenção de notificações | I | A | C |
| PER-194 | Administrar configuração de indicadores por ação | NA | A | C; agrupador não executável |
| PER-198 | Personalizar próprio Dashboard | P | H | C+D |
| PER-199 | Configurar próprias preferências de aparência e movimento | P | H | C+D |
| PER-200 | Configurar próprias preferências de consulta | P | H | C+D |
| PER-201 | Restaurar próprias preferências | P | H | C+D |
| PER-206 | Consultar auditoria administrativa por categoria | NA | A | C; agrupador não executável |
| PER-207 | Consultar auditoria de segurança | I | A | C |
| PER-211 | Exportar auditoria administrativa | NA | A | C; agrupador não executável |
| PER-212 | Exportar auditoria de segurança | I | A | C |
| PER-213 | Consultar incidente de segurança | I | A | C |
| PER-214 | Investigar incidente de segurança | I | A | C |
| PER-215 | Acompanhar incidente de segurança | I | A | C |
| PER-216 | Consultar saúde técnica | I | A | C |
| PER-217 | Consultar disponibilidade técnica | I | A | C |
| PER-218 | Consultar desempenho técnico | I | A | C |
| PER-219 | Consultar falhas técnicas | I | A | C |
| PER-220 | Executar manutenção por categoria | NA | T | C |
| PER-221 | Executar recuperação por categoria | NA | T | C |
| PER-222 | Acessar infraestrutura diretamente | NA | T | C |
| PER-223 | Acessar banco de dados diretamente | NA | T | C |
| PER-259 | Consultar catálogo de motivos de reprovação | I | A | D+C |
| PER-260 | Configurar catálogo de motivos de reprovação | I | A | D+C |
| PER-261 | Consultar catálogo de motivos de interrupção | I | A | D+C |
| PER-262 | Configurar catálogo de motivos de interrupção | I | A | D+C |
| PER-263 | Consultar catálogo de tipos e motivos de divergência | I | A | D+C |
| PER-264 | Configurar catálogo de tipos e motivos de divergência | I | A | D+C |
| PER-265 | Consultar configurações de notificações | I | A | D+C |
| PER-266 | Alterar configurações admitidas de notificações | I | A | D+C |
| PER-267 | Consultar configuração do catálogo de indicadores | I | A | D+C |
| PER-268 | Configurar metadados autorizados do catálogo de indicadores | I | A | D+C |
| PER-269 | Consultar auditoria administrativa de alterações de privilégios e escopos | I | A | D+C |
| PER-270 | Exportar auditoria administrativa de alterações de privilégios e escopos | I | A | D+C |
| PER-271 | Consultar auditoria administrativa de alterações de entidades e configurações | I | A | D+C |
| PER-272 | Exportar auditoria administrativa de alterações de entidades e configurações | I | A | D+C |
| PER-276 | Configurar modelos institucionais de relatórios | I | A | C; CF04-02 |
| PER-277 | Autorizar arquivamento de auditoria | I | A | C; CF04-03 |
| PER-278 | Autorizar destinação de dados conforme política | I | A | C; CF04-03 |
| PER-279 | Autorizar recuperação de auditoria | I | A | C; CF04-03 |
| PER-280 | Consultar próprios dados cadastrais previstos | P | H | D+C; AUD-08; ação própria, não privilégio administrativo |
| PER-281 | Consultar configuração do catálogo central de acontecimentos | I | AG | D+C; autorização específica; sem ampliação funcional |
| PER-282 | Configurar catálogo central de acontecimentos nas hipóteses admitidas | I | AG | D+C; autorização específica; sem ampliação funcional |
| PER-283 | Conduzir contenção autorizada de incidente de segurança | I | A | D+C; autorização específica; sem ampliação funcional |
| PER-284 | Desativar categorias e motivos de reprovação | I | A | C; CA05 |
| PER-285 | Reativar categorias e motivos de reprovação | I | A | C; CA05 |
| PER-286 | Desativar categorias e motivos de interrupção | I | A | C; CA05 |
| PER-287 | Reativar categorias e motivos de interrupção | I | A | C; CA05 |
| PER-288 | Desativar tipos e motivos de divergência | I | A | C; CA05 |
| PER-289 | Reativar tipos e motivos de divergência | I | A | C; CA05 |
| PER-290 | Consultar configuração do calendário operacional global | I | AG | C; CA05 |
| PER-291 | Configurar calendário operacional global | I | AG | C; CA05 |
| PER-292 | Consultar configuração das exceções do calendário setorial | I | A | C; CA05 |
| PER-293 | Configurar exceções do calendário setorial | I | A | C; CA05 |

## 8. Dependências transversais e cenários de validação (não executados)

| Operação / cenário | Resultado esperado |
|---|---|
| P, escopo válido, etapa válida e condições satisfeitas | Permitir somente ação autorizada |
| I sem concessão válida | Negar |
| P/I com Negar aplicável | Negar |
| Permitir e Negar sobrepostos | Negar |
| N, NA ou autorização indeterminada no domínio aplicável | Negar sem autorização verificável; NA não substitui domínio correto |
| Consulta permitida, execução não concedida | Consultar sem assumir/alterar |
| Administrador setorial tenta alterar catálogo global | Negar |
| Administrador consulta documentos sem perfil operacional | Negar |
| CG consulta consolidado global e tenta abrir dado individual não autorizado | Permitir consolidado; negar detalhamento |
| Alterar própria autoridade de concessão | Negar |
| Operação elimina última conta habilitada competente | Negar |
| Revogação durante execução | Bloquear novas ações incompatíveis; preservar progresso/atribuição; supervisor trata |
| Sessão expirada | Bloquear acesso; não movimentar caixa automaticamente |
| Atribuição regular incompatível | Negar; validar as oito condições |
| Operação assistida | Exigir assistência, operação concreta, etapa e executor habilitado; registrar ambos |
| Interrompida -> conclusão direta | Negar; exigir retomada |
| Reprovação corrigida mas não reavaliada | Não resolver reprovação automaticamente |
| Urgência sem retirada | Não criar impedimento de ausência física |
| Retorno de urgente com etapas avançadas | Preservar progresso; confirmar retorno e ajustar atribuição |
| Cancelamento após produção | Não apagar produção nem custódia; análise e retificação/estorno válidos |
| Seleção de produção concorrente | Impedir duplicidade e revalidar elegibilidade |
| Complementação confirmada | Novo vínculo; original CONFIRMADA conforme EF-05 |
| Estorno de produção | Novo registro, preservar original; estado ESTORNADA apenas conforme EF-05 |
| Notificação antiga após revogação | Bloquear conteúdo/origem; preservar histórico/retenção; não recuperar notificações expiradas |
| Evento por canal ou cache fora de escopo | Não disponibilizar; revalidar e invalidar apresentação |
| Indicador individual com ranking competitivo | Negar, independentemente da concessão |
| Exportação sem permissão específica | Negar |
| Regularização histórica | Novo registro rastreável; sem sobrescrita |

Os cenários individuais abaixo complementam os casos transversais. São especificações de teste a encaminhar ao DOC-13, não evidências de execução.

Cenários individuais: aplicar a condição específica de cada PER e a matriz; testes completos no DOC-13.

## 11. Registro de pendências e encaminhamentos

A tabela atualiza exclusivamente o componente de autorização das pendências relacionadas. Não exclui os 134 registros P-RN do DOC-01 nem os 40 P-RNF do DOC-03, nem declara resolvidos procedimentos, políticas ou condições institucionais ainda ausentes. Demais pendências conservam o estado e o destino dos documentos oficiais. A atualização documental passa a vigorar somente após a aprovação conjunta desta edição.

| Pendência | Situação de autorização | Evidência | Remanescente / destino |
|---|---|---|---|
| P-RN-016/024/034 | Recuperadas as três definições PC originais e suas aprovações. | PC-02.11; PC-03.01; PC-03.15; DOC-04 §4. | DOC-05: procedimentos, cenários e exceções aplicáveis. |
| P-RN-041 / Q-06A | Limitação aceita e preservada. | EF-08; PC-03.21; PC-06.11. | Não implementar retorno distante ou cadeia automática; manter pendência excepcional. |
| P-RN-089 / Q-09A | Autoridades e escopo de turnos especiais definidos. | DOC04:12.01–04; AUD-11. | DOC-05/11: calendário, procedimentos e critério técnico de conectividade. |
| P-RN-092 | Autorizações de tratamento de atribuições remanescentes definidas. | DOC04:12.07–09; 07.03–06. | DOC-05: procedimentos de passagem de turno. |
| P-RN-093 | Tratamento de trabalhadores inativos na programação definido. | DOC04:12.05/06. | DOC-05/06: critérios de disponibilidade e preservação histórica. |
| P-RN-095 / Q-08A | Componente normativo reconstituído por decisões expressas; 32 células da matriz histórica recuperadas e preservadas. | DOC04:01.01/06; 16.03/04/08; AUD-03; matrizes §§4,6,7. | Matriz interativa histórica integral não consta da impressão examinada; não declarar transcrição integral. Implementar a matriz normativa aprovada, não preencher histórico por inferência. |
| P-RN-096 | Precedência e admissibilidade definidas. | DOC04:01.01–05; 16.07; AUD-03. | DOC-11/13: implementação e testes. |
| P-RN-097 | Autoridade de concessão, alteração, revogação e delegação definida. | DOC04:04.01–06/09. | DOC-11/12: mecanismo e procedimento de recuperação. |
| P-RN-098 | Autorizações de cadastro, conta e acesso definidas. | DOC04:03.01–08; AUD-08. | DOC-11: implementação e recuperação conforme DOC-03. |
| P-RN-099 | Autorização de tratamento de atribuições após desativação/revogação definida. | DOC04:03.05; 04.07/08; 07.04/06. | DOC-05: procedimento operacional. |
| P-RN-100 | Tratamento de mudança de perfil, setor e etapa definido. | DOC04:04.07/08. | DOC-05/11: procedimentos e validação. |
| P-RN-101 | Limites de atuação assistida definidos. | DOC04:07.07–12; AUD-13. | DOC-05/11: procedimentos e controles. |
| P-RN-102 | Visão global e detalhamento restrito definidos. | DOC04:02.05; 14.04–07; AUD-16. | DOC-07/11: apresentação e validação. |
| P-RN-103 | Consulta e exportação de dados individuais e auditoria definidas. | DOC04:14.04–07/11; 15.03–07; AUD-07. | DOC-11/13: controle e testes. |
| P-RN-104 | Distribuição de elaboração, seleção, confirmação, cancelamento, complementação, retificação, estorno e consulta definida. | PC-05.30; DOC04:11.01–11; AUD-01/02/12; CF04-01. | DOC-05/11: procedimentos, integridade e execução. |
| P-RN-106 | Matrizes de destinatários preservadas, autorização efetiva definida. | DOC02:02.03–05; DOC04:13.01–11. | DOC-11: implementação. |
| P-RN-111 | Tratamento de perda e recuperação de autorização definido. | DOC04:13.04/05/09; RNF-113–115. | DOC-11: revalidação, invalidação e retenção. |
| P-RN-112 / Q-11A | Eventos/destinatários de produção preservados e permissões reconciliadas. | PC-05.30; DOC02:02.05; DOC04:11; 13.10. | DOC-11: implementação; preservar política de notificações já aprovada. |
| P-RN-113 / P-RNF-002/003/004 | Política institucional de retenção/conservação não definida por DOC-04. | RN-336; RNF-111/116/117; CF04-03. | DOC-06/14 e instância institucional; não presumir prazo ou destinação. |
| P-RN-114 / P-RNF-038 | Privilégios de autorizar arquivamento, recuperação e destinação definidos. | CF04-03; PER-277/278/279; RNF-112/126. | DOC-05/06/11: condições, política aprovada, procedimento e execução técnica; bloquear enquanto indefinidos. |
| P-RNF-005 | Privilégios de responsáveis por segurança/incidentes definidos. | DOC04:15.09–14; PER-213–215/283. | DOC-12: responsáveis institucionais, escalonamento e procedimentos. |
| P-RNF-020 | Privilégio administrativo de recuperação de acesso definido. | DOC04:03.06; PER-010. | DOC-05/11: procedimento e mecanismo seguro. |

### 11.1 Encaminhamentos CA05 (vigentes desde 18/12/2026)
P-RN-043 e 055: manutenção aprovada, PER-284–289 individualizadas; DOC-05/06 detalham procedimentos e dados. P-RN-088/090/094: PER-290–293 e decisões 04 aprovadas; procedimentos DOC-05, dados DOC-06. P-RN-116/133: PER-116 preservada; regularização individual somente nas hipóteses aprovadas; outras entidades usam ação específica. Não encerrar formalmente pendências nesta minuta.

### 13.3 Limites e condição de emissão oficial

A auditoria examinou os enunciados-base e descrições das fontes oficiais, a cobertura por domínio, as relações principais de ação/condição, a integridade do catálogo e as fontes históricas específicas. A conferência estrutural e a reindexação principal não certificam exaustivamente a pertinência semântica de toda associação secundária histórica, de cada intervalo de atos complementares ou de todas as combinações de permissões. Não foi realizada releitura semântica integral das 1.484 páginas dos PDFs. A matriz interativa histórica 08.07 permanece parcialmente recuperada; a reconstituição normativa não é transcrição histórica. Não foram executados testes da aplicação nem auditados banco, repositório, infraestrutura ou planos contratados. Mantêm-se P-RN-041, as dependências institucionais, técnicas e procedimentais do §11 e a negação de execução enquanto condições obrigatórias não definidas. Não se declara certificação semântica exaustiva ou homologação.

**Registro de emissão oficial — 17/12/2026:** aprovação documental expressa do conjunto SROD-DOC-00 v1.4, SROD-DOC-04 v1.0 e SROD-DOC-14 v1.3, com aceitação das limitações da seção 13.3 do DOC-04, conforme EF-07, EF-08 e DOC04:16.12. Permanecem vigentes DOC-01 v1.1, DOC-02 v1.0 e DOC-03 v1.0. Preservam-se as 185 decisões aprovadas, os 283 identificadores PER e as pendências registradas. A aprovação documental não constitui homologação técnica nem autorização de implantação. Nenhuma autorização de implantação/implementação de lacunas decorre da aprovação documental.

## 15. Complementação CA05 — 18 decisões aprovadas
- CA05-01: B — Individualizar novas PER e atualizar DOC-04; preservar 283 anteriores
- CA05-02: B — Desativação e reativação independentes por catálogo
- CA05-03: PER-284–289 administrativas, I; operacional NA
- CA05-04: B — Global ou setorial conforme privilégio; setor não altera identidade/disponibilidade global
- CA05-05: B — Permissão específica por operação, sem herança; consulta administrativa quando necessária; seleção operacional independente
- CA05-06: Desativação: identidade/acesso, PER, escopo, dependências, impacto, justificativa, confirmação, histórico e auditoria
- CA05-07: Reativação: PER, escopo, identidade, configuração válida, dependências, histórico, justificativa e auditoria; categoria inativa impede seleção
- CA05-08: B — Quatro permissões independentes de calendário por ação e abrangência
- CA05-09: PER-290–293 administrativas I, operacional NA; preservar PER-167–170
- CA05-10: B — Separar consulta administrativa e operacional (PER-171/172), sem acesso operacional automático
- CA05-11: Configuração: incluir, classificar, efeito, data/período/recorrência, alterar futuro, encerrar vigência futura, cancelar evento ainda não aplicado com justificativa; sem retroatividade ordinária, exclusão ou importação
- CA05-12: B — Exceção restrita ao setor; não alterar global, turnos ou horários individuais automaticamente
- CA05-13: Impacto e revalidação, autorizações específicas independentes e sem exposição indevida
- CA05-14: B — Preservar PER-116 para atividade e permissões corretivas específicas para demais entidades
- CA05-15: Preparação DOC-04 v1.1 autorizada, não emissão
- CA05-16: B — Auditar impacto RF, preservar 102 IDs, atualizar se necessário mediante aprovação específica
- CA05-17: B — Preservar 400 RN, atualização somente indispensável mediante aprovação expressa
- CA05-18: Planejamento condicionado: DOC-00 1.5, DOC-04 1.1, DOC-05 1.0, DOC-14 1.4; DOC-01/02 condicionados, DOC-03 preservado; emissão posterior

## Notificações

Matriz de destinatários: DOC-02 §10.4; aplicação procedimental: DOC-05 §11.
