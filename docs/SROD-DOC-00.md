# SROD-DOC-00 — Documento Mestre

**Versão:** 3.0  
**Situação:** OFICIAL — aprovação documental; não constitui certificação, homologação ou autorização de implantação.  
**Data:** 19/12/2026  
**Projeto:** Sistema de Rastreabilidade Operacional de Documentos (SROD)  
**Responsável pelo projeto registrado nas fontes:** Erick Vieira — Supervisor.  
**Destino:** `docs/SROD-DOC-00.md`.  
**Registro de decisões, auditoria e pendências:** SROD-DOC-14 v3.0, edição oficial associada.

## 1. Finalidade, escopo e limites de autoridade

O SROD é uma aplicação **web interna, exclusivamente online**, para controlar e rastrear operações de digitalização documental, desde recebimento e cadastramento até processamento, controle de qualidade, produção oficial e devolução, preservando a identidade, as condições operacionais, a custódia, os responsáveis e o histórico dos documentos. Integra **ambiente operacional** e **estação personalizada** e oferece administração autorizada, consultas, Dashboard, relatórios, notificações internas e preferências. Tem como princípios a centralidade no documento, a experiência humanizada, a eficiência, a inclusão, a segurança e o respeito aos trabalhadores.

A representação virtual é funcional, não planta física nem sensor de posição. A confirmação no sistema registra fatos declarados ou operações autorizadas, sem inferir observação física automática. A produção oficial é **registro independente**, nunca etapa; recebimento e devolução são eventos logísticos, não etapas do fluxo documental. O histórico não é substituído por estado atual.

**Fora do escopo inicial:** armazenamento dos PDFs digitalizados ou comprovantes de remessa/devolução (mantidos por e-mail), vigilância de tela/teclado/mouse/localização, controle de ponto, GPS, sensores físicos, gamificação, ranking, competição, metas individuais, predição de conclusão, notificações sonoras ou externas, operação offline, MFA inicial, tema extra de alto contraste e atalhos próprios de produtividade. Não acrescentar tais capacidades por analogia, conveniência técnica ou interpretação de uma interface.

Este documento é **porta de entrada** e regra de governança. Não substitui contratos específicos de DOC-01–13 nem concede privilégios, novas transições ou autorização institucional. As decisões expressas aprovadas, inclusive rejeições, são preservadas no DOC-14 e nas fontes titulares; mudanças materiais exigem deliberação competente.

## 2. Catálogo e controle de vigência

A linha de base DOC-00–05/14 v2.0 foi ratificada pela decisão HF-01.01. A divergência histórica DOC-04 v1.0/v1.1 permanece registrada sem efeito sobre a vigência atual. DOC-00/14 v3.0 e DOC-06 v1.1 são edições oficiais aprovadas conjuntamente.

| Código | Título / fonte titular | Versão fornecida | Contrato/identificadores principais |
|---|---|---|---|
| DOC-00 | Documento Mestre — escopo, autoridade e governança | v2.0 → **v3.0 oficial** | Diretrizes estruturantes |
| DOC-01 | Regras de Negócio | v2.0 | RN-001–400, complementações |
| DOC-02 | Requisitos Funcionais | v2.0 | RF-001–102, catálogo de indicadores |
| DOC-03 | Requisitos Não Funcionais | v2.0 | RNF-001–126 |
| DOC-04 | Perfis e Permissões | v2.0 | PER-001–293, matrizes e condições |
| DOC-05 | Fluxos e Processos Operacionais | v2.0 | FLO-001–059, passos/alternativas/exceções |
| DOC-06 | Arquitetura de Dados | v1.0 → **v1.1 oficial** | ENT, DT06 e invariantes de persistência |
| DOC-07 | Arquitetura da Informação | v1.0 oficial | AI, páginas, rotas e contextos |
| DOC-08 | Sistema de Design | v1.0 oficial | DS, tokens e componentes |
| DOC-09 | Sistema de Movimento | v1.0 oficial | MOT e CT-MOT |
| DOC-10 | Componentes de Domínio | v1.0 oficial | DC, VG e CT-DC |
| DOC-11 | Arquitetura Técnica | v1.0 oficial | AT, ADR-11 e CT-AT |
| DOC-12 | Plano de Implementação | v1.0 oficial | PI e unidades UI-12 |
| DOC-13 | Testes e Homologação (consolidado) | v1.0 oficial | TH, CT-13, EX/DF/EV/MR futuros |
| DOC-14 | Registro de Decisões e Alterações | v2.0 → **v3.0 oficial** | Atos aprovados, pendências, alterações e auditoria |

**Convenção de referência:** o caminho estável após emissão é `docs/SROD-DOC-XX.md`; o número da versão integra o controle Git, não o nome lógico no repositório. Referências a seções antigas que não existam na versão reestruturada devem ser verificadas na fonte histórica indicada, não preenchidas por suposição. Não republicar DOC-01–13 apenas para corrigir remissões sem efeito normativo: registrar equivalências no DOC-14 e corrigir o consumidor quando houver alteração real.

## 3. Autoridade, precedência e conflito

1. **Decisões expressamente aprovadas**, inclusive substituições e rejeições, valem no escopo e momento aprovados. O DOC-14 registra a trilha, mas não transforma proposta, referência editorial ou pendência em decisão. A decisão posterior expressa restringe ou substitui a anterior **somente no ponto que altera**.
2. **Titularidade por assunto:** RN → DOC-01; RF e indicadores → DOC-02; RNF → DOC-03; PER (ação, perfil, escopo, concessão, condições) → DOC-04; FLO → DOC-05; dados/invariantes → DOC-06; navegação → DOC-07; aparência → DOC-08; movimento → DOC-09; componentes de domínio → DOC-10; arquitetura de software → DOC-11; sequência/definição de concluído → DOC-12; testes/evidências/gates/homologação → DOC-13; decisões/alterações/pendências → DOC-14.
3. Documentos técnicos **materializam** contratos anteriores, não os revogam. Uma permissão não cria funcionalidade; uma rota ou componente não concede acesso; uma referência a RF/RN/PER/FLO não comprova a pertinência integral daquela associação. Segurança, proteção de dados e integridade aplicáveis são cumulativas.
4. Divergência puramente editorial: corrigir remissão, nome ou registro de versão no documento em revisão, registrar origem e alcance. Divergência de regra, estado, autorização, cardinalidade, identidade física, sequência, fórmula ou comportamento: **não escolher por implementação**; identificar itens envolvidos e bloquear apenas a operação dependente. Acionar responsável competente com alternativas e impacto. Não alterar o titular sem aprovação.
5. Em matéria indefinida, **não inventar** regra, transição, status, catálogo, destinatário, indicador, fórmula, limite institucional ou privilégio. Rejeitar ação não verificável; pode prosseguir trabalho independente com dados fictícios. A ausência de definição documental não autoriza tratar um teste como aprovado.

## 4. Referências operacionais obrigatórias (sem duplicar as especificações)

- **Identidade e contexto:** documento pertence a cliente, setor, projeto e caixa no cadastro; identificadores internos numéricos imutáveis são diferentes de códigos operacionais, etiqueta e ID técnico Auth. Recebimento físico novo exige novo cadastro/etiqueta, inclusive quando material retorna; correção cadastral não se confunde com nova entrada física. Fonte DOC-01/02/06.
- **Identificação:** caixa = letra + número positivo, mínimo de três dígitos; sequência por setor/projeto/composição. Etiqueta documental combina código setorial configurável, código de projeto 01–99 com dois dígitos, letra A–Z, sequencial de cinco dígitos e ano AAAA no fuso `America/Sao_Paulo`, sem separadores e sem número da caixa. Emissão transacional, reserva histórica, alerta aos 95000 e bloqueio após 99999. Fórmulas concretas de ID GPE e nomenclatura PDF dependem de configuração aprovada; ver Q02A. Fonte DOC-01/02/06, atos PC-01/EF-02.
- **Fluxo:** Cadastramento → Higienização → Digitalização → Validação → Remontagem → Controle de qualidade como sequência de referência obrigatória, com Arquivamento opcional conforme fluxo setorial. Respeitar versões e dependências aprovadas. Conclusão individual não encaminha automaticamente a caixa; caixa/documento mantêm dimensões independentes. Fonte DOC-01/05/06.
- **Execução e exceções:** atividade com tentativas e transições definidas; uma caixa regular ativa por estação, urgentes individuais sem limite artificial; a correção de reprovação opera somente na etapa anterior conforme decisão vigente, sem retorno distante inventado. Impedimento, selo, condição, localização, custódia, atribuição, status e presença não são intercambiáveis. Fonte DOC-01/04/05.
- **Remessas e devoluções:** recebimentos, conferências, divergências e quantidades distintas; devolução e saída física preservam custódia/histórico e dependências aplicáveis. HF-02.01–03 definem remessa 1:N recebimentos; aplicar DOC-06 v1.1 oficial. Fonte DOC-01/02/05/06.
- **Produção oficial:** seleção manual de caixas elegíveis após CQ e validações, registro diário por setor abrangendo vários projetos, inclusão/fechamento/ajustes autorizados, snapshots históricos, sem dupla contabilização e sem estante física de produção. Não confundir data de referência com instante do evento. Fonte DOC-01/02/05/06.
- **Autorização e segurança:** COL, SUP, SER, CG e ADM, com setor/etapa/ação e ajustes individuais onde admissíveis. ADM não herda ações operacionais; SUP pode registrar por executor sem impersonação; negar na incerteza. Backend, SQL/RPC/RLS e proteção de resposta são controles efetivos, não apenas ocultação de botões. Fonte DOC-03/04/06/11.
- **Experiência:** ambiente setorial de sete áreas, estação com cinco áreas, estantes de 40 posições (5×8), consulta de caixas em modal e documentos em drawer direito com rotas equivalentes; tema claro/escuro e movimento reduzido/desativado. Animação nunca confirma fato não persistido. Fonte DOC-07–10.
- **Tecnologia e entrega:** reconstrução independente em monólito modular Next.js/TypeScript, Supabase/PostgreSQL, contratos transacionais, histórico/outbox/SSE, fronteiras servidor e testes. Preservar módulos, limites e dependências DOC-11; seguir unidades UI-12 e gates DOC-12/13. Não iniciar produção ou migração sem autorização.

Esses resumos são **índices operacionais**: em divergência ou necessidade de detalhamento, consultar a ficha original completa e o registro de decisão correspondente.

## 5. Procedimento obrigatório da IA implementadora

**Entrada de cada unidade/subentrega:** (a) confirmar versão de cada fonte e decisão aplicável; (b) identificar UI-12, dependências e pendências P01–P09; (c) reunir RN/RF/RNF/PER/FLO/ENT/AI/DS/MOT/DC/AT/TH pertinentes por **ação concreta**, distinguindo relação direta, condicional e transversal; (d) registrar escopo e comportamento esperado, invariantes e critérios observáveis; (e) confirmar isolamento, dados sintéticos e autorização do ambiente.

**Execução:** implementar apenas contrato aprovado na ordem e nas fronteiras DOC-11/12. Para cada comando, validar identidade, permissão efetiva e escopo no servidor e, na unidade transacional, condições concorrentes, histórico/auditoria e emissão após commit; reconciliar resultado desconhecido antes de repetir. Interface e animação não alteram a autoridade. Para consultas, minimizar dados enviados, validar escopo e revalidar após troca de autorização. A IA pode escolher detalhes reversíveis de engenharia dentro dos contratos; registrar ADR/decisão técnica quando relevante e pedir aprovação se implicar mudança estrutural/normativa ou contratação.

**Saída verificável:** vínculo de código/migração/commit a UI-12 e contratos, testes selecionados e efetivamente executados com resultado e evidência DOC-13, análise de impacto, atualização de documentação quando estritamente necessária e registro de bloqueios. Testes não executados permanecem `NAO_EXECUTADO`/`BLOQUEADO`; mock não comprova SQL, RLS, desempenho, restauração nem homologação. Uma unidade só se conclui quando passa os gates aplicáveis. Registros de falhas e condicionantes não devem ser suprimidos por aparência de progresso.

**Autonomia:** continuar partes independentes sem pedir confirmação repetida; consolidar questões humanas no menor número possível de decisões objetivas, com referências, alternativas, risco e recomendação. Nunca interpretar silêncio como autorização. Não atualizar requisitos para fazer teste passar; não iniciar uso de dados reais, implantação, destruição de dados ou aprovação institucional autonomamente.

## 6. Sequência de implementação e pontos de controle

Adotar **integralmente** as dependências de DOC-12 §3–4, sem reordená-las por este resumo:

| Faixa | Unidades e finalidade | Condição central |
|---|---|---|
| Fundação | UI-12-01–03: repositório/CI; persistência transversal; identidade/autorização | versões, isolamento, SQL/RLS, sessões e permissões testados |
| Apresentação e infraestrutura | UI-12-04–07: design/movimento; domínio/navegação; configurações; comunicação | módulos independentes avançam com fixtures; integração autorizada |
| Operação documental | UI-12-08–11: remessas; caixas/documentos; execução; CQ/urgências | UI-12-08 depende da aprovação do DOC-06 v1.1 e dos testes pertinentes |
| Produção e saídas | UI-12-12A/12B: produção e devolução/custódia | integridade histórica e elegibilidade, dependências de remessa e fluxo |
| Consolidação | UI-12-13–15: análises, regressão/segurança/desempenho, homologação/implantação | evidências reais, decisões institucionais e liberação distinta da homologação |

A nomenclatura numérica de UI-12-01 a UI-12-15 inclui as ramificações **12A e 12B**, totalizando **16 unidades**. Dependências devem ser aferidas na tabela original, não apenas por estas faixas. Em particular, UI-12-04 pode iniciar após 01, UI-12-07 após 02/03, e subentregas isoladas podem ser realizadas sem declarar concluída a unidade dependente.

## 7. Pendências e decisão de prontidão

O inventário, origem, impacto, resolução e bloqueios por unidade constam do **DOC-14 v3.0 §§16–18**, que mantém **P01–P09, INC-01/INC-02, Q, LD, L05, AI/DS/MOT/DC/AT/TH**. A síntese é:


| Pendência | Estado após deliberação | Condição residual |
|---|---|---|
| P01 / INC-01 | Resolvida quanto à vigência atual | Divergência histórica v1.0/v1.1 preservada, sem certificação retroativa. |
| P02 / INC-02 | Decisão resolvida; modelo corrigido no DOC-06 v1.1 oficial | Revisão aprovada; testes de persistência, saldos, escopo e idempotência. |
| P03a | Diretriz resolvida | Fórmulas reais e códigos antes da emissão dependente. |
| P03b | Resolvida normativamente | Testar impedimento e ausência de retorno distante. |
| P03c | Diretriz resolvida | Calendário real, turnos e parâmetros técnicos antes do uso. |
| P03d | Diretriz resolvida | Política institucional de retenção, limites técnicos e modelos específicos quando aplicáveis. |
| P04 | Técnica aberta | Evidências de segurança e integridade. |
| P05 | Diretriz resolvida | Capacidade, limites, região, recuperação, RPO/RTO e autorização de eventual contratação. |
| P06 | Encerrada por decisão de não migrar | Testar inicialização limpa; migrações SQL de esquema continuam obrigatórias. |
| P07 | Aberta | Verificação dirigida das limitações históricas e semânticas. |
| P08 | Aberta | Implementação e testes efetivos. |
| P09 | Aberta | Autorizações institucionais e homologação. |

**Parecer:** apto para iniciar a implementação com condicionantes. Não há decisão de negócio pendente que impeça a fundação. Nenhum teste ou homologação foi realizado.

## 8. Governança, mudança e rastreabilidade

**Fonte estável:** manter DOC-00–14 em Markdown versionado no Git, nomes lógicos constantes, revisão por commit e histórico de aprovações em DOC-14. Não replicar catálogos em DOC-00. Para mudança: abrir registro com ID estável, fonte/titular, comportamento atual, proposta, impacto em RN/RF/RNF/PER/FLO/ENT/AI/DS/MOT/DC/AT/PI/TH, decisão/autoridade, versão e testes afetados. Alterações exclusivamente editoriais podem ser corrigidas com justificativa rastreável, sem elevar versão não necessária. Alteração material só produz vigência após aprovação e atualização coordenada do documento titular e consumidores indispensáveis.

**Rastreabilidade mínima por implementação:** `decisão e fonte titular → contrato concreto → UI-12/caso de uso → migração/código/commit → CT-13/CT-AT/CT-MOT/CT-DC aplicáveis → execução EX-13 e evidência EV-13 → aceitação`. Vínculo referencial não comprova cobertura semântica; manter estados separados de especificado, implementado, executado e aprovado. Preserve histórico, rejeições, valores antigos e justificativas. Confirmação funcional, homologação técnica e autorização institucional são marcos distintos.

**Divergências:** registrar no DOC-14; corrigir diretamente erro sem mudança de sentido; para conflito material, suspender apenas a parcela, apresentar decisão ao responsável e atualizar fontes após aprovação. Não apagar pendência porque o planejamento prevê resolvê-la depois. Descontinuidade de ferramenta/versão externa exige análise técnica, teste de compatibilidade e aprovação se mudar arquitetura ou recursos institucionais.

## 9. Auditoria desta edição e limites

A presente versão foi elaborada com consulta aos 15 arquivos Markdown anexados. A revisão verificou catálogo e versões, titulares normativos, principais vínculos entre normas e módulos, especificações/decisões técnicas DOC-06–13, pendências estruturantes e gates de implementação. Os detalhes, verificações de identificadores, inventário de fontes e limitações estão no DOC-14 §§14–19. Não foram fornecidos integralmente os 1.484 fólios históricos ou emitidos registros independentes de todas as reestruturações; não se reivindica certificação individual de cada remissão histórica. Nesta revisão foi preparada alteração material do DOC-06 e complemento normativo transversal registrado no DOC-14 §21; não houve execução de aplicação ou testes.

## Anexo A — Registro desta preparação para aprovação

- **Evento:** preparação conjunta do DOC-00 v3.0, DOC-14 v3.0 e DOC-06 v1.1, em 19/12/2026.
- **Objeto:** consolidar direção normativa, atualizar índices de documentos, registrar decisões posteriores e auditar prontidão, preservando fontes.
- **Situação histórica da preparação:** minuta sob análise antes da aprovação expressa.
- **Emissão oficial:** autorizada pela aprovação expressa de 19/12/2026; registro incorporado ao final.

## Anexo B — Diretrizes aprovadas de harmonização

| Decisão | Resposta | Norma aprovada |
|---|---|---|
| HF-01.01 | A | Ratificar DOC-00–05/14 v2.0 como base aprovada; corrigir cabeçalhos sem retroagir emissão histórica. |
| HF-02.01 | A | Remessa 1:N recebimentos físicos independentes. |
| HF-02.02 | A | Entrega física pode conter várias remessas; registrar separadamente, sem entidade transporte. |
| HF-02.03 | A | ID interno independente por recebimento; manter código da remessa, data, responsável e quantitativos. |
| HF-03.01 | B | Configurar fórmulas por projeto no mecanismo parametrizável, preservando precedência aprovada. |
| HF-03.02 | A | Bloquear geração e confirmação dependente de fórmula ausente; preservar registro do fato físico. |
| HF-03.03 | A | Normalização configurável por fórmula, respeitando padrões fixos. |
| HF-04.01 | A | Registrar impedimento e encaminhar à autoridade competente; não permitir retorno distante nem criar permissão. |
| HF-05.01 | A | Feriados cadastrados manualmente por administração autorizada. |
| HF-05.02 | C | Calendário institucional com exceções setoriais; preservar turnos aprovados. |
| HF-05.03 | Aprovar | IA define parâmetros de conectividade por testes, sem efeitos automáticos sobre atribuição, atividade ou produtividade. |
| HF-06.01 | B | Retenção parametrizável; eliminação automática desabilitada até política institucional aprovada. |
| HF-06.02 | A | Produção oficial contabiliza somente páginas válidas, excluindo imagens descartadas. |
| HF-06.03 | A | Relatórios previstos com Design System; incorporar modelos institucionais quando disponibilizados. |
| HF-06.04 | Aprovar | Somente catálogo aprovado; detalhamento técnico sem alterar significado. |
| HF-07.01 | A | Planos gratuitos Vercel/Supabase inicialmente, se suficientes; contratação posterior exige autorização. |
| HF-07.02 | Aprovar | IA dimensiona por estimativas e testes de capacidade, carga, armazenamento e conexões. |
| HF-07.03 | B | Desenvolver e testar recuperação; definir RPO/RTO e política definitiva antes da homologação. |
| HF-08.01 | A | Base nova sem migração de dados anteriores; cadastros novos autorizados. |
| HF-08.02 | Rejeitar | Observação expressa: não haverá reaproveitamento do código anterior. Implementação nova, sem copiar código; documentação aprovada é referência. |

Aplicar estas decisões aos contratos anteriores somente nos pontos expressamente alterados. DOC-14 §21 registra impactos e condições residuais.


## Anexo — Registro de emissão oficial

- Data: 19/12/2026.
- Aprovação expressa do conjunto DOC-00 v3.0, DOC-06 v1.1 e DOC-14 v3.0: “Documentos aprovados”.
- Arquivo emitido: `SROD-DOC-00_v3.0.md`.
- SHA-256 da minuta aprovada: `eb0090585957d9d3b304e5d5314ddeb63968d1b44bc3e869294c30ac3bc475c5`.
- Alterações de emissão: situação, vigência, referências editoriais e registro de aprovação; preservadas as decisões HF e as limitações residuais. Registros anteriores de preparação e emissão são históricos.
- Aprovação documental não constitui homologação técnica, certificação semântica integral ou autorização de implantação. Próxima unidade: UI-12-01, conforme DOC-12 e DOC-13.
