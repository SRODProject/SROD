# SROD-DOC-05 — Fluxos e Processos Operacionais

**Versão:** 2.0 | **Data:** 18/12/2026 | **Situação:** reestruturação para aprovação; não substitui a edição oficial até aprovação expressa.

**Fonte:** SROD-DOC-05_v1.0.md. **Destino:** `docs/SROD-DOC-05.md`.

Procedimentos operacionais e administrativos. FLO-001–059 e sufixos P/A/E/V preservados. MP é agrupamento editorial. Autorizações concretas: DOC-04; requisitos: DOC-02; garantias transversais: DOC-03. Texto e tabelas prevalecem sobre diagramas.

Aplicar o conjunto DOC-00 a DOC-05 e DOC-14. IDs preservados; decisões posteriores expressas prevalecem no próprio escopo. Não inferir autorização, regra ou requisito a partir de associação editorial. Conflitos e pendências impeditivas devem ser resolvidos antes de implementar a parte afetada. As limitações anteriores permanecem (DOC-14 §12.2). Menções a emissões, auditorias e versões anteriores são históricas, não certificações desta reestruturação. Referências a seções suprimidas devem ser consultadas na versão-fonte identificada no cabeçalho.

## 4–6. Convenções, modelo e atores

MP = agrupamento editorial; FLO = processo/procedimento; P = passo; A = alternativa; E = exceção; V = cenário. Identificadores globais estáveis, não reutilizáveis. Texto e tabelas prevalecem sobre diagramas. Referências diretas, condicionais e transversais serão distinguidas na auditoria.
Identidade, execução, atribuição, custódia/localização, condições especiais e produção são dimensões independentes. Recebimento físico, cadastramento, execução, produção oficial e devolução não são sinônimos. Produção não é etapa. Fluxo regular exige dependências da versão aplicável; devolução regular exige conclusão das etapas e produção confirmada.
COL, SUP, SER, CG e ADM conforme DOC-04. Ações próprias, operacionais, administrativas e técnicas mantêm seus domínios. Negar individual prevalece; não presumir concessão I, nem superioridade automática. Aplicar a autorização concreta; condições cumulativas não são permissões isoladas. As permissões relacionadas são referências de ações possíveis, não concessão cumulativa. PER-284–293 aprovadas na CA05 e emitidas no DOC-04 v1.1 em 18/12/2026.

## 7. Catálogo de processos operacionais

Condições comuns: confirmar somente a ação concreta autorizada (FLO-055). Consulta não constitui mutação; aplicar a unidade expressa do §10/FLO-056, sem presumir atomicidade do agrupamento. Resultado desconhecido exige FLO-057 antes de repetir. Registrar fato confirmado, autoria, momento, justificativa e valores anteriores quando exigidos (FLO-050/053). Notificar apenas acontecimentos previstos no §11.A; revalidar destinatário e conteúdo, não notificar mera tentativa; falhas, alertas e ocorrências temporais efetivamente constatados seguem condições próprias. Aplicar as RNF transversais e condicionais do DOC-03 à natureza da operação, sem converter consulta em mutação. Nenhuma transição adicional é presumida.
Cada ficha conserva as condições e passos específicos; associações secundárias não estão certificadas. Os cenários recuperados do RF são referências para validação, não testes executados.
### MP-01 — Preparação institucional e configuração operacional
#### FLO-001 — Configurar contexto institucional
**Atores:** Administrador global para cliente/setor; administrador no contexto para projeto/composição; autoridade operacional adicional se PER-063 afetar materiais.
**PER:** PER-023, PER-024, PER-025, PER-026, PER-027, PER-028, PER-029, PER-030, PER-031, PER-032, PER-033, PER-034, PER-035, PER-036, PER-037, PER-038, PER-039, PER-040, PER-041, PER-042, PER-043, PER-044, PER-045, PER-046, PER-063.
    - Condições especiais (somente na ação concreta): PER-063: Analisar dependências; exigir privilégio administrativo específico e, se afetar materiais, autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10.
**Pré-condições:** Configurações por entidade e ação; exclusão só se admitida; PER-063 exige domínio operacional adicional quando afetar materiais.
**Entradas:** Entidade, código, nome, vínculos e dependências.
**Fluxo principal:** 
- FLO-001.P01 — Selecionar entidade institucional e ação concreta.
- FLO-001.P02 — Verificar unicidade e vínculos no contexto.
- FLO-001.P03 — Validar impacto em materiais existentes e necessidade de autorização cumulativa.
- FLO-001.P04 — Confirmar configuração e preservar histórico.
**Fluxos alternativos:** FLO-001.A01 — Consulta 023/029/035/041 sem mutação; cadastro 024/030/036/042; alteração 025/031/037/043; desativação 026/032/038/044; reativação 027/033/039/045; exclusão 028/034/040/046 somente admitida; correção estrutural 063.
**Fluxos de exceção:** FLO-001.E01 — Código já emitido não muda ordinariamente; bloquear exclusão incompatível com histórico.
**Transições operacionais:** Configuração da entidade confirmada sem modificar etiquetas emitidas.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-001; RN primárias recuperadas: RN-001, RN-002, RN-003, RN-004, RN-005, RN-006;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-039, RNF-045, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.02, PC-01.03, PC-01.04, PC-01.07, PC-06.01, DOC04:05.01, DOC04:05.02, DOC04:05.03, DOC04:05.04, DOC04:05.10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-001.V01 — RF-001 / RN-003 e RN-006: impedir configuração de composição incompatível com projeto/setor; preservar vínculos válidos. O cenário de cadastramento avulso de RF-001 é integrado com FLO-011, não uma operação administrativa desta ficha.
- FLO-001.V02 — Tentar alterar código já utilizado pela via ordinária: impedir.

#### FLO-002 — Configurar identificadores derivados
**Atores:** Administrador autorizado no setor do projeto.
**PER:** PER-057, PER-058, PER-059, PER-060, PER-061, PER-062.
**Pré-condições:** Identificar projeto e configuração aplicável; distinguir configuração, publicação e regeneração de registros existentes (C-011).
**Entradas:** Projeto, campos, obrigatoriedade, fórmulas e prévia.
**Fluxo principal:** 
- FLO-002.P01 — Selecionar projeto e configuração de metadados ou fórmula.
- FLO-002.P02 — Validar campos, obrigatoriedade e regras de geração.
- FLO-002.P03 — Publicar configuração para novos registros.
- FLO-002.P04 — Preservar versões existentes e encaminhar migração ou regeneração expressa quando necessária.
**Fluxos alternativos:** FLO-002.A01 — Consultar 057/060; configurar 058/061; publicar separadamente 059/062; regeneração remete FLO-012.
**Fluxos de exceção:** FLO-002.E01 — Fórmula inválida ou prévia incompatível impede publicação; não regenerar registros anteriores.
**Transições operacionais:** Nova versão aplicável aos novos registros, versões anteriores preservadas.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Exaustão ou alerta antecipado de sequencial.
**Referências:** RF-008; RN primárias recuperadas: RN-029, RN-030, RN-031;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-039, RNF-040, RNF-043, RNF-045, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.09, PC-01.12, PC-01.13, DOC04:05.08, DOC04:05.10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-002.V01 — RF-008: Alterar fórmula de ID GPE: validar prévia e publicar versão; registros anteriores não mudam automaticamente; edição direta rejeitada.
- FLO-002.V02 — Publicar fórmula alterada e verificar que identificadores anteriores não mudam.

#### FLO-003 — Administrar catálogo de etapas
**Atores:** Administrador autorizado do catálogo central.
**PER:** PER-047, PER-048, PER-049, PER-050, PER-051, PER-052.
**Pré-condições:** Distinguir gestão do catálogo de etapas da execução de versões anteriores; preservar histórico e dependências.
**Entradas:** Etapa, identidade, configuração, dependências e versões.
**Fluxo principal:** 
- FLO-003.P01 — Consultar catálogo central de etapas.
- FLO-003.P02 — Identificar inclusão, alteração ou desativação autorizada.
- FLO-003.P03 — Verificar dependências e versões em uso.
- FLO-003.P04 — Confirmar ação sem impedir execução de versões anteriores válidas.
**Fluxos alternativos:** FLO-003.A01 — Consultar 047; cadastrar 048; alterar 049; desativar 050; reativar 051; excluir 052 se admitido.
**Fluxos de exceção:** FLO-003.E01 — Etapa em uso histórico não pode ser eliminada de modo a inviabilizar versões anteriores.
**Transições operacionais:** Catálogo atualizado sem invalidar execução anterior.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-011; RN primárias recuperadas: RN-045, RN-046, RN-047;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-045, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.08, DOC04:05.05; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-003.V01 — RF-011: Desativar etapa utilizada: impedir nova inclusão, preservar versões anteriores; excluir etapa com histórico: rejeitar.
- FLO-003.V02 — Desativar etapa usada em versão vigente para materiais existentes: preservar sua execução aplicável.

#### FLO-004 — Configurar, publicar e migrar versões de fluxo
**Atores:** Administrador no setor; autoridade operacional adicional na migração de materiais.
**PER:** PER-053, PER-054, PER-055, PER-056.
    - Condições especiais (somente na ação concreta): PER-056: Exige cumulativamente privilégio administrativo e autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10; validar compatibilidade e preservação.
**Pré-condições:** Configurar e publicar não equivale a migrar; PER-056 exige cumulativamente privilégios administrativo e operacional.
**Entradas:** Setor, etapas, dependências, versão anterior e proposta, materiais e equivalências.
**Fluxo principal:** 
- FLO-004.P01 — Selecionar setor e configuração de fluxo.
- FLO-004.P02 — Validar dependências mínimas e etapas do catálogo.
- FLO-004.P03 — Publicar nova versão quando houver mudança estrutural.
- FLO-004.P04 — Se houver migração, analisar equivalências e obter autorizações cumulativas.
- FLO-004.P05 — Preservar atividades válidas e registrar obrigações novas.
**Fluxos alternativos:** FLO-004.A01 — Consultar 053; configurar 054; publicar 055; migrar 056 somente com condições cumulativas.
**Fluxos de exceção:** FLO-004.E01 — Dependência mínima ausente impede publicação; migração incompatível impede confirmação.
**Transições operacionais:** Nova versão publicada ou migração expressa registrada com atividades válidas preservadas.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-010, RF-012; RN primárias recuperadas: RN-035, RN-036, RN-037, RN-038, RN-039, RN-040, RN-041, RN-042, RN-043, RN-044, RN-048, RN-049, RN-050, RN-051, RN-052;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-045, RNF-050, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.01, PC-02.02, PC-02.03, PC-02.06, PC-02.07, PC-02.08, DOC04:05.06, DOC04:05.07, DOC04:05.09, DOC04:AUD-10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-004.V01 — RF-010: Tentar publicar fluxo sem CQ ou com Validação antes de Digitalização: rejeitar; fluxo anterior continua determinando adjacências dos materiais vinculados.
- FLO-004.V02 — RF-012: Publicar versão estrutural: caixas anteriores mantêm versão; migração autorizada preserva somente atividades equivalentes válidas.
- FLO-004.V03 — Publicar versão sem dependência obrigatória: impedir.

#### FLO-005 — Manter catálogos de motivos
**Atores:** Administrador com privilégio específico; sistema valida contexto e dependências.
**PER:** PER-259, PER-260, PER-261, PER-262, PER-263, PER-264, PER-284, PER-285, PER-286, PER-287, PER-288, PER-289.
**Pré-condições:** Catálogo e item identificados; ação autorizada, contexto aplicável e significado preservado.
**Entradas:** Categoria/tipo, motivo, contexto, aplicabilidade, descrição, justificativa e impacto quando exigidos.
**Fluxo principal:** 
- FLO-005.P01 — Selecionar catálogo e contexto.
- FLO-005.P02 — Identificar inclusão, correção editorial, mudança semântica, desativação ou reativação.
- FLO-005.P03 — Validar autorização específica e impacto.
- FLO-005.P04 — Confirmar ação preservando identidade e registros anteriores.
- FLO-005.P05 — Impedir exclusão e novas seleções de itens indisponíveis.
**Fluxos alternativos:** FLO-005.A01: inclusão ou correção editorial com PER-260/262/264; FLO-005.A02: mudança semântica cria novo motivo; FLO-005.A03: desativar com PER-284/286/288; FLO-005.A04: reativar com PER-285/287/289.
**Fluxos de exceção:** FLO-005.E02: negar exclusão ou mudança de significado no registro utilizado; FLO-005.E03: item reativado sob categoria inativa permanece indisponível. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Condições das decisões DOC05 e CA05 aprovadas. Aplicar FLO-055.
**Transições operacionais:** Item disponível ou indisponível conforme ação e contexto; identidade e histórico preservados.
**Unidade de integridade:** Uma operação de configuração do item e seus vínculos obrigatórios; não presumir alteração de ocorrências.
**Referências:** RF-033, RF-036, RF-041; RN primárias recuperadas: RN-135, RN-136, RN-137, RN-138, RN-152, RN-153, RN-154, RN-155, RN-170, RN-171, RN-172, RN-173, RN-174, RN-175, RN-176;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-045, RNF-094, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC05:02.06, 02.11–13; DOC05:03.14, 03.19–21; CA05-01–07. Incidência condicionada à ação concreta.
**Cenários de validação:** 
- FLO-005.V01 — RF-033: Reprovar documento elegível sem motivo ou observação: rejeitar; reprovação válida preserva tentativa e autoria.
- FLO-005.V02 — RF-036: Interromper atividade em execução com motivo válido: registrar interrupção; não solicitar justificativa pessoal sensível.
- FLO-005.V03 — RF-041: Registrar divergência aberta: preservar valores e histórico; não bloquear operação exclusivamente por sua existência.
- FLO-005.V90 — Desativar motivo em uso: impedir novas seleções e manter registros existentes; reativar sob categoria inativa: não disponibilizar.

### MP-02 — Recebimento, conferência e remessas

#### FLO-006 — Registrar remessa e recebimentos, inclusive entregas parciais
**Atores:** Responsável autorizado pelo recebimento e conferência no setor.
**PER:** PER-066, PER-067, PER-068, PER-074, PER-075, PER-089.
**Pré-condições:** Distinguir remessa, recebimento, recebimento complementar, conferência e correção ordinária; quantidades independentes; RF-043 é restrição compartilhada com saída.
**Entradas:** Remessa, cliente/setor/projeto, quantitativos declarados e recebidos, acontecimento físico.
**Fluxo principal:** 
- FLO-006.P01 — Identificar contexto da remessa e informações declaradas.
- FLO-006.P02 — Registrar acontecimento físico inicial ou complementar e respectivos quantitativos.
- FLO-006.P03 — Conferir material e preservar valores informados e recebidos separadamente.
- FLO-006.P04 — Identificar divergências efetivas e confirmar o acontecimento sem duplicar entradas.
**Fluxos alternativos:** FLO-006.A01 — Cadastrar 074; recebimento inicial 067; complementar 075; conferência 068; correção ordinária 089; consulta 066.
**Fluxos de exceção:** FLO-006.E01 — Configuração inválida impede emissão de identificador, não apaga entrada física; diferença transitória não é automaticamente divergência.
**Transições operacionais:** Cada acontecimento físico confirmado separadamente, saldo e origem preservados.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Divergência identificada (quando constatada e registrada).
**Referências:** RF-038, RF-040; RN primárias recuperadas: RN-159, RN-160, RN-161, RN-162, RN-165, RN-166, RN-167, RN-168, RN-169;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-041, RNF-044, RNF-047, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.01, PC-04.02, PC-04.03, PC-04.04, PC-04.05, PC-04.21, PC-06.02, PC-06.08, DOC04:06.01, DOC04:06.08; blocos DOC05/CA05 relacionados: 02.
**Cenários de validação:** 
- FLO-006.V01 — RF-038: Registrar recebimento parcial: manter identidade da remessa; ausência de configuração válida de identificador não apaga entrada física efetiva.
- FLO-006.V02 — RF-040: Consultar quantidade desconhecida: não apresentar zero; cadastrar material já recebido: não aumentar recebimento físico.
- FLO-006.V03 — Registrar duas entregas parciais e verificar ausência de duplicidade de entrada.

#### FLO-007 — Disponibilizar materiais para cadastro
**Atores:** Responsável operacional com PER-080.
**PER:** PER-080.
**Pré-condições:** Disponibilização não equivale à conclusão cadastral; somente material apto.
**Entradas:** Material recebido, remessa, conferência e condições de disponibilização.
**Fluxo principal:** 
- FLO-007.P01 — Consultar materiais recebidos e condições de disponibilização.
- FLO-007.P02 — Validar aptidão e identificação do conjunto.
- FLO-007.P03 — Confirmar disponibilização para cadastramento sem declarar cadastro concluído.
**Fluxos alternativos:** FLO-007.A01 — Disponibilizar somente conjunto apto; tratar divergência pelo FLO-008 quando pertinente.
**Fluxos de exceção:** FLO-007.E01 — Impedimento real de identificação ou elegibilidade exige tratamento, não bloqueio indiscriminado por divergência.
**Transições operacionais:** Material disponível ao cadastro, sem encerramento cadastral.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Nova remessa disponibilizada.
**Referências:** RF-039; RN primárias recuperadas: RN-163, RN-164;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-036, RNF-038, RNF-044.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.06, DOC04:06.03; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-007.V01 — RF-039: Disponibilizar parte recebida e identificada com conferência geral em curso: permitir se autorizado, mantendo situação restante.
- FLO-007.V02 — Disponibilizar material elegível com divergência não impeditiva: não bloquear só pela divergência.

#### FLO-008 — Registrar, analisar, resolver e reabrir divergências
**Atores:** Registrador autorizado PER-076; responsáveis por análise, esclarecimento, resolução e reabertura conforme PER-077/078/069/079.
**PER:** PER-069, PER-076, PER-077, PER-078, PER-079, PER-263, PER-264.
**Pré-condições:** Remessa identificada, dados comparáveis ou constatação humana, motivo disponível; autorização da ação concreta.
**Entradas:** Valores originais, conjunto comparável, tipo, motivo, observação quando exigida, justificativa de resolução.
**Fluxo principal:** 
- FLO-008.P01 — Constatar divergência em dados comparáveis ou conferência humana.
- FLO-008.P02 — Selecionar tipo e motivo aplicáveis e registrar observação quando exigida.
- FLO-008.P03 — Registrar ocorrência individual preservando dados originais.
- FLO-008.P04 — Analisar e solicitar esclarecimento quando necessário.
- FLO-008.P05 — Formalizar resolução justificada ou reabrir mediante autorização específica.
**Fluxos alternativos:** FLO-008.A01: detecção automática conclusiva; FLO-008.A02: registro manual autorizado; FLO-008.A03: esclarecer e retornar à análise; FLO-008.A04: resolver com justificativa; FLO-008.A05: reabrir autorizadamente.
**Fluxos de exceção:** FLO-008.E02: quantidade esperada ausente não equivale a zero; FLO-008.E03: entrega parcial inferior ainda não comprova falta; FLO-008.E04: divergência aberta não bloqueia isoladamente. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Distinguir registrar, analisar, esclarecer, resolver, reabrir; configuração do catálogo separada da operação; manutenção indefinida bloqueada. Aplicar FLO-055.
**Transições operacionais:** Ocorrência individual, situação e tratamento preservados; resolução não sobrescreve valores originais.
**Unidade de integridade:** Cada divergência e ação correspondente; não pressupor confirmação conjunta de todas.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Divergência identificada.
**Referências:** RF-041; RN primárias recuperadas: RN-170, RN-171, RN-172, RN-173, RN-174, RN-175, RN-176;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-094, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.07, PC-04.08, DOC04:05.10, DOC04:06.02, DOC04:AUD-09; blocos DOC05/CA05 relacionados: 02.
**Cenários de validação:** 
- FLO-008.V01 — RF-041: Registrar divergência aberta: preservar valores e histórico; não bloquear operação exclusivamente por sua existência.
- FLO-008.V90 — Recebimento parcial inferior sem conclusão: não gerar falta só pela diferença; motivo genérico sem descrição: negar; resolver sem justificativa: negar.

#### FLO-009 — Encerrar e reabrir cadastro de remessa
**Atores:** Responsável com PER-070 ou PER-088.
**PER:** PER-070, PER-088.
**Pré-condições:** Encerramento e reabertura cadastral independentes; divergência formalmente tratada pode aguardar esclarecimento; não confundir com C-040.
**Entradas:** Remessa, caixas, documentos, divergências e justificativa de reabertura.
**Fluxo principal:** 
- FLO-009.P01 — Conferir conjunto cadastrado e divergências formalmente tratadas.
- FLO-009.P02 — Confirmar encerramento cadastral sem confundir com encerramento definitivo.
- FLO-009.P03 — Se houver nova inclusão admissível, reabrir expressamente e preservar registros anteriores.
**Fluxos alternativos:** FLO-009.A01 — Encerrar 070; reabrir 088 para inclusão admissível.
**Fluxos de exceção:** FLO-009.E01 — Divergência sem tratamento formal impede encerramento; aguardando esclarecimento formalmente tratada pode ser admitida.
**Transições operacionais:** Situação cadastral encerrada ou reaberta, distinta da logística definitiva.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-042, RF-043; RN primárias recuperadas: RN-177, RN-178, RN-179, RN-180, RN-181, RN-182;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-050, RNF-094.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.09, PC-04.10, DOC04:06.07; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-009.V01 — RF-042: Encerrar cadastro de remessa após tratamento formal: manter divergências aguardando esclarecimento separadas; reabertura registra autoria.
- FLO-009.V02 — RF-043: Registrar referência externa de comprovante: permitir metadado pertinente, não anexar arquivo comprobatório.
- FLO-009.V03 — Encerrar com divergência aguardando esclarecimento formalmente tratada e conferir condições específicas.

### MP-03 — Cadastramento e identificação

#### FLO-010 — Constituir e identificar caixa
**Atores:** Responsável cadastral autorizado.
**PER:** PER-081, PER-083, PER-084.
**Pré-condições:** Constituição, renumeração e composição; correção excepcional compartilhada com C-011; preservar etiqueta e posição histórica.
**Entradas:** Remessa, composição, número de caixa, vínculos e posição.
**Fluxo principal:** 
- FLO-010.P01 — Identificar remessa e composição aplicável.
- FLO-010.P02 — Constituir caixa com numeração válida e identidade persistente.
- FLO-010.P03 — Conferir posição virtual derivada.
- FLO-010.P04 — Se necessário, alterar número ou composição pela ação específica e registrar reorganização física.
**Fluxos alternativos:** FLO-010.A01 — Constituir 081; alterar numeração 083; composição 084 quando permitido.
**Fluxos de exceção:** FLO-010.E01 — Número incompatível ou alteração que comprometa identidade impede confirmação.
**Transições operacionais:** Caixa identificada e vinculada sem contabilizar nova entrada física por constituição interna.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-004, RF-005; RN primárias recuperadas: RN-015, RN-016, RN-017, RN-018, RN-019, RN-020, RN-021, RN-022;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-039, RNF-040, RNF-041, RNF-044.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.04, PC-01.08, PC-01.15, DOC04:06.04, DOC04:06.05; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-010.V01 — RF-004: Cadastrar F001 e F1000 no mesmo contexto: aceitar números válidos; repetir F001 no mesmo setor/projeto: rejeitar.
- FLO-010.V02 — RF-005: Renumerar caixa não devolvida com autorização: manter ID e etiquetas; tentar reutilizar número cancelado ou alterar letra ordinariamente após primeiro documento: rejeitar.
- FLO-010.V03 — Constituir caixa interna de avulsos sem aumentar caixas fisicamente recebidas.

#### FLO-011 — Cadastrar documentos e encerrar caixa
**Atores:** Responsável cadastral autorizado.
**PER:** PER-082, PER-086, PER-087.
**Pré-condições:** Cadastro, encerramento e reabertura distintos; geração de identificador é efeito do sistema, não nova autorização humana.
**Entradas:** Caixa, versão de fluxo, metadados, composição e configuração de etiqueta.
**Fluxo principal:** 
- FLO-011.P01 — Selecionar caixa apta e versão aplicável.
- FLO-011.P02 — Validar metadados e capacidade de identificação.
- FLO-011.P03 — Gerar identidade e etiqueta pela configuração válida.
- FLO-011.P04 — Confirmar cadastro individual.
- FLO-011.P05 — Encerrar caixa expressamente após conferência do conjunto.
- FLO-011.P06 — Reabrir somente mediante operação autorizada.
**Fluxos alternativos:** FLO-011.A01 — Cadastrar individualmente 082; encerrar caixa 086; reabrir 087.
**Fluxos de exceção:** FLO-011.E01 — Metadado obrigatório ausente ou configuração inválida impede cadastro; não fabricar identificador.
**Transições operacionais:** Cadastro individual confirmado, encerramento ou reabertura explícitos.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Exaustão ou alerta antecipado de sequencial (quando ocorrer).
**Referências:** RF-003, RF-006, RF-007, RF-013, RF-087; RN primárias recuperadas: RN-013, RN-014, RN-023, RN-024, RN-025, RN-026, RN-027, RN-028, RN-053, RN-054, RN-371, RN-372, RN-373, RN-374, RN-375;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-039, RNF-040, RNF-041, RNF-042, RNF-044, RNF-045.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.01, PC-01.02, PC-01.03, PC-01.04, PC-01.05, PC-01.06, PC-01.12, PC-02.04, PC-02.09, PC-02.10, PC-06.01, DOC04:06.04, DOC04:06.06, DOC04:06.07; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-011.V01 — RF-003: Criar entidades sucessivas com lacuna de sequência: IDs distintos e imutáveis, sem exigir preenchimento da lacuna.
- FLO-011.V02 — RF-006: Emitir etiqueta com código setorial de largura configurada: concatenar projeto, composição, cinco dígitos e ano, sem número de caixa; impedir reutilização histórica.
- FLO-011.V03 — RF-007: Alcançar 95000: comunicar alerta; após emissão de 99999, impedir nova etiqueta no escopo até configuração autorizada.
- FLO-011.V04 — RF-013: Encerrar cadastramento de caixa: exigir ação explícita; reabrir sem autorização: rejeitar; não encerrar remessa automaticamente.
- FLO-011.V05 — RF-087: Publicar versão de metadados com novo campo obrigatório: preservar cadastro anterior; rejeitar valor inválido no novo cadastro.
- FLO-011.V06 — Tentar cadastrar documento avulso sem caixa: impedir.

#### FLO-012 — Corrigir cadastro e identificadores
**Atores:** Responsável cadastral; administrador e autoridade operacional conforme correção estrutural.
**PER:** PER-085, PER-090, PER-091, PER-092, PER-093, PER-063.
    - Condições especiais (somente na ação concreta): PER-063: Analisar dependências; exigir privilégio administrativo específico e, se afetar materiais, autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10.
**Pré-condições:** Correção ordinária, excepcional, substituição de registro, regeneração; não duplicar entrada física; PER-063 somente quando aplicável a correção estrutural.
**Entradas:** Registro, campo incorreto, etiqueta, valores anteriores e justificativa.
**Fluxo principal:** 
- FLO-012.P01 — Identificar campo ou entidade incorreta e dependências.
- FLO-012.P02 — Distinguir correção ordinária, regeneração e substituição excepcional.
- FLO-012.P03 — Validar autorização específica e impacto na etiqueta.
- FLO-012.P04 — Confirmar correção rastreável ou cancelamento e novo registro conforme hipótese.
- FLO-012.P05 — Preservar vínculo e não duplicar entrada física.
**Fluxos alternativos:** FLO-012.A01 — Editar 085; corrigir excepcionalmente 090; substituir 091; regenerar GPE 092 ou PDF 093; estrutural 063.
**Fluxos de exceção:** FLO-012.E01 — Não editar etiqueta diretamente nem duplicar recebimento físico.
**Transições operacionais:** Correção rastreada ou substituição vinculada, identidade preservada conforme hipótese.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-009; RN primárias recuperadas: RN-032, RN-033, RN-034;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-039, RNF-094, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.07, PC-01.08, PC-01.10, PC-03.14, PC-03.22, PC-04.11, PC-05.13, DOC04:05.09, DOC04:06.05, DOC04:06.09, DOC04:06.10, DOC04:AUD-10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-012.V01 — RF-009: Corrigir campo sem impacto na etiqueta: preservar etiqueta; correção que altera composição da etiqueta: substituir cadastro com vínculo histórico.
- FLO-012.V02 — Substituir registro por erro de etiqueta sem gerar segunda entrada física.

### MP-04 — Organização e atribuição de materiais

#### FLO-013 — Consultar, selecionar e assumir caixa
**Atores:** Trabalhador elegível com autorização de assunção.
**PER:** PER-094, PER-095, PER-096, PER-173.
**Pré-condições:** Consultar não equivale a assumir; oito condições PC-02.11; estantes e situação derivadas não são novos privilégios.
**Entradas:** Caixa, etapa, versão, impedimentos e atribuição atual.
**Fluxo principal:** 
- FLO-013.P01 — Consultar estante e caixas elegíveis no escopo.
- FLO-013.P02 — Verificar versão, etapa, impedimentos, disponibilidade e responsabilidade.
- FLO-013.P03 — Selecionar caixa elegível.
- FLO-013.P04 — Confirmar assunção sem confundir consulta com atribuição.
**Fluxos alternativos:** FLO-013.A01 — Consultar 094/095/173; assumir 096 quando elegível.
**Fluxos de exceção:** FLO-013.E01 — Caixa já atribuída ou etapa incompatível impede nova assunção.
**Transições operacionais:** Responsabilidade confirmada somente após assunção válida.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Atribuição de caixa.
**Referências:** RF-014, RF-022, RF-060, RF-061, RF-062; RN primárias recuperadas: RN-055, RN-056, RN-057, RN-058, RN-059, RN-060, RN-089, RN-090, RN-091, RN-092, RN-093, RN-094, RN-095, RN-096, RN-251, RN-252, RN-253, RN-254, RN-255, RN-256, RN-257, RN-258, RN-259, RN-260, RN-261, RN-262, RN-263, RN-264, RN-265, RN-266, RN-267;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-044, RNF-048, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.15, PC-02.11, PC-03.03, PC-06.04, DOC04:07.01, DOC04:07.02, DOC04:12.09, DOC04:12.10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-013.V01 — RF-014: Consultar caixa disponível: não atribuir; assumir uma segunda caixa regular ativa: rejeitar; urgentes não integram esse limite.
- FLO-013.V02 — RF-022: Caixa com situações simultâneas: apresentar situação derivada conforme precedência; reprovação pertence à atividade/documento, não à caixa.
- FLO-013.V03 — RF-060: Exibir caixas 1, 40 e 41: posições 1 e 40 da primeira estante e 1 da segunda; lacunas preservadas.
- FLO-013.V04 — RF-061: Remover caixa das pendências: compactar posições; ordenar inicialmente por entrada sem impor FIFO.
- FLO-013.V05 — RF-062: Abrir estação em outra sessão da mesma pessoa: manter identidade única e cinco áreas, sem assumir caixa somente pela consulta.
- FLO-013.V06 — Dois trabalhadores tentam assumir mesma caixa: somente resultado autorizado e confirmado prevalece.

#### FLO-014 — Atribuir e redistribuir trabalho
**Atores:** Responsável autorizado pela atribuição ou trabalhador titular na liberação própria.
**PER:** PER-097, PER-098, PER-099, PER-100, PER-108.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Atribuir, redistribuir, liberar própria/alheia; PER-108 contextual com ação concreta conforme DOC-04; sem deslocamento automático.
**Entradas:** Caixa, titular atual, destino, atividades e condições de elegibilidade.
**Fluxo principal:** 
- FLO-014.P01 — Identificar responsabilidade atual e destino pretendido.
- FLO-014.P02 — Verificar elegibilidade e autorização de atribuir, redistribuir ou liberar.
- FLO-014.P03 — Tratar atividades em andamento conforme operação.
- FLO-014.P04 — Confirmar responsabilidade e preservar progresso e autoria.
**Fluxos alternativos:** FLO-014.A01 — Atribuir 097; redistribuir 098; liberar terceiro 099 ou própria 100; intervenção 108 cumulativa quando aplicável.
**Fluxos de exceção:** FLO-014.E01 — Não liberar automaticamente atividade em execução nem atribuir a trabalhador inelegível.
**Transições operacionais:** Responsabilidade atualizada sem perda de progresso ou autoria.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Atribuição de caixa; Redistribuição de caixa.
**Referências:** RF-015; RN primárias recuperadas: RN-061, RN-062;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-044, RNF-048, RNF-050, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.12, PC-02.15, PC-03.16, DOC04:03.05, DOC04:04.07, DOC04:04.08, DOC04:07.03, DOC04:07.04, DOC04:07.05, DOC04:07.06, DOC04:08.05, DOC04:08.10, DOC04:09.05, DOC04:12.08, DOC04:12.10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-014.V01 — RF-015: Redistribuir caixa autorizadamente: trocar responsável, preservar atividades já concluídas e registrar histórico.
- FLO-014.V02 — Redistribuição para trabalhador inativo: impedir.

### MP-05 — Execução e encaminhamento documental

#### FLO-015 — Iniciar e concluir atividade individual; conclusão direta alternativa
**Atores:** Executor com atribuição válida e autorização da transição; responsável por intervenção quando admitida.
**PER:** PER-102, PER-103, PER-109.
    - Condições especiais (somente na ação concreta): PER-109: Autorização etapa CQ e ação concreta; não substitui iniciar/concluir/reprovar. Autorização contextual cumulativa de CQ; exigir a PER concreta e a autorização individual da etapa; não é operação isolada que conclui CQ.
**Pré-condições:** Documento elegível na etapa e tentativa, atribuição válida, condição de status e autorização concreta.
**Entradas:** Documento, etapa, tentativa, atribuição, estado anterior e ação solicitada.
**Fluxo principal:** 
- FLO-015.P01 — Identificar documento, etapa, tentativa e atribuição.
- FLO-015.P02 — Validar transição e autorização efetiva inclusive CQ quando aplicável.
- FLO-015.P03 — Iniciar atividade ou concluir diretamente de AGUARDANDO quando admitido.
- FLO-015.P04 — Confirmar conclusão com registros individuais e duração indeterminada se não houver início válido.
**Fluxos alternativos:** FLO-015.A01: iniciar AGUARDANDO; FLO-015.A02: concluir diretamente AGUARDANDO quando admitido, duração indeterminada sem início válido; FLO-015.A03: concluir EM EXECUÇÃO.
**Fluxos de exceção:** FLO-015.E02: INTERROMPIDA não conclui diretamente; retomar antes conforme FLO-018; FLO-015.E03: negar condição incompatível, inclusive CQ. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Início e conclusão direta/ordinária; interrupção e retomada em C-016/017; PER-109 cumulativa apenas CQ, sem conclusão fictícia. Aplicar FLO-055.
**Transições operacionais:** Atividade iniciada ou concluída; autoria e tentativa preservadas, sem liberação automática da atribuição.
**Unidade de integridade:** Atividade individual e registros obrigatórios.
**Referências:** RF-016, RF-021; RN primárias recuperadas: RN-063, RN-064, RN-065, RN-081, RN-082, RN-083, RN-084, RN-085, RN-086, RN-087, RN-088;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-044, RNF-047, RNF-048, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.13, PC-03.01, DOC04:08.01, DOC04:08.05, DOC04:08.06, DOC04:08.11; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-015.V01 — RF-016: Concluir atividade aguardando sem início: registrar conclusão com duração indeterminada; concluir interrompida sem retomada: rejeitar.
- FLO-015.V02 — RF-021: Consultar atividade: mostrar status vigente único; tentativa de transição incompatível não altera estado confirmado.
- FLO-015.V90 — Conclusão direta válida não inventa início; conclusão de interrompida sem retomada: negar.

#### FLO-016 — Concluir atividades em lote
**Atores:** Executor autorizado para conclusão em lote, com atribuição e etapa aplicáveis.
**PER:** PER-106, PER-109.
    - Condições especiais (somente na ação concreta): PER-109: Autorização etapa CQ e ação concreta; não substitui iniciar/concluir/reprovar. Autorização contextual cumulativa de CQ; exigir a PER concreta e a autorização individual da etapa; não é operação isolada que conclui CQ.
**Pré-condições:** Seleção de documentos; validar elegibilidade individual, PER-106 e condições cumulativas.
**Entradas:** Documentos selecionados, etapas, tentativas, atribuições e resultado por unidade.
**Fluxo principal:** 
- FLO-016.P01 — Selecionar documentos e operação de conclusão.
- FLO-016.P02 — Validar individualmente etapa, tentativa, atribuição e condições.
- FLO-016.P03 — Confirmar cada unidade válida indivisivelmente.
- FLO-016.P04 — Apresentar resultado por documento e preservar unidades rejeitadas.
**Fluxos alternativos:** FLO-016.A01: todas elegíveis; FLO-016.A02: parte elegível, confirmar somente unidades válidas e individualizar rejeições.
**Fluxos de exceção:** FLO-016.E02: nenhuma elegível, não confirmar; FLO-016.E03: resultado desconhecido, consultar fonte oficial antes de repetir. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Permissão própria de lote; resultado por unidade; CQ somente com contexto e etapa autorizados. Aplicar FLO-055.
**Transições operacionais:** Resultados individuais confirmados ou rejeitados; preservar unidades válidas apesar de falha de outra unidade.
**Unidade de integridade:** Atividade por documento; sucesso parcial entre unidades independentes.
**Referências:** RF-017; RN primárias recuperadas: RN-066, RN-067;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-042, RNF-044, RNF-047, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.14, DOC04:08.03, DOC04:AUD-04; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-016.V01 — RF-017: Concluir lote de documentos com um item inválido: confirmar válidos independentemente, identificar rejeitado e preservar seu estado.
- FLO-016.V90 — Lote com um documento inelegível: preservar conclusão válida dos demais sem concluir o inelegível.

#### FLO-017 — Interromper atividade
**Atores:** Executor ou interventor autorizado; supervisor responsável recebe notificação conforme matriz.
**PER:** PER-104, PER-107, PER-108, PER-261, PER-262.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Atividade em execução; motivo disponível, observação conforme configuração; autorização concreta.
**Entradas:** Atividade, atribuição, motivo principal, observação quando exigida, contexto físico.
**Fluxo principal:** 
- FLO-017.P01 — Identificar atividade em execução e responsabilidade.
- FLO-017.P02 — Selecionar motivo de interrupção disponível e observação quando exigida.
- FLO-017.P03 — Confirmar interrupção autorizada preservando progresso.
- FLO-017.P04 — Registrar movimentação ou pendência somente se aplicável à operação específica.
**Fluxos alternativos:** FLO-017.A01: motivo específico; FLO-017.A02: motivo genérico com descrição; FLO-017.A03: movimentação para pendências conforme condições físicas e confirmação.
**Fluxos de exceção:** FLO-017.E02: perda de conexão não interrompe automaticamente; FLO-017.E03: não liberar estação antes da movimentação confirmada quando exigida. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Motivo catalogado; movimentação à pendência se aplicável; intervenção alheia cumulativa; configuração de motivos não autoriza manutenção indefinida. Aplicar FLO-055.
**Transições operacionais:** Atividade interrompida com progresso preservado; encaminhamento físico e liberação somente quando confirmados.
**Unidade de integridade:** Interrupção individual e registros obrigatórios; movimentação respeita unidade própria.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Interrupção.
**Referências:** RF-036; RN primárias recuperadas: RN-152, RN-153, RN-154, RN-155;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-014, RNF-035, RNF-041, RNF-044, RNF-047, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.01, PC-03.23, PC-03.27, DOC04:05.10, DOC04:08.02, DOC04:08.05; blocos DOC05/CA05 relacionados: 03.
**Cenários de validação:** 
- FLO-017.V01 — RF-036: Interromper atividade em execução com motivo válido: registrar interrupção; não solicitar justificativa pessoal sensível.
- FLO-017.V90 — Motivo genérico sem descrição: negar; queda de conexão: preservar atividade até ação expressa.

#### FLO-018 — Retomar atividade e resolver impedimento
**Atores:** Executor elegível ou interveniente autorizado.
**PER:** PER-105, PER-107, PER-108, PER-125.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Retomar não resolve causas independentes; resolver causa segundo autoridade e autorização específica; confirmar movimento quando aplicável.
**Entradas:** Atividade interrompida, tentativa, atribuição e causas.
**Fluxo principal:** 
- FLO-018.P01 — Identificar atividade interrompida e causas independentes.
- FLO-018.P02 — Verificar resolução autorizada de impedimentos quando necessária.
- FLO-018.P03 — Validar elegibilidade, atribuição e autorização de retomada.
- FLO-018.P04 — Confirmar retomada preservando progresso e tentativa.
**Fluxos alternativos:** FLO-018.A01 — Resolver pendência 125 quando autorizado; retomar 105; encaminhar 107 se cabível; intervenção 108 quando aplicável.
**Fluxos de exceção:** FLO-018.E01 — Causa impeditiva ainda ativa impede retomada; não apagar outras causas.
**Transições operacionais:** Mesma tentativa retomada com progresso preservado.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Pendência resolvida (quando confirmada).
**Referências:** RF-037; RN primárias recuperadas: RN-156, RN-157, RN-158;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-041, RNF-044, RNF-047, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.01, PC-03.02, PC-03.26, DOC04:08.02, DOC04:08.05; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-018.V01 — RF-037: Resolver causa de pendência e retomar: manter outras causas abertas e impedir avanço incompatível.
- FLO-018.V02 — Resolver uma de duas causas independentes: outra permanece.

#### FLO-019 — Encaminhar caixa e apurar conclusão
**Atores:** Responsável autorizado pelo encaminhamento.
**PER:** PER-107.
**Pré-condições:** Encaminhamento manual e indivisível; apuração da conclusão é efeito derivado, não liberação automática.
**Entradas:** Caixa, etapa atual, destino, documentos, custódia e impedimentos.
**Fluxo principal:** 
- FLO-019.P01 — Consultar situação da caixa e etapas aplicáveis.
- FLO-019.P02 — Validar destino, dependências e condições físicas e operacionais.
- FLO-019.P03 — Confirmar encaminhamento manual indivisível.
- FLO-019.P04 — Apurar conclusão derivada sem liberar atribuição por simples conclusão documental.
**Fluxos alternativos:** FLO-019.A01 — Encaminhar manualmente 107; apurar situação derivada sem movimentação adicional.
**Fluxos de exceção:** FLO-019.E01 — Dependência ou condição física incompatível impede encaminhamento; urgente ausente remete FLO-025.
**Transições operacionais:** Movimentação confirmada e situação derivada atualizada.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Caixa encaminhada; Caixa integralmente concluída.
**Referências:** RF-019, RF-020; RN primárias recuperadas: RN-071, RN-072, RN-073, RN-074, RN-075, RN-076, RN-077, RN-078, RN-079, RN-080;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-041, RNF-044, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.15, PC-03.03, PC-05.21, DOC04:08.04, DOC04:10.02; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-019.V01 — RF-019: Concluir último documento: não movimentar caixa automaticamente; encaminhamento autorizado só confirma com condições e destino válidos.
- FLO-019.V02 — RF-020: Caixa com documento regular ainda pendente: não classificar como integralmente concluída; produção confirmada não substitui etapas.
- FLO-019.V03 — Conclusão documental isolada não libera atribuição nem encaminha automaticamente.

### MP-06 — Validação, qualidade e retrabalho

#### FLO-020 — Reprovar documento e encaminhar correção
**Atores:** Avaliador autorizado na etapa aplicável; executor responsável pela correção e supervisor.
**PER:** PER-110, PER-114, PER-258, PER-109, PER-259, PER-260.
    - Condições especiais (somente na ação concreta): PER-109: Autorização etapa CQ e ação concreta; não substitui iniciar/concluir/reprovar. Autorização contextual cumulativa de CQ; exigir a PER concreta e a autorização individual da etapa; não é operação isolada que conclui CQ.
**Pré-condições:** Atividade concluída elegível; motivo aplicável e observação obrigatória por documento; PER-110 ou PER-258 conforme modalidade.
**Entradas:** Documento, tentativa avaliada, motivo principal, observação, etapa avaliadora e avaliada.
**Fluxo principal:** 
- FLO-020.P01 — Identificar documento e atividade avaliada.
- FLO-020.P02 — Validar hipótese de reprovação e etapa imediatamente anterior.
- FLO-020.P03 — Selecionar motivo e observação obrigatória por documento.
- FLO-020.P04 — Confirmar reprovação individual ou lote conforme autorização.
- FLO-020.P05 — Encaminhar correção ordinária ou pendência excepcional de qualidade sem retorno distante.
**Fluxos alternativos:** FLO-020.A01: reprovação individual; FLO-020.A02: lote com motivo comum aplicável e observação por documento; FLO-020.A03: não conformidade tardia em pendência excepcional.
**Fluxos de exceção:** FLO-020.E02: falta de observação ou motivo inaplicável: negar; FLO-020.E03: vedar retorno distante ou cadeia. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Reprovação individual distinta de lote; avaliação e etapa; motivo e observação; somente etapa anterior; CQ contextual; configuração separada. Aplicar FLO-055.
**Transições operacionais:** Reprovação registrada por documento; execução anterior preservada e correção encaminhada conforme hipótese.
**Unidade de integridade:** Avaliação individual; lote admite resultados independentes por documento.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Reprovação.
**Referências:** RF-033, RF-034; RN primárias recuperadas: RN-135, RN-136, RN-137, RN-138, RN-139, RN-140, RN-141, RN-142, RN-143;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-042, RNF-044, RNF-047, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.01, PC-03.21, PC-03.23, PC-03.24, PC-03.29, PC-06.11, DOC04:05.10, DOC04:08.07; blocos DOC05/CA05 relacionados: 03.
**Cenários de validação:** 
- FLO-020.V01 — RF-033: Reprovar documento elegível sem motivo ou observação: rejeitar; reprovação válida preserva tentativa e autoria.
- FLO-020.V02 — RF-034: Falha referente a etapa distante: registrar pendência excepcional, sem retorno distante ou em cadeia; correção imediata só dos documentos afetados.
- FLO-020.V90 — Reprovar caixa diretamente: negar; motivo válido sem observação: negar; retorno distante: impedir.

#### FLO-021 — Executar correção e reavaliar tentativas
**Atores:** Executor da correção e avaliador autorizado, conforme ação.
**PER:** PER-111, PER-112, PER-113, PER-114, PER-115, PER-109, PER-108.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação. PER-109: Autorização etapa CQ e ação concreta; não substitui iniciar/concluir/reprovar. Autorização contextual cumulativa de CQ; exigir a PER concreta e a autorização individual da etapa; não é operação isolada que conclui CQ.
**Pré-condições:** Correção, tentativa, aceitação e gestão de retrabalho distintas; preservar reprovação até aceitação; intervenção cumulativa conforme operação.
**Entradas:** Reprovação, tentativa, documento, atribuição, motivo e resultado.
**Fluxo principal:** 
- FLO-021.P01 — Localizar reprovação e tentativa correspondente.
- FLO-021.P02 — Atribuir ou assumir correção conforme elegibilidade.
- FLO-021.P03 — Executar correção preservando histórico.
- FLO-021.P04 — Reavaliar tentativa com autorização específica.
- FLO-021.P05 — Manter reprovação até aceitação válida e registrar nova tentativa se necessário.
**Fluxos alternativos:** FLO-021.A01 — Correção 111; retrabalho 112; aceitação 113; encaminhar 114 ou redistribuir 115; CQ 109 e intervenção 108 quando aplicáveis.
**Fluxos de exceção:** FLO-021.E01 — Correção não aceita mantém reprovação; não retornar a etapa distante.
**Transições operacionais:** Tentativa e reavaliação registradas, reprovação resolvida somente por aceitação válida.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Correção concluída.
**Referências:** RF-035; RN primárias recuperadas: RN-144, RN-145, RN-146, RN-147, RN-148, RN-149, RN-150, RN-151;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-044, RNF-047, RNF-092, RNF-094.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.01, PC-03.24, PC-03.25, PC-03.28, DOC04:08.08, DOC04:08.09, DOC04:08.10; blocos DOC05/CA05 relacionados: 03.
**Cenários de validação:** 
- FLO-021.V01 — RF-035: Registrar nova tentativa de correção: preservar tentativas anteriores; manter reprovação até aceitação expressa.
- FLO-021.V02 — Correção executada sem aceitação: manter condição de reprovação.

#### FLO-022 — Registrar, conferir e corrigir quantitativos de páginas
**Atores:** Executor da Digitalização; conferente de Validação/CQ; responsável autorizado para correção excepcional.
**PER:** PER-273, PER-274, PER-275, PER-152.
**Pré-condições:** Etapa e atribuição válidas; distinguir registro, conferência ordinária e correção excepcional; produção confirmada exige ajuste próprio quando afetada.
**Entradas:** Documento, quantitativo, etapa, valor anterior, justificativa quando exigida.
**Fluxo principal:** 
- FLO-022.P01 — Identificar documento e atividade de Digitalização, Validação ou CQ.
- FLO-022.P02 — Registrar quantitativo na Digitalização ou conferir na etapa autorizada.
- FLO-022.P03 — Validar divergência e preservar valores anteriores.
- FLO-022.P04 — Corrigir excepcionalmente após CQ mediante PER-275 quando aplicável.
- FLO-022.P05 — Se produção confirmada afetada, encaminhar ajuste específico.
**Fluxos alternativos:** FLO-022.A01: PER-273 na Digitalização; FLO-022.A02: PER-274 na Validação/CQ; FLO-022.A03: PER-275 após CQ, com revalidação; FLO-022.A04: PER-152 quando afetar produção confirmada.
**Fluxos de exceção:** FLO-022.E02: negar alteração direta de totais oficiais; FLO-022.E03: falha real de qualidade segue procedimento de qualidade. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Digitalização registra; Validação/CQ conferem; correção excepcional após CQ; após confirmação, retificação se resultado afetado, C-033. Aplicar FLO-055.
**Transições operacionais:** Quantitativo conferido/corrigido com histórico; produção original preservada.
**Unidade de integridade:** Registro ou correção por documento; retificação oficial possui unidade própria.
**Referências:** RF-053; RN primárias recuperadas: RN-227, RN-228, RN-229, RN-230, RN-231, RN-232, RN-233, RN-234, RN-235;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-046, RNF-094, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-05.14, PC-05.15, PC-05.16, PC-05.17, PC-05.18, DOC04:08.06, DOC04:11.11, DOC04:CF04-01; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-022.V01 — RF-053: Somar páginas válidas de documentos elegíveis: excluir descartes e retrabalho acumulado; quantidade obrigatória inválida impede confirmação pertinente.
- FLO-022.V90 — Após produção confirmada, correção que altera resultado exige retificação vinculada, não edição direta.

### MP-07 — Urgências e impedimentos

#### FLO-023 — Atribuir/remover selos e causas
**Atores:** Responsável autorizado por urgência ou pendência.
**PER:** PER-117, PER-118, PER-124, PER-125.
**Pré-condições:** Urgência não equivale a ausência; selos não substituem causa; pendência excepcional de qualidade C-019/C-022; PER-125 cumulativa quando exigido.
**Entradas:** Documento/caixa, selo ou causa, motivo e condição existente.
**Fluxo principal:** 
- FLO-023.P01 — Identificar selo ou causa concreta e contexto.
- FLO-023.P02 — Validar autoridade para atribuir, remover, registrar ou resolver.
- FLO-023.P03 — Confirmar ação preservando condições independentes.
- FLO-023.P04 — Recalcular apresentação derivada sem eliminar causas simultâneas.
**Fluxos alternativos:** FLO-023.A01 — Atribuir urgência 117; remover 118; registrar pendência 124; resolver 125.
**Fluxos de exceção:** FLO-023.E01 — Remover selo não elimina causa independente ou ausência física.
**Transições operacionais:** Condições individuais atualizadas e apresentação derivada recalculada.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Urgência atribuída.
**Referências:** RF-023; RN primárias recuperadas: RN-097, RN-098, RN-099, RN-100, RN-101, RN-102, RN-103, RN-104, RN-105, RN-106, RN-107, RN-108;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-094.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.05, PC-03.06, PC-03.21, PC-03.30, PC-06.11, DOC04:09.01, DOC04:09.02, DOC04:09.08, DOC04:09.09, DOC04:09.12; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-023.V01 — RF-023: Resolver uma de duas causas de pendência: manter a outra e o impedimento aplicável; selo não altera status por si.
- FLO-023.V02 — Remover urgência com outra pendência ativa: preservar pendência.

#### FLO-024 — Retirar e acompanhar urgente
**Atores:** Responsável pela retirada e executor individual autorizado.
**PER:** PER-119, PER-120, PER-121, PER-122.
**Pré-condições:** Retirada temporária, assunção, encaminhamento individual e atribuição a terceiro; PC-03.15 e responsabilidade física; sem limite artificial.
**Entradas:** Urgente, caixa de origem, custódia, etapa e responsável.
**Fluxo principal:** 
- FLO-024.P01 — Selecionar urgente e caixa de origem.
- FLO-024.P02 — Validar hipótese de retirada temporária e responsabilidade física.
- FLO-024.P03 — Confirmar retirada e vincular documento à origem.
- FLO-024.P04 — Assumir ou encaminhar individualmente somente com autorização aplicável.
**Fluxos alternativos:** FLO-024.A01 — Retirar 119; assumir 120; encaminhar 121; atribuir terceiro 122.
**Fluxos de exceção:** FLO-024.E01 — Retirada sem hipótese admitida ou destino incompatível impede operação.
**Transições operacionais:** Urgente fisicamente retirado temporariamente, vínculo de origem preservado.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Retirada temporária de urgente.
**Referências:** RF-027; RN primárias recuperadas: RN-117, RN-118, RN-119, RN-120, RN-121, RN-122, RN-123;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-038, RNF-044, RNF-048.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.15, PC-03.16, DOC04:09.03, DOC04:09.04, DOC04:09.05, DOC04:09.06; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-024.V01 — RF-027: Atribuir selo urgente sem saída: não inferir ausência; registrar saída temporária: manter origem e rastrear processamento individual.
- FLO-024.V02 — Retirar urgente sem mudar remessa de origem.

#### FLO-025 — Encaminhar caixa aguardando urgente
**Atores:** Responsável pelo encaminhamento autorizado.
**PER:** PER-107, PER-124.
**Pré-condições:** Encaminhamento de caixa com urgente ausente só em hipótese admitida; confirmação física e impedimento preservado.
**Entradas:** Caixa, urgente ausente, destino e condições dos demais documentos.
**Fluxo principal:** 
- FLO-025.P01 — Identificar caixa com urgente fisicamente ausente.
- FLO-025.P02 — Validar hipótese expressa de encaminhamento e condições dos demais documentos.
- FLO-025.P03 — Confirmar movimentação física da caixa.
- FLO-025.P04 — Preservar impedimento de ausência e vínculo do urgente.
**Fluxos alternativos:** FLO-025.A01 — Encaminhar 107 na hipótese admitida; registrar pendência 124 quando necessária.
**Fluxos de exceção:** FLO-025.E01 — Não tratar ausência como resolvida pela movimentação da caixa.
**Transições operacionais:** Caixa movimentada, urgente mantém vínculo e impedimento de ausência.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Caixa encaminhada.
**Referências:** RF-028; RN primárias recuperadas: RN-124, RN-125;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-041, RNF-044, RNF-048.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.15, PC-03.17, PC-03.18; PC-03.03 (situação derivada). Incidência condicionada à ação concreta.
**Cenários de validação:** 
- FLO-025.V01 — RF-028: Caixa com presentes concluídos e urgente ausente: encaminhar às pendências mediante confirmação; liberar estação somente após operação válida.
- FLO-025.V02 — Encaminhar caixa elegível com urgente ausente e verificar manutenção da causa.

#### FLO-026 — Retornar ou destinar urgente
**Atores:** Responsável pela custódia ou retirada definitiva autorizada.
**PER:** PER-123, PER-134, PER-125.
**Pré-condições:** Retorno físico e retirada definitiva são distintos; resolver impedimento pela operação concreta; contabilização RF-032 pertence também a C-030/032.
**Entradas:** Urgente ausente, destino, realidade física, vínculos e produção.
**Fluxo principal:** 
- FLO-026.P01 — Identificar urgente fora da caixa e destino autorizado.
- FLO-026.P02 — Distinguir retorno físico de retirada definitiva.
- FLO-026.P03 — Conferir custódia e elegibilidade do destino.
- FLO-026.P04 — Confirmar ação específica e resolver causa somente quando efetivamente solucionada.
- FLO-026.P05 — Avaliar contabilização excepcional quando cabível.
**Fluxos alternativos:** FLO-026.A01 — Retorno físico 123; retirada definitiva 134; resolver pendência 125 somente se causa sanada.
**Fluxos de exceção:** FLO-026.E01 — Cancelamento isolado não resolve ausência física; produção excepcional exige condições próprias.
**Transições operacionais:** Retorno ou saída registrados de acordo com realidade física.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Retorno de urgente; Retirada definitiva (conforme ato).
**Referências:** RF-029, RF-032; RN primárias recuperadas: RN-126, RN-127, RN-128, RN-129, RN-130, RN-134;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-038, RNF-044, RNF-048.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.17, PC-03.18, PC-03.20, PC-06.03, DOC04:09.06, DOC04:09.07, DOC04:10.06; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-026.V01 — RF-029: Confirmar retorno de urgente: resolver ausência correspondente, preservar etapas e demais impedimentos; retirada definitiva exige registro próprio.
- FLO-026.V02 — RF-032: Urgente retirado após CQ: contar uma vez com referência à caixa original nas modalidades autorizadas; antes de CQ não contabilizar.
- FLO-026.V03 — Cancelar urgente ausente sem retorno: não resolver ausência automaticamente.

#### FLO-027 — Corrigir urgente fora da caixa
**Atores:** Executor individual e avaliador autorizados.
**PER:** PER-111, PER-112, PER-113, PER-120, PER-121.
**Pré-condições:** Retrabalho urgente individual preserva caixa de origem; não movimentar caixa inteira; autorização de execução e avaliação aplicável.
**Entradas:** Urgente fora da caixa, reprovação, tentativa, custódia e etapa.
**Fluxo principal:** 
- FLO-027.P01 — Identificar urgente, reprovação e tentativa fora da caixa.
- FLO-027.P02 — Validar correção individual e responsabilidades.
- FLO-027.P03 — Executar e reavaliar sem movimentar caixa inteira.
- FLO-027.P04 — Preservar vínculo de origem e histórico de tentativas.
**Fluxos alternativos:** FLO-027.A01 — Assumir 120; encaminhar 121; corrigir 111/112; aceitar 113.
**Fluxos de exceção:** FLO-027.E01 — Não movimentar caixa inteira nem encadear retornos distantes.
**Transições operacionais:** Correção individual rastreada com vínculo original.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Correção concluída (quando confirmada).
**Referências:** RF-030; RN primárias recuperadas: RN-131, RN-132;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-044, RNF-047, RNF-092.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.15–17; PC-03.01–02 (execução e correção); PC-03.18 (ausência física). Incidência condicionada à ação concreta.
**Cenários de validação:** 
- FLO-027.V01 — RF-030: Reprovar urgente fora da caixa: encaminhar correção individual sem mover a caixa inteira nem resolver ausência automaticamente.
- FLO-027.V02 — Corrigir urgente fora da caixa e verificar que posição da caixa não muda.

#### FLO-028 — Destinar urgente no fim do turno
**Atores:** Responsável pelo urgente e autoridade de destinação.
**PER:** PER-120, PER-121, PER-122, PER-123, PER-134, PER-097, PER-098, PER-099, PER-100, PER-108.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Destinação individual no fim do turno conforme hipótese concreta; nenhuma autorização genérica por horário; retorno/saída/atribuição quando cabíveis.
**Entradas:** Urgentes sob responsabilidade, término individual, custódia e opções válidas.
**Fluxo principal:** 
- FLO-028.P01 — Identificar urgentes sob responsabilidade ao término previsto.
- FLO-028.P02 — Conferir situação individual e opções autorizadas.
- FLO-028.P03 — Selecionar retorno, encaminhamento, atribuição ou saída conforme hipótese.
- FLO-028.P04 — Confirmar cada destinação pela operação concreta sem ação automática.
**Fluxos alternativos:** FLO-028.A01 — Assumir 120; encaminhar 121; atribuir 122; retornar 123; retirar 134; tratar atribuição 097–100 e intervenção 108 quando aplicável.
**Fluxos de exceção:** FLO-028.E01 — Encerramento de turno não determina destinação automática.
**Transições operacionais:** Cada urgente recebe destinação expressa ou permanece sob responsabilidade válida.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Retorno de urgente; Retirada definitiva; Interrupção (conforme ato).
**Referências:** RF-031; RN primárias recuperadas: RN-133;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-044, RNF-047, RNF-048.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.19; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-028.V01 — RF-031: Encerrar turno com urgente atribuído: não movimentar automaticamente; permitir destinação individual autorizada conforme situação.
- FLO-028.V02 — Término sem ação confirmada: preservar responsabilidade e custódia.

### MP-08 — Cancelamentos e condições terminais

#### FLO-029 — Cancelar documento ou caixa
**Atores:** Responsável autorizado pelo cancelamento.
**PER:** PER-126, PER-127.
**Pré-condições:** Cancelar documento e caixa separadamente; caixa sem ativos; cancelamento não resolve ausência física nem implica saída.
**Entradas:** Documento ou caixa, motivo, dependências, produção e presença física.
**Fluxo principal:** 
- FLO-029.P01 — Identificar documento ou caixa e motivo de cancelamento.
- FLO-029.P02 — Verificar dependências, produção e situação física.
- FLO-029.P03 — Para caixa, confirmar ausência de documentos ativos conforme regra.
- FLO-029.P04 — Confirmar cancelamento da entidade mediante permissão própria.
- FLO-029.P05 — Preservar custódia e causas independentes.
**Fluxos alternativos:** FLO-029.A01 — Cancelar documento 126 ou caixa 127; aplicar condições próprias de cada entidade.
**Fluxos de exceção:** FLO-029.E01 — Caixa com documentos ativos não pode ser cancelada fora da hipótese admitida; ausência física permanece.
**Transições operacionais:** Cancelamento registrado sem apagar custódia ou histórico.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-024, RF-025; RN primárias recuperadas: RN-109, RN-110, RN-111, RN-112, RN-113, RN-114, RN-115;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-050, RNF-094.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.16, PC-03.04, PC-03.07, PC-03.08, PC-03.09, PC-03.10, PC-03.18, PC-05.10, PC-06.05, DOC04:09.10, DOC04:09.12; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-029.V01 — RF-024: Cancelar documento ainda fisicamente presente: conservar custódia e histórico; retirada não equivale a cancelamento.
- FLO-029.V02 — RF-025: Cancelar caixa com documentos ativos: rejeitar; cancelar documento autorizado com motivo: manter identidade reservada.
- FLO-029.V03 — Cancelar documento ausente: não dar baixa física automaticamente.

#### FLO-030 — Reverter cancelamento
**Atores:** Responsável autorizado pela reversão.
**PER:** PER-128, PER-129.
**Pré-condições:** Reversões por entidade; dependências, custódia, histórico e produção; não reativar incompativelmente.
**Entradas:** Cancelamento anterior, entidade, dependências e estado atual.
**Fluxo principal:** 
- FLO-030.P01 — Identificar cancelamento e entidade afetada.
- FLO-030.P02 — Verificar dependências, custódia e compatibilidade com estado atual.
- FLO-030.P03 — Confirmar reversão autorizada por entidade.
- FLO-030.P04 — Preservar histórico e não reativar condições incompatíveis.
**Fluxos alternativos:** FLO-030.A01 — Reverter documento 128 ou caixa 129 conforme condição específica.
**Fluxos de exceção:** FLO-030.E01 — Custódia ou estado incompatível impede reversão; não reativar causas arbitrariamente.
**Transições operacionais:** Reversão vinculada ao cancelamento anterior.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-026; RN primárias recuperadas: RN-116;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-050, RNF-094.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.11, PC-03.13, DOC04:09.11; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-030.V01 — RF-026: Reativar cadastro cancelado com substituto ativo incompatível: rejeitar; reativação válida registra novo acontecimento.
- FLO-030.V02 — Reverter cancelamento incompatível com saída real: impedir e encaminhar análise.

### MP-09 — Produção oficial

#### FLO-031 — Consultar elegibilidade e elaborar produção diária
**Atores:** Responsável autorizado pela elaboração de produção no setor.
**PER:** PER-145, PER-146, PER-147, PER-149.
**Pré-condições:** Elegibilidade, elaboração, data de referência; contabilização excepcional do urgente retirado após CQ conforme RF-032, sem nova unidade indevida.
**Entradas:** Data de referência, setor, projetos, caixas elegíveis e registro diário.
**Fluxo principal:** 
- FLO-031.P01 — Consultar caixas elegíveis após CQ e condições aplicáveis.
- FLO-031.P02 — Selecionar setor, data de referência e projetos.
- FLO-031.P03 — Elaborar registro diário incluindo itens elegíveis e hipóteses excepcionais admitidas.
- FLO-031.P04 — Preservar independência entre produção e etapas.
**Fluxos alternativos:** FLO-031.A01 — Consultar 145; criar 146; incluir 147; alterar data 149 antes de confirmar.
**Fluxos de exceção:** FLO-031.E01 — Caixa sem CQ elegível ou hipótese excepcional válida não entra na seleção.
**Transições operacionais:** Elaboração diária com itens elegíveis e data independente do turno.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Criação de produção em elaboração; Inclusão de caixas; Remoção de caixas; Cancelamento da elaboração (conforme ato).
**Referências:** RF-051, RF-052, RF-054; RN primárias recuperadas: RN-215, RN-216, RN-217, RN-218, RN-219, RN-220, RN-221, RN-222, RN-223, RN-224, RN-225, RN-226, RN-236, RN-237, RN-238;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-046, RNF-050, RNF-051.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-05.01, PC-05.02, PC-05.05, PC-05.06, PC-05.07, PC-05.08, PC-05.09, PC-05.11, PC-05.14, PC-05.15, PC-05.17, PC-05.23, PC-05.30, PC-06.06, DOC04:11.01, DOC04:11.02, DOC04:11.04, DOC04:13.10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-031.V01 — RF-051: Caixa com CQ concluído e arquivamento pendente: não excluir apenas por esse motivo; validar modalidade e impedimentos aplicáveis.
- FLO-031.V02 — RF-052: Elaborar produção de um setor com dois projetos: permitir seleção sucessiva; impedir segundo registro principal para mesma data/setor.
- FLO-031.V03 — RF-054: Selecionar data anterior ao CQ ou futura: permitir se demais condições satisfeitas, preservando instante efetivo de registro.
- FLO-031.V04 — Incluir caixa sem CQ e sem exceção admitida: impedir.

#### FLO-032 — Reservar, liberar e revalidar seleção
**Atores:** Responsável pela elaboração ou autoridade de liberação administrativa.
**PER:** PER-147, PER-148, PER-156, PER-159.
**Pré-condições:** Reserva/revalidação ligadas à elaboração; distinguir remoção, cancelamento e liberação administrativa; sem expiração automática inicial.
**Entradas:** Registro em elaboração, caixa, reserva atual e elegibilidade.
**Fluxo principal:** 
- FLO-032.P01 — Selecionar itens para inclusão ou remoção da elaboração.
- FLO-032.P02 — Validar elegibilidade, concorrência e reserva existente.
- FLO-032.P03 — Confirmar reserva ou liberação pela ação correspondente.
- FLO-032.P04 — Revalidar seleção antes da confirmação sem expiração automática inicial.
**Fluxos alternativos:** FLO-032.A01 — Incluir 147; remover 148; cancelar elaboração 156; liberar reserva administrativamente 159.
**Fluxos de exceção:** FLO-032.E01 — Reserva concorrente impede inclusão incompatível; não expirar automaticamente.
**Transições operacionais:** Reserva ou liberação confirmada conforme ação.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Inclusão de caixas; Remoção de caixas; Reserva de caixas; Liberação administrativa de reserva; Perda de elegibilidade de caixa selecionada; Cancelamento da elaboração (PER-156).
**Referências:** RF-055; RN primárias recuperadas: RN-239, RN-240, RN-241;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-046, RNF-048, RNF-050, RNF-051.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-05.19, PC-05.20, PC-05.21, PC-05.30, DOC04:11.03, DOC04:AUD-02; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-032.V01 — RF-055: Reservar caixa em elaboração: impedir reserva incompatível concorrente; perda de elegibilidade exige tratamento antes de confirmar.
- FLO-032.V02 — Manter reserva após decurso de tempo sem operação autorizada.

#### FLO-033 — Confirmar produção e preservar quantitativos
**Atores:** Responsável pela produção com PER-150 e PER-151 efetivas cumulativamente.
**PER:** PER-150, PER-151.
    - Condições especiais (somente na ação concreta): PER-150: Concessão independente; revalidar, confirmar atomicamente, sem duplicação. Quando confirmar e fechar no mesmo ato, exigir PER-151 cumulativamente; não criar estado adicional. PER-151: Exigir cumulativamente PER-150 e PER-151 no ato de confirmação que encerra elaboração; não criar estado ou ato independente não previsto.
**Pré-condições:** Elaboração diária válida, seleção reservada, elegibilidade revalidada, quantitativos válidos e autorizações cumulativas.
**Entradas:** Registro diário, caixas, documentos válidos, páginas, data de referência, reservas e escopo.
**Fluxo principal:** 
- FLO-033.P01 — Identificar elaboração diária e itens reservados.
- FLO-033.P02 — Revalidar elegibilidade, quantitativos, reservas e autorizações PER-150 e PER-151 cumulativas.
- FLO-033.P03 — Confirmar atomicamente produção e encerramento da elaboração.
- FLO-033.P04 — Preservar registro original e apresentar resultado oficial.
**Fluxos alternativos:** FLO-033.A01: antes da confirmação, retornar à elaboração para ajuste de seleção autorizado; FLO-033.A02: cancelamento da elaboração por ação própria quando admitido.
**Fluxos de exceção:** FLO-033.E02: perda de elegibilidade ou conflito de reserva impede confirmação; FLO-033.E03: resposta desconhecida remete a FLO-057. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Confirmar e encerrar elaboração no mesmo ato quando aplicável, cumulativamente; revalidar quantitativos e integridade; não criar fechamento posterior isolado. Aplicar FLO-055.
**Transições operacionais:** Produção confirmada e elaboração encerrada no mesmo ato; registro original preservado.
**Unidade de integridade:** Registro de produção e elementos constitutivos, indivisível.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Confirmação da produção.
**Referências:** RF-056, RF-057; RN primárias recuperadas: RN-242, RN-243, RN-244, RN-245, RN-246;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-044, RNF-046, RNF-050, RNF-117.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-05.03, PC-05.23, PC-05.24, PC-05.30, DOC04:11.05, DOC04:11.06, DOC04:11.07, DOC04:13.10, DOC04:AUD-01; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-033.V01 — RF-056: Falhar confirmação indivisível da produção: não consolidar parcialmente itens; confirmação válida passa a integrar totais oficiais.
- FLO-033.V02 — RF-057: Alterar metadado cadastral depois de confirmar produção: manter quantitativos históricos até ajuste autorizado.
- FLO-033.V90 — Com PER-150 sem PER-151, negar confirmação que encerra elaboração; conflito em item impede confirmação parcial.

#### FLO-034 — Complementar, retificar e estornar produção
**Atores:** Responsável autorizado pelo ajuste específico da produção.
**PER:** PER-152, PER-157, PER-158, PER-275.
**Pré-condições:** Retificação, complementação e estorno distintos; registros vinculados; correção quantitativa excepcional não substitui ajuste oficial.
**Entradas:** Registro confirmado, itens, evidências, valores e justificativa.
**Fluxo principal:** 
- FLO-034.P01 — Identificar produção confirmada e necessidade de ajuste.
- FLO-034.P02 — Distinguir complementação, retificação e estorno.
- FLO-034.P03 — Conferir evidências, impactos e permissão específica.
- FLO-034.P04 — Confirmar registro vinculado indivisível sem reabrir original.
- FLO-034.P05 — Apurar resultado oficial atualizado e preservar versões históricas.
**Fluxos alternativos:** FLO-034.A01 — Retificar 152; complementar 157; estornar 158; correção excepcional de páginas 275 quando necessária.
**Fluxos de exceção:** FLO-034.E01 — Não reabrir produção confirmada nem substituir ajuste por edição direta.
**Transições operacionais:** Registro de ajuste vinculado e resultado oficial atualizado.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Confirmação de complementação; Retificação confirmada; Estorno confirmado; Retificação que afete devolução regular realizada.
**Referências:** RF-058; RN primárias recuperadas: RN-247, RN-248, RN-249;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-044, RNF-046, RNF-094, RNF-117.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.10, PC-04.16, PC-05.10, PC-05.12, PC-05.13, PC-05.18, PC-05.22, PC-05.23, PC-05.24, PC-05.25, PC-05.26, PC-05.27, PC-05.30, PC-06.05, DOC04:11.08, DOC04:11.11, DOC04:13.10, DOC04:AUD-01, DOC04:CF04-01; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-034.V01 — RF-058: Complementar produção confirmada: manter CONFIRMADA; retificar: registrar RETIFICADA; estorno integral: ESTORNADA, sem apagar original.
- FLO-034.V02 — Retificar produção preservando registro original consultável.

#### FLO-035 — Consultar contabilização e emitir relatórios oficiais
**Atores:** Responsável autorizado pela consulta, emissão, exportação ou configuração.
**PER:** PER-153, PER-154, PER-155, PER-160, PER-251, PER-252, PER-253, PER-276.
**Pré-condições:** Consulta, emissão/exportação e configuração de modelo são ações distintas; cumulatividade de emissão e consulta conforme categoria; somente catálogo aprovado.
**Entradas:** Registro de produção, filtros, escopo, modelo e formato.
**Fluxo principal:** 
- FLO-035.P01 — Selecionar categoria de consulta, relatório ou modelo.
- FLO-035.P02 — Validar escopo e autorização concreta inclusive emissão e exportação.
- FLO-035.P03 — Obter resultado oficial atualizado conforme catálogo aprovado.
- FLO-035.P04 — Emitir ou exportar somente quando autorizado preservando histórico consultável.
**Fluxos alternativos:** FLO-035.A01 — Consultar 153/160/251; emitir 154; exportar 155/253; gerar 252; configurar modelo 276.
**Fluxos de exceção:** FLO-035.E01 — Modelo não altera fórmula ou indicador; negar acesso fora de escopo.
**Transições operacionais:** Resultado oficial atualizado apresentado ou exportado, histórico separado.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Relatório ou exportação disponível; Falha de relatório ou exportação.
**Referências:** RF-059, RF-085; RN primárias recuperadas: RN-250, RN-366, RN-367, RN-368;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-023, RNF-025, RNF-046, RNF-090, RNF-096, RNF-117.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-05.03, PC-05.28, PC-05.29, PC-05.30, PC-06.07, DOC04:11.09, DOC04:11.10, DOC04:AUD-12; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-035.V01 — RF-059: Consultar documento contabilizado: exibir referência de produção e histórico sem alterar status, selo ou localização.
- FLO-035.V02 — RF-085: Emitir quatro níveis de produção com mesmos recortes: conciliar totais, incluir ajustes confirmados e preservar consulta histórica separada.
- FLO-035.V03 — Emitir relatório após retificação: usar resultado atualizado.

### MP-10 — Custódia, transferências e devoluções

#### FLO-036 — Transferir documentos
**Atores:** Responsável autorizado por transferência definitiva.
**PER:** PER-130.
**Pré-condições:** Transferir definitivamente entre caixas compatíveis; preservar origem, custódia e etiqueta; análise de versão quando aplicável.
**Entradas:** Documento, origem/destino, vínculos, custódia, versões e elegibilidade.
**Fluxo principal:** 
- FLO-036.P01 — Identificar documento e caixas de origem e destino.
- FLO-036.P02 — Validar compatibilidade institucional, física e de versões.
- FLO-036.P03 — Analisar adequação autorizada à versão de destino quando necessária.
- FLO-036.P04 — Confirmar transferência preservando etiqueta, origem e custódia.
**Fluxos alternativos:** FLO-036.A01 — Transferir 130; se versão incompatível, avaliar procedimento próprio de migração antes da transferência.
**Fluxos de exceção:** FLO-036.E01 — Contexto incompatível impede transferência; não alterar remessa de origem.
**Transições operacionais:** Transferência confirmada preservando etiqueta e origem documental.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-044; RN primárias recuperadas: RN-183, RN-184, RN-185, RN-186;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-046, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.05, PC-04.12, PC-04.13, PC-04.14, PC-04.15, PC-04.16, PC-05.11, DOC04:10.01, DOC04:10.02; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-036.V01 — RF-044: Transferir entre remessas compatíveis: preservar etiqueta, origem e custódia; rejeitar composição ou fluxo incompatível.
- FLO-036.V02 — Transferir entre caixas admissíveis e verificar saldo por remessa de origem.

#### FLO-037 — Preparar devolução
**Atores:** Responsável autorizado pela preparação.
**PER:** PER-142.
**Pré-condições:** Preparação não confirma saída nem estorno; condições logísticas e itens elegíveis.
**Entradas:** Conjunto, condições logísticas, itens e documentação.
**Fluxo principal:** 
- FLO-037.P01 — Selecionar conjunto elegível para devolução.
- FLO-037.P02 — Conferir condições logísticas e itens.
- FLO-037.P03 — Preparar registros e documentação aplicáveis.
- FLO-037.P04 — Preservar custódia até confirmação da saída.
**Fluxos alternativos:** FLO-037.A01 — Preparar 142; ajustar seleção antes de confirmação; saída efetiva remete FLO-038/039.
**Fluxos de exceção:** FLO-037.E01 — Preparação não representa entrega física nem baixa de custódia.
**Transições operacionais:** Conjunto preparado, custódia inalterada.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-045; RN primárias recuperadas: RN-187, RN-188, RN-189, RN-190, RN-191, RN-192, RN-193;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.17, DOC04:AUD-14; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-037.V01 — RF-045 / PC-04.22: preparar conjunto consolidado do mesmo cliente, mantendo vínculos por remessa e custódia; confirmação indivisível do conjunto efetivamente entregue pertence ao FLO-038/039, com autorização própria.
- FLO-037.V02 — Preparar devolução sem confirmar entrega: saldo físico permanece.

#### FLO-038 — Confirmar devolução regular
**Atores:** Responsável por devolução regular autorizado (PER-071); sistema confere conjunto e saldos.
**PER:** PER-071.
**Pré-condições:** Conjunto efetivamente entregue, custódia válida, etapas aplicáveis concluídas e produção confirmada.
**Entradas:** Conjunto entregue, remessa de origem, registros de custódia, produção e evento físico.
**Fluxo principal:** 
- FLO-038.P01 — Identificar conjunto efetivamente entregue.
- FLO-038.P02 — Revalidar fluxo integral concluído, produção confirmada e custódia.
- FLO-038.P03 — Confirmar devolução regular indivisível do conjunto.
- FLO-038.P04 — Atualizar saldos por origem e preservar acontecimento físico.
**Fluxos alternativos:** FLO-038.A01: preparação separada em FLO-037; FLO-038.A02: entrega parcial como acontecimento próprio quando admitida, sem fragmentar confirmação do conjunto efetivamente entregue.
**Fluxos de exceção:** FLO-038.E02: ausência de produção ou etapa pendente impede devolução regular; saída excepcional segue FLO-039. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Confirmar devolução regular, com fluxo concluído e produção confirmada; indivisibilidade do conjunto efetivamente entregue; não confundir com conferência de entrada. Aplicar FLO-055.
**Transições operacionais:** Acontecimento confirmado; saldo por origem e custódia atualizados.
**Unidade de integridade:** Conjunto efetivamente entregue, indivisível na confirmação.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Devolução confirmada.
**Referências:** RF-046; RN primárias recuperadas: RN-194, RN-195, RN-196, RN-197;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-044, RNF-046, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.17, PC-04.22, DOC04:10.02, DOC04:10.04; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-038.V01 — RF-046: Solicitar devolução regular sem produção confirmada: rejeitar; com conclusão, conferência, produção e autorização válidas, confirmar.
- FLO-038.V90 — Caixa integralmente concluída sem produção: negar devolução regular; erro em item impede confirmar conjunto inconsistente.

#### FLO-039 — Formalizar saída excepcional
**Atores:** Responsável autorizado pela saída excepcional.
**PER:** PER-072, PER-132, PER-133, PER-134.
**Pré-condições:** Retirada antecipada por entidade e retirada definitiva de urgente; confirmação física e hipótese autorizada; não concluir etapas não executadas.
**Entradas:** Entidade, hipótese, justificativa, entrega física e produção.
**Fluxo principal:** 
- FLO-039.P01 — Identificar hipótese de saída antecipada ou retirada definitiva.
- FLO-039.P02 — Validar entidade, autoridade, custódia e condições específicas.
- FLO-039.P03 — Confirmar saída efetiva mediante ação autorizada.
- FLO-039.P04 — Preservar atividades não realizadas como tais e tratar efeitos em produção conforme hipótese.
**Fluxos alternativos:** FLO-039.A01 — Registrar retirada antecipada 072; retirar caixa 132 ou documento 133; urgente definitivo 134 conforme condições.
**Fluxos de exceção:** FLO-039.E01 — Não declarar etapas não realizadas como concluídas; não presumir produção.
**Transições operacionais:** Saída excepcional registrada e efeitos específicos encaminhados.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Retirada definitiva; Devolução confirmada (conforme hipótese).
**Referências:** RF-047; RN primárias recuperadas: RN-198, RN-199, RN-200, RN-201, RN-202, RN-203;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-050, RNF-094.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.07, PC-03.08, PC-04.18, PC-04.19, DOC04:10.02, DOC04:10.05, DOC04:10.06; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-039.V01 — RF-047: Retirada definitiva antecipada autorizada: registrar saída e etapas não realizadas, sem simular conclusão ou exigir produção regular.
- FLO-039.V02 — Retirar material antecipadamente sem marcar etapas pendentes como concluídas.

#### FLO-040 — Controlar custódia e saldos
**Atores:** Responsável autorizado pela consulta ou emissão de custódia.
**PER:** PER-131, PER-139, PER-140, PER-141, PER-230, PER-231, PER-232.
**Pré-condições:** Custódia e saldos por origem; consulta, emissão e exportação distintas; efeitos das movimentações concretas C-035/037/038/041.
**Entradas:** Remessa de origem, acontecimentos físicos, filtros e escopo.
**Fluxo principal:** 
- FLO-040.P01 — Consultar acontecimentos e vínculos de custódia.
- FLO-040.P02 — Apurar saldos por remessa de origem e presença física.
- FLO-040.P03 — Apresentar resultado conforme escopo.
- FLO-040.P04 — Emitir ou exportar somente com autorização própria.
- FLO-040.P05 — Encaminhar divergência física à correção específica.
**Fluxos alternativos:** FLO-040.A01 — Consultar 131/139/230; emitir 140; gerar 231; exportar 141/232.
**Fluxos de exceção:** FLO-040.E01 — Saldo incompatível exige análise; não ajustar manualmente por mera consulta.
**Transições operacionais:** Localização, custódia e saldos apurados conforme registros válidos.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Relatório ou exportação disponível; Falha de relatório ou exportação (quando aplicável).
**Referências:** RF-048; RN primárias recuperadas: RN-204, RN-205, RN-206, RN-207, RN-208;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-025, RNF-034, RNF-038, RNF-044, RNF-090.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.16, PC-03.09, PC-04.05, PC-04.14, PC-04.23, DOC04:10.02, DOC04:10.03, DOC04:10.10, DOC04:AUD-05; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-040.V01 — RF-048: Transferir 20 documentos entre remessas: manter saldos por origem e alterar distribuição física; quantidade desconhecida gera saldo parcial.
- FLO-040.V02 — Documento transferido mantém saldo vinculado à remessa de origem.

#### FLO-041 — Encerrar remessa definitivamente
**Atores:** Responsável autorizado pelo encerramento definitivo.
**PER:** PER-073.
**Pré-condições:** Encerramento definitivo distinto do encerramento cadastral; todas as divergências resolvidas e saldos tratados; reabertura C-041.
**Entradas:** Remessa, encerramento cadastral, saldos, saídas e divergências.
**Fluxo principal:** 
- FLO-041.P01 — Conferir encerramento cadastral, saldos e devoluções aplicáveis.
- FLO-041.P02 — Verificar resolução integral das divergências e demais dependências.
- FLO-041.P03 — Confirmar encerramento definitivo autorizado.
- FLO-041.P04 — Preservar histórico e impedir reabertura implícita.
**Fluxos alternativos:** FLO-041.A01 — Encerrar 073; reabertura excepcional remete FLO-042.
**Fluxos de exceção:** FLO-041.E01 — Divergência não resolvida ou saldo incompatível impede encerramento definitivo.
**Transições operacionais:** Remessa definitivamente encerrada sem apagar histórico.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-049; RN primárias recuperadas: RN-209, RN-210;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-044, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-04.09, PC-04.24, PC-04.25, DOC04:10.09; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-041.V01 — RF-049: Encerrar definitivamente remessa com documento originário ainda sob custódia em outra caixa: rejeitar.
- FLO-041.V02 — Tentar encerrar definitivamente com divergência aguardando esclarecimento: impedir.

#### FLO-042 — Corrigir saída e registrar nova entrada
**Atores:** Responsável autorizado pela operação logística corretiva.
**PER:** PER-135, PER-136, PER-137, PER-138, PER-143, PER-144.
**Pré-condições:** Correção de movimentação, regularização, reabertura, estorno e nova entrada distintos; novo recebimento real não é estorno.
**Entradas:** Acontecimento original, evidência física, remessa e justificativa.
**Fluxo principal:** 
- FLO-042.P01 — Identificar acontecimento logístico incorreto ou nova entrada real.
- FLO-042.P02 — Distinguir correção, estorno, reabertura e novo recebimento.
- FLO-042.P03 — Conferir realidade física e dependências.
- FLO-042.P04 — Confirmar operação específica e preservar acontecimento anterior.
- FLO-042.P05 — Atualizar saldos conforme resultado.
**Fluxos alternativos:** FLO-042.A01 — Corrigir 135; regularizar devolução 136 ou retirada 137; reabrir 138; estornar 143; nova entrada real 144.
**Fluxos de exceção:** FLO-042.E01 — Não confundir estorno de saída incorreta com nova entrada após saída real.
**Transições operacionais:** Acontecimento corretivo vinculado e saldo ajustado conforme realidade física.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-050; RN primárias recuperadas: RN-211, RN-212, RN-213, RN-214;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-034, RNF-038, RNF-044, RNF-094, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.12, PC-04.20, PC-04.21, PC-05.27, DOC04:10.07, DOC04:10.08, DOC04:AUD-15; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-042.V01 — RF-050: Estornar saída incorreta após validação física: registrar ajuste vinculado; nova entrada física real exige novo cadastro e etiqueta.
- FLO-042.V02 — Registrar retorno após saída real como nova entrada, não estornar saída válida.

### MP-11 — Turnos e disponibilidade

#### FLO-043 — Configurar turnos, equipe e disponibilidade
**Atores:** Administrador autorizado dos turnos e responsável operacional pela programação individual.
**PER:** PER-161, PER-162, PER-163, PER-164, PER-165, PER-166, PER-167, PER-168, PER-169, PER-170, PER-171, PER-172, PER-174.
**Pré-condições:** Turnos globais versus disponibilidade individual; conectividade é informação, não ação de presença; inativos excluídos de novas atribuições; lacunas LD-04–06.
**Entradas:** Turno, vigência, trabalhador, calendário, exceções e dependências.
**Fluxo principal:** 
- FLO-043.P01 — Selecionar configuração global de turno ou programação individual.
- FLO-043.P02 — Validar vigência, calendário, disponibilidade e autoridade aplicável.
- FLO-043.P03 — Apresentar impacto nas ocorrências e atribuições.
- FLO-043.P04 — Confirmar configuração preservando ocorrências iniciadas e exceções válidas.
- FLO-043.P05 — Identificar equipe programada sem confundir conectividade com disponibilidade.
**Fluxos alternativos:** FLO-043.A01 — Consultar 161/171/172/174; cadastrar 162; alterar 163; desativar 164; reativar 165; excluir 166 se admitido; programar 167–170.
**Fluxos de exceção:** FLO-043.E01 — Ocorrência iniciada preservada; sobreposição incompatível impede configuração; inativo não elegível.
**Transições operacionais:** Programação aplicável atualizada sem alterar atribuições automaticamente.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-063, RF-065; RN primárias recuperadas: RN-268, RN-269, RN-270, RN-271, RN-272, RN-273, RN-278, RN-279, RN-280;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-014, RNF-016, RNF-035, RNF-045, RNF-047, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:12.01, DOC04:12.02, DOC04:12.03, DOC04:12.04, DOC04:12.05, DOC04:12.06, DOC04:12.11, DOC04:AUD-11; blocos DOC05/CA05 relacionados: 04.
**Cenários de validação:** 
- FLO-043.V01 — RF-063: Aplicar flexibilização autorizada de turno: calcular equipe pelo horário individual aplicável, independentemente de conexão.
- FLO-043.V02 — RF-065: Desconectar usuário com caixa atribuída: mostrar conectividade correspondente e preservar responsabilidade.
- FLO-043.V03 — Alterar turno durante ocorrência iniciada: preservar ocorrência e atividade.

#### FLO-044 — Tratar passagem de turno
**Atores:** Trabalhador titular e responsável autorizado por redistribuição.
**PER:** PER-097, PER-098, PER-099, PER-100, PER-104, PER-105, PER-107, PER-108, PER-120, PER-121, PER-122, PER-123, PER-134.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Passagem de turno usa operações existentes conforme hipótese; aviso não move material; destinação de urgente C-027.
**Entradas:** Horário individual, atividades, atribuições e urgentes remanescentes.
**Fluxo principal:** 
- FLO-044.P01 — Identificar encerramento individual aplicável e atividades remanescentes.
- FLO-044.P02 — Notificar uma vez quando houver atividade em andamento.
- FLO-044.P03 — Selecionar destinação autorizada de atividades e urgentes.
- FLO-044.P04 — Confirmar interrupção, retomada ou redistribuição conforme ação.
- FLO-044.P05 — Preservar progresso e responsabilidade até confirmação.
**Fluxos alternativos:** FLO-044.A01 — Interromper 104; retomar 105; encaminhar 107; atribuir/liberar 097–100; intervenção 108; destinar urgente 120–123/134.
**Fluxos de exceção:** FLO-044.E01 — Notificação não confirma ação; mudança de data não é encerramento.
**Transições operacionais:** Passagem de turno expressamente registrada, sem perda de progresso.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Encerramento de turno com atividade em andamento; Interrupção; Redistribuição de caixa (quando confirmadas).
**Referências:** RF-064; RN primárias recuperadas: RN-274, RN-275, RN-276, RN-277;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-014, RNF-016, RNF-035, RNF-047, RNF-054, RNF-055.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-03.19, DOC04:12.07, DOC04:12.08, DOC04:12.09; blocos DOC05/CA05 relacionados: 04.
**Cenários de validação:** 
- FLO-044.V01 — RF-064: Encerrar turno com atividade em curso em duas sessões: gerar uma ocorrência sincronizada, sem mover material.
- FLO-044.V02 — Encerramento com atividade em andamento: notificar uma vez sem interromper.

#### FLO-045 — Administrar calendário operacional
**Atores:** Administrador com PER-290/291 global ou PER-292/293 setorial; consulta e configuração independentes.
**PER:** PER-290, PER-291, PER-292, PER-293.
**Pré-condições:** Escopo autorizado, classificação e efeito válidos, vigência inequívoca, impacto conferido.
**Entradas:** Acontecimento, classificação, efeito, data/período/recorrência, setor se aplicável, justificativa e impacto.
**Fluxo principal:** 
- FLO-045.P01 — Identificar abrangência global ou setorial.
- FLO-045.P02 — Definir classificação, efeito, data, período ou recorrência anual.
- FLO-045.P03 — Validar precedência e impacto, inclusive programação em andamento.
- FLO-045.P04 — Confirmar configuração mediante privilégio específico.
- FLO-045.P05 — Preservar histórico, atividades e atribuições.
**Fluxos alternativos:** FLO-045.A01: consultar sem alterar; FLO-045.A02: incluir/configurar global; FLO-045.A03: configurar exceção setorial; FLO-045.A04: alterar futuro, encerrar vigência futura ou cancelar evento ainda não aplicado.
**Fluxos de exceção:** FLO-045.E02: negar retroatividade ordinária, exclusão e importação; FLO-045.E03: autoridade setorial não altera global; FLO-045.E04: preservar atividades e atribuições. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Condições das decisões DOC05 e CA05 aprovadas. Aplicar FLO-055.
**Transições operacionais:** Programação resultante atualizada no contexto e vigência válidos, sem alteração automática de operações.
**Unidade de integridade:** Cada operação administrativa e dependências obrigatórias; não compor com alteração de turno/atribuição.
**Referências:** RF-063, RF-065; RN primárias recuperadas: RN-268, RN-269, RN-270, RN-271, RN-272, RN-273, RN-278, RN-279, RN-280;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-035, RNF-045, RNF-047, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC05:04.01–23 (conforme ação concreta); CA05-08–13. Incidência condicionada à ação concreta.
**Cenários de validação:** 
- FLO-045.V01 — RF-063 complementado / DOC05:04.02, 04.11–13: configurar exceção setorial futura autorizada; preservar calendário global e ocorrências iniciadas, atividades e atribuições.
- FLO-045.V02 — RF-063 complementado / CA05-08–13: titular apenas de PER-292 consulta seu setor, mas não configura; PER-293 não autoriza alteração global. Revalidar impacto antes de confirmar configuração.
- FLO-045.V90 — Feriado sem expediente não bloqueia operação autorizada; exceção setorial não altera global; negar configuração com privilégio apenas de consulta.

### MP-12 — Trabalhadores, acesso e autorização

#### FLO-046 — Administrar perfis e permissões; validar e revogar
**Atores:** Autoridade de concessão especificamente habilitada.
**PER:** PER-013, PER-014, PER-015, PER-016, PER-017, PER-018, PER-019, PER-020, PER-021, PER-022, PER-108, PER-116.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Privilégios por ação, escopo e perfil; negar autoelevação; revogação não desloca material; tratamento remanescente exige autorização concreta (C-013/016/017); PER-116 apenas hipótese admitida, não consequência automática.
**Entradas:** Trabalhador, perfil, privilégio, escopo, etapa e autoridade delegada.
**Fluxo principal:** 
- FLO-046.P01 — Identificar trabalhador, domínio, perfil, ação e escopo.
- FLO-046.P02 — Verificar autoridade de concessão, restrições e negações.
- FLO-046.P03 — Confirmar alteração ou revogação autorizada sem autoelevação.
- FLO-046.P04 — Reavaliar acesso efetivo e preservar atribuições para tratamento específico.
**Fluxos alternativos:** FLO-046.A01 — Conceder 013; alterar 014; revogar 015; delegar 016; padrão 017; perfis 018/019; escopos 020/021; etapa 022.
**Fluxos de exceção:** FLO-046.E01 — Negação prevalece; impedir autoelevação e concessão fora da autoridade; tratar atribuições por via própria.
**Transições operacionais:** Autorização efetiva reavaliada sem transferência automática de materiais.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Alteração de permissões.
**Referências:** RF-066, RF-068, RF-069, RF-070; RN primárias recuperadas: RN-281, RN-282, RN-283, RN-284, RN-285, RN-286, RN-287, RN-292, RN-293, RN-294, RN-295, RN-296, RN-297, RN-298, RN-299, RN-300, RN-301, RN-302, RN-303, RN-304, RN-305, RN-306, RN-307, RN-308, RN-309, RN-310;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-005, RNF-006, RNF-007, RNF-008, RNF-050, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:01.01, DOC04:01.02, DOC04:01.03, DOC04:01.04, DOC04:01.05, DOC04:02.01, DOC04:02.02, DOC04:02.03, DOC04:02.04, DOC04:02.06, DOC04:04.01, DOC04:04.02, DOC04:04.03, DOC04:04.04, DOC04:04.05, DOC04:04.06, DOC04:04.07, DOC04:04.09, DOC04:15.09, DOC04:15.10, DOC04:16.06, DOC04:16.07, DOC04:16.11, DOC04:AUD-03; blocos DOC05/CA05 relacionados: CA05.
**Cenários de validação:** 
- FLO-046.V01 — RF-066: Adicionar perfil administrativo autorizado: manter perfil operacional e escopos independentes.
- FLO-046.V02 — RF-068: Configurar regra Herdar, Permitir ou Negar: aplicar matriz e escopo vigentes sem presumir permissões não definidas.
- FLO-046.V03 — RF-069: Revogar autorização enquanto caixa está atribuída: bloquear nova ação não autorizada, preservar progresso e responsabilidade até operação válida.
- FLO-046.V04 — RF-070: Consultar dado fora do escopo por interface ou cache: impedir exposição; atuação assistida não assume identidade do executor.
- FLO-046.V05 — Revogar privilégio com atribuição existente: impedir operação incompatível e preservar atribuição para tratamento.

#### FLO-047 — Gerenciar trabalhador e acesso
**Atores:** Responsável administrativo cadastral e titular na consulta própria.
**PER:** PER-001, PER-002, PER-003, PER-004, PER-005, PER-006, PER-007, PER-008, PER-009, PER-280.
**Pré-condições:** Cadastro, acesso e situação independentes; desativação revoga sessões e preserva atribuições; dados próprios não são consulta administrativa.
**Entradas:** Trabalhador, dados cadastrais, conta, acesso e situação.
**Fluxo principal:** 
- FLO-047.P01 — Identificar trabalhador e ação cadastral.
- FLO-047.P02 — Validar autoridade e dados mínimos.
- FLO-047.P03 — Confirmar cadastro, alteração, desativação ou reativação.
- FLO-047.P04 — Na desativação, impedir acesso e revogar sessões preservando atribuições.
- FLO-047.P05 — Reativar credenciais somente por ação própria.
**Fluxos alternativos:** FLO-047.A01 — Cadastrar 001; alterar 002; desativar 003; reativar 004; consultar 005/280; conta e acesso 006–009.
**Fluxos de exceção:** FLO-047.E01 — Reativação cadastral não reativa automaticamente acesso; desativação não transfere materiais.
**Transições operacionais:** Cadastro e acesso atualizados conforme ações independentes.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-067; RN primárias recuperadas: RN-288, RN-289, RN-290, RN-291;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-001, RNF-005, RNF-008, RNF-013, RNF-014, RNF-035, RNF-095.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:03.01, DOC04:03.02, DOC04:03.03, DOC04:03.04, DOC04:03.05, DOC04:04.09, DOC04:15.09, DOC04:15.10, DOC04:AUD-08; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-047.V01 — RF-067: Cadastrar trabalhador sem credenciais: manter registro válido e distinguir habilitação de acesso da situação cadastral.
- FLO-047.V02 — Reativar cadastro sem PER-009: acesso não reativado automaticamente.

#### FLO-048 — Registrar execução assistida
**Atores:** Registrador autorizado e executor efetivo elegível.
**PER:** PER-101, PER-108.
    - Condições especiais (somente na ação concreta): PER-108: Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação.
**Pré-condições:** Apenas Supervisor na assistência; autorização concreta e elegibilidade do executor, mesmo sem credenciais; PER-108 se intervenção aplicável; excluir logística privativa, produção e atos excepcionais não admitidos.
**Entradas:** Executor, registrador, atividade, atribuição e ação concreta.
**Fluxo principal:** 
- FLO-048.P01 — Identificar supervisor registrador, executor efetivo e atividade.
- FLO-048.P02 — Validar PER-101, elegibilidade do executor e autorização concreta.
- FLO-048.P03 — Verificar limites de assistência e intervenção cumulativa quando aplicável.
- FLO-048.P04 — Confirmar registro distinguindo autoria e registrador.
**Fluxos alternativos:** FLO-048.A01 — Registrar assistência 101 com autorização concreta; intervenção 108 quando aplicável.
**Fluxos de exceção:** FLO-048.E01 — Não simular autoria nem emprestar privilégio ao executor.
**Transições operacionais:** Registro identifica executor efetivo e registrador separadamente.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-018; RN primárias recuperadas: RN-068, RN-069, RN-070;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-041, RNF-047, RNF-092, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:07.07, DOC04:07.08, DOC04:07.09, DOC04:07.10, DOC04:07.11, DOC04:07.12, DOC04:AUD-13; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-048.V01 — RF-018: Supervisor registra atividade de trabalhador sem acesso: distinguir executor e registrador na consulta e nos indicadores.
- FLO-048.V02 — Assistência sem autorização da ação concreta: impedir.

#### FLO-049 — Autenticar, recuperar acesso e gerenciar sessão
**Atores:** Titular da conta e administrador especificamente autorizado.
**PER:** PER-006, PER-007, PER-008, PER-009, PER-010, PER-011, PER-012.
**Pré-condições:** Autenticação é capacidade de sistema; recuperação administrativa PER-010; sessões de terceiros distintas; preservar atribuições; procedimento técnico DOC-11.
**Entradas:** Identidade, conta, sessão e solicitação de recuperação.
**Fluxo principal:** 
- FLO-049.P01 — Identificar necessidade de autenticação, conta, recuperação ou sessão.
- FLO-049.P02 — Validar identidade e autorização da ação administrativa quando aplicável.
- FLO-049.P03 — Executar procedimento admitido sem expor credenciais.
- FLO-049.P04 — Confirmar resultado preservando atribuições e registrar auditoria pertinente.
**Fluxos alternativos:** FLO-049.A01 — Autenticar pelo mecanismo admitido; conta/acesso 006–009; recuperar 010; revogar sessão 011; consultar 012.
**Fluxos de exceção:** FLO-049.E01 — Recuperação sem condições obrigatórias definidas ou comprovadas deve ser impedida; não expor credenciais.
**Transições operacionais:** Sessão ou acesso atualizado sem alteração de atribuições.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-093; RN primárias recuperadas: consultar RF e fontes;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-001, RNF-002, RNF-003, RNF-008, RNF-009, RNF-015, RNF-017, RNF-035.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:03.05, DOC04:03.06, DOC04:03.07, DOC04:03.08, DOC04:04.09, DOC04:15.09, DOC04:15.10; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-049.V01 — RF-093: Autenticar usuário habilitado: permitir sessão válida; encerrar sessão sem alterar atribuição; acesso não habilitado permanece impedido.
- FLO-049.V02 — Revogar sessão de terceiro sem privilégio específico: negar.

### MP-13 — Comunicação, histórico e auditoria

#### FLO-050 — Registrar acontecimentos e distribuir notificações
**Atores:** Sistema para entrega derivada; administrador autorizado para configuração e reprocessamento.
**PER:** PER-182, PER-183, PER-184, PER-265, PER-266, PER-281, PER-282.
**Pré-condições:** Acontecimento é fato confirmado, não privilégio genérico; reprocessar mesmo evento sem duplicidade; configuração administrativa não muda norma.
**Entradas:** Acontecimento confirmado, destinatários, configuração e resultado de entrega.
**Fluxo principal:** 
- FLO-050.P01 — Identificar acontecimento efetivamente confirmado.
- FLO-050.P02 — Determinar notificações obrigatórias e destinatários autorizados.
- FLO-050.P03 — Registrar e distribuir ocorrência sem duplicidade.
- FLO-050.P04 — Sincronizar entre sessões e preservar o fato original.
- FLO-050.P05 — Reprocessar falha sem criar novo acontecimento indevido.
**Fluxos alternativos:** FLO-050.A01 — Consultar entrega 182/183; reprocessar 184; consultar/configurar 265/266 e 281/282 nas hipóteses admitidas.
**Fluxos de exceção:** FLO-050.E01 — Falha de entrega não cria novo acontecimento; não notificar destinatário sem acesso.
**Transições operacionais:** Ocorrência única e entrega rastreada, conforme matriz.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Aplicar a matriz integral conforme acontecimento efetivo.
**Referências:** RF-071, RF-072, RF-077; RN primárias recuperadas: RN-311, RN-312, RN-313, RN-314, RN-315, RN-316, RN-317, RN-318, RN-338, RN-339, RN-340;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-022, RNF-036, RNF-051, RNF-052, RNF-054, RNF-055, RNF-113.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-05.30, DOC04:13.01, DOC04:13.07, DOC04:13.08, DOC04:13.09, DOC04:13.10, DOC04:13.11; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-050.V01 — RF-071: Confirmar operação em lote: registrar acontecimentos individuais pertinentes; notificar somente conforme catálogo.
- FLO-050.V02 — RF-072: Gerar reprovação: distribuir aos destinatários efetivamente responsáveis e autorizados conforme matriz e essencialidade aprovadas.
- FLO-050.V03 — RF-077: Reprocessar comunicação já distribuída: evitar duplicidade; revogação impede recuperar conteúdo não autorizado.
- FLO-050.V04 — Reprocessar falha de entrega sem duplicar acontecimento original.

#### FLO-051 — Consultar e organizar notificações; retenção
**Atores:** Titular das notificações e administrador autorizado pela retenção.
**PER:** PER-175, PER-176, PER-177, PER-178, PER-179, PER-180, PER-181, PER-186.
**Pré-condições:** Notificações próprias, leitura, arquivo e preferências; retenção específica não apaga auditoria; nunca lidas/arquivadas não expiram inicialmente.
**Entradas:** Notificação própria, preferências, agrupamento e política de retenção.
**Fluxo principal:** 
- FLO-051.P01 — Consultar notificações próprias ou configurações autorizadas.
- FLO-051.P02 — Executar leitura, organização ou arquivamento conforme ação.
- FLO-051.P03 — Aplicar preferências sem suprimir obrigação normativa.
- FLO-051.P04 — Preservar retenção e auditoria conforme regras vigentes.
**Fluxos alternativos:** FLO-051.A01 — Consultar 175; ler 176/177; arquivar 178; desarquivar 179; expandir 180; preferências 181; retenção 186.
**Fluxos de exceção:** FLO-051.E01 — Preferência não suprime notificação obrigatória; retenção condicionada à política.
**Transições operacionais:** Organização individual preservada e retenção autorizada.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Não criar novo acontecimento por leitura/organização de notificação.
**Referências:** RF-073, RF-074; RN primárias recuperadas: RN-319, RN-320, RN-321, RN-322, RN-323, RN-324, RN-325, RN-326;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-013, RNF-051, RNF-054, RNF-055, RNF-113, RNF-114, RNF-115.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:13.02, DOC04:13.03, DOC04:13.04, DOC04:13.05, DOC04:13.06; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-051.V01 — RF-073: Agrupar cinco reprovações da mesma operação: preservar registros individuais; arquivar sem resolver reprovação; essencial não desativável.
- FLO-051.V02 — RF-074: Notificação nunca lida nem arquivada: não expirar inicialmente; primeira leitura inicia prazo de 90 dias configurável; remoção não apaga histórico.
- FLO-051.V03 — Arquivar notificação própria sem alterar a ocorrência histórica.

#### FLO-052 — Registrar histórico e correções
**Atores:** Responsável autorizado pela consulta, exportação ou regularização.
**PER:** PER-116, PER-202, PER-203, PER-204, PER-208, PER-209, PER-248, PER-249, PER-250.
**Pré-condições:** Consulta/exportação não autoriza regularizar; registro de fato é efeito das operações; regularização excepcional depende de hipótese admitida (LD-07/08).
**Entradas:** Histórico, filtros, escopo, atividade e eventual inconsistência.
**Fluxo principal:** 
- FLO-052.P01 — Identificar registro histórico ou necessidade de consulta/correção.
- FLO-052.P02 — Validar escopo de consulta ou exportação.
- FLO-052.P03 — Preservar fatos, autoria e valores anteriores.
- FLO-052.P04 — Encaminhar regularização excepcional de atividade ao procedimento específico.
- FLO-052.P05 — Registrar resultado autorizado.
**Fluxos alternativos:** FLO-052.A01 — Consultar 202–204/248; exportar 208/209/250; gerar 249; regularizar atividade 116 via FLO-054.
**Fluxos de exceção:** FLO-052.E01 — Não sobrescrever registro original; negar histórico fora de escopo.
**Transições operacionais:** Histórico consultável ou correção vinculada pelo procedimento específico.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Relatório ou exportação disponível; Falha de relatório ou exportação (quando aplicável).
**Referências:** RF-075; RN primárias recuperadas: RN-327, RN-328, RN-329, RN-330, RN-331, RN-332, RN-333, RN-334;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-091, RNF-092, RNF-093, RNF-094, RNF-097, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:08.11, DOC04:15.01, DOC04:15.02, DOC04:15.08; blocos DOC05/CA05 relacionados: 05.
**Cenários de validação:** 
- FLO-052.V01 — RF-075: Corrigir registro operacional: preservar acontecimento original e vincular correção, autoria e datas.
- FLO-052.V02 — Consulta individual de terceiro sem autorização: negar.

#### FLO-053 — Consultar e preservar auditoria; destinação condicionada
**Atores:** Responsável autorizado por auditoria ou destinação; execução técnica separada.
**PER:** PER-205, PER-207, PER-210, PER-211, PER-212, PER-269, PER-270, PER-271, PER-272, PER-277, PER-278, PER-279.
**Pré-condições:** Auditorias de escopos distintos; 206 é agrupador, não privilégio executável; arquivar/recuperar/destinar condicionados à política e execução técnica própria.
**Entradas:** Categoria de auditoria, filtros, política institucional e justificativa.
**Fluxo principal:** 
- FLO-053.P01 — Identificar categoria de auditoria ou ação de destinação.
- FLO-053.P02 — Validar autorização e escopo de consulta.
- FLO-053.P03 — Para arquivar, recuperar ou destinar, verificar política institucional e procedimento aprovado.
- FLO-053.P04 — Impedir execução enquanto condições obrigatórias estiverem indefinidas.
- FLO-053.P05 — Preservar trilha de auditoria.
**Fluxos alternativos:** FLO-053.A01 — Consultar 205/207/269/271; exportar 210–212/270/272; autorizar arquivamento 277, destinação 278 ou recuperação 279.
**Fluxos de exceção:** FLO-053.E01 — Política ou procedimento obrigatório indefinido impede execução; autorização não equivale a execução técnica.
**Transições operacionais:** Consulta ou autorização registrada sem perda indevida de auditoria.
**Unidade de integridade:** ação confirmada, conforme §10.
**Notificações:** Eventos candidatos de aplicação direta/condicional: Relatório ou exportação disponível; Falha de relatório ou exportação (quando aplicável).
**Referências:** RF-076; RN primárias recuperadas: RN-335, RN-336, RN-337;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-013, RNF-025, RNF-090, RNF-091, RNF-093, RNF-096, RNF-097, RNF-111, RNF-112, RNF-116, RNF-126.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC04:15.01, DOC04:15.02, DOC04:15.03, DOC04:15.04, DOC04:15.05, DOC04:15.06, DOC04:15.07, DOC04:15.09, DOC04:15.10, DOC04:AUD-07, DOC04:CF04-03; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-053.V01 — RF-076: Consultar auditoria sem autorização: rejeitar; consulta autorizada permite rastrear ajustes de produção conforme política aplicável.
- FLO-053.V02 — Autorizar destinação sem política aprovada: impedir.

#### FLO-054 — Regularizar registro individual de atividade
**Atores:** Registrador SUP/SER/CG com PER-116 individual efetiva; executor histórico comprovado; responsável por análise adicional quando exigido.
**PER:** PER-116.
**Pré-condições:** Uma das quatro hipóteses de registro posterior (indisponibilidade comprovada do SROD; falha técnica após reconciliação; omissão operacional comprovada; ausência constatada em conferência/auditoria com evidência), ou correção temporal/de autoria comprovada conforme DOC05:05.11/21; evidência suficiente, autoria confiável, elegibilidade histórica, autorização atual, dados obrigatórios e inexistência de duplicidade.
**Entradas:** Entidade, hipótese, evidências, executor, registrador, datas efetivas comprovadas, justificativa, valores e dependências.
**Fluxo principal:** 
- FLO-054.P01 — Distinguir registro posterior (uma das quatro hipóteses do campo 08) de correção temporal ou de autoria comprovada.
- FLO-054.P02 — Conferir resultado oficial e descartar duplicidade.
- FLO-054.P03 — Comprovar execução, autoria, elegibilidade histórica e autorização atual.
- FLO-054.P04 — Validar precisão temporal, dependências e impactos.
- FLO-054.P05 — Confirmar correção individual vinculada e auditada.
- FLO-054.P06 — Conferir efeitos e encaminhar ajustes específicos sem modificar produção automaticamente.
**Fluxos alternativos:** FLO-054.A01: registro posterior ausente, individualizado em uma das quatro hipóteses do campo 08; declaração isolada não autoriza automaticamente; FLO-054.A02: correção temporal comprovada; FLO-054.A03: correção de autoria comprovada; cada uma individual e vinculada.
**Fluxos de exceção:** FLO-054.E02: sem autoria ou horário obrigatório comprovado, impedir; FLO-054.E03: resultado desconhecido, reconciliar primeiro; FLO-054.E04: produção afetada, encaminhar ajuste próprio; FLO-054.E05: lote não admitido. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Condições das decisões DOC05 e CA05 aprovadas. Aplicar FLO-055.
**Transições operacionais:** Registro vinculado preserva original, autoria e datas; estado atual não muda salvo procedimento específico autorizado.
**Unidade de integridade:** Atividade individual; regularização em lote não admitida.
**Referências:** RF-075, RF-091; RN primárias recuperadas: RN-327, RN-328, RN-329, RN-330, RN-331, RN-332, RN-333, RN-334, RN-392, RN-393, RN-394;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-033, RNF-041, RNF-044, RNF-047, RNF-092, RNF-094, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC05:05.01–17, 05.19–21, 05.24–26; CA05-14. Incidência condicionada à ação concreta.
**Cenários de validação:** 
- FLO-054.V01 — RF-075: Corrigir registro operacional: preservar acontecimento original e vincular correção, autoria e datas.
- FLO-054.V02 — RF-075/RF-091 complementados / DOC05:05.05–11, 05.21: corrigir autoria ou data comprovada por registro individual vinculado; preservar original e momento real do registro; negar se faltar dado obrigatório ou evidência suficiente.
- FLO-054.V90 — Sem executor identificado: negar; horário obrigatório desconhecido: não estimar; produção confirmada não é editada automaticamente.

### MP-14 — Integridade e continuidade operacional

#### FLO-055 — Validar identidade, vínculos e operações
**Atores:** Sistema e responsável pela operação concreta, sem privilégio transversal próprio.
**PER:** Sem PER autônoma; ação concreta mantém autorização própria.
**Pré-condições:** Validação automática transversal da identidade, vínculos, regras e autorização; sem PER genérica adicional; aplica permissões de cada operação.
**Entradas:** Identidade, ação, escopo, estado, atribuição e condições cumulativas.
**Fluxo principal:** 
- FLO-055.P01 — Identificar ação concreta e identidade persistente das entidades.
- FLO-055.P02 — Validar acesso, escopo, etapa, responsabilidade, vínculos e estado na fonte oficial.
- FLO-055.P03 — Aplicar negações e condições cumulativas.
- FLO-055.P04 — Impedir ação incompatível sem criar privilégio genérico.
**Fluxos alternativos:** FLO-055.A01 — Validar ação própria, administrativa, operacional ou técnica conforme domínio.
**Fluxos de exceção:** FLO-055.E01 — Negar se autorização desconhecida ou condição obrigatória ausente.
**Transições operacionais:** Resultado de validação não concede privilégio nem altera estado.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-002, RF-088, RF-092; RN primárias recuperadas: RN-007, RN-008, RN-009, RN-010, RN-011, RN-012, RN-376, RN-377, RN-378, RN-379, RN-380, RN-395, RN-396, RN-397, RN-398, RN-399, RN-400;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-004, RNF-005, RNF-007, RNF-038, RNF-039, RNF-043, RNF-050.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.11, DOC04:01.01, DOC04:01.02, DOC04:01.03, DOC04:01.04, DOC04:01.05, DOC04:02.02, DOC04:02.04, DOC04:09.12, DOC04:16.06, DOC04:16.07, DOC04:16.11, DOC04:AUD-03; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-055.V01 — RF-002: Transferir documento entre caixas compatíveis: manter ID, etiqueta e origem; novo recebimento real: gerar nova identidade e etiqueta.
- FLO-055.V02 — RF-088: Enviar ação por interface alternativa com estado ou autorização inválidos: rejeitar no servidor sem alterar estado oficial.
- FLO-055.V03 — RF-092: Consultar posição registrada: não afirmar verificação física por sensor; não armazenar PDF digitalizado nem usar preferência para alterar regra.
- FLO-055.V04 — Permissão individual negada apesar de padrão de perfil: impedir.

#### FLO-056 — Confirmar operações críticas e lotes
**Atores:** Sistema e responsável autorizado pela operação concreta.
**PER:** Sem PER autônoma; ação concreta mantém autorização própria.
**Pré-condições:** Confirmação e unidades de integridade transversais; não criar PER para atomicidade; cada operação conserva sua autorização.
**Entradas:** Operação, unidade de integridade, versão concorrente e itens independentes.
**Fluxo principal:** 
- FLO-056.P01 — Identificar unidade de integridade da operação concreta.
- FLO-056.P02 — Revalidar condições e concorrência antes da confirmação.
- FLO-056.P03 — Confirmar unidade indivisível ou unidades independentes conforme regra de lote.
- FLO-056.P04 — Apresentar sucesso apenas após confirmação oficial e individualizar falhas.
**Fluxos alternativos:** FLO-056.A01 — Confirmar unidade indivisível ou lote de unidades independentes conforme regra.
**Fluxos de exceção:** FLO-056.E01 — Falha dentro da unidade impede confirmação parcial; resultado desconhecido remete FLO-057.
**Transições operacionais:** Resultado oficial por unidade, sem sucesso prematuro.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-089; RN primárias recuperadas: RN-381, RN-382, RN-383, RN-384, RN-385;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-031, RNF-032, RNF-037, RNF-041, RNF-042, RNF-044, RNF-050, RNF-060, RNF-091.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.18, PC-04.22, PC-05.24, PC-06.08; blocos DOC05/CA05 relacionados: metodologia 01.
**Cenários de validação:** 
- FLO-056.V01 — RF-089: Simular falha em operação indivisível: preservar estado anterior; lote independente informa sucesso parcial por item.
- FLO-056.V02 — Falhar um item de lote independente e preservar os demais confirmados.

#### FLO-057 — Tratar concorrência, reconexão e resultado desconhecido
**Atores:** Sistema e responsável autorizado pela reconciliação específica.
**PER:** PER-116, PER-135, PER-136, PER-137, PER-184.
**Pré-condições:** Recuperar estado e consultar resultado como garantias do sistema; somente regularização humana exige a PER concreta conforme hipótese; não permitir repetição incompatível.
**Entradas:** Identificador da operação, resposta, registro oficial e evidências físicas quando pertinentes.
**Fluxo principal:** 
- FLO-057.P01 — Identificar falha, reconexão ou resposta indeterminada.
- FLO-057.P02 — Consultar resultado oficial antes de repetir.
- FLO-057.P03 — Recuperar confirmação existente ou tratar ausência comprovada conforme operação.
- FLO-057.P04 — Se resultado permanecer desconhecido, impedir repetição incompatível e encaminhar reconciliação autorizada.
**Fluxos alternativos:** FLO-057.A01 — Recuperar confirmação existente; tratar não confirmação comprovada; regularizar 116/135–137 ou reprocessar 184 somente conforme ação.
**Fluxos de exceção:** FLO-057.E01 — Resultado ainda desconhecido impede repetição incompatível.
**Transições operacionais:** Resultado oficial recuperado ou inconsistência encaminhada sem duplicidade.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-090; RN primárias recuperadas: RN-386, RN-387, RN-388, RN-389, RN-390, RN-391;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-029, RNF-031, RNF-032, RNF-033, RNF-034, RNF-035, RNF-036, RNF-037, RNF-049, RNF-050, RNF-051, RNF-052, RNF-053, RNF-054, RNF-055, RNF-101.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-02.17, PC-06.09, PC-06.10, DOC04:13.08, DOC04:13.09; blocos DOC05/CA05 relacionados: 05.
**Cenários de validação:** 
- FLO-057.V01 — RF-090: Reenviar solicitação após perda de conexão: verificar resultado oficial e não repetir efeito; sem confirmação, sinalizar resultado desconhecido.
- FLO-057.V02 — Perder resposta após confirmação e consultar antes de repetir.

#### FLO-058 — Controlar exclusão e correção
**Atores:** Responsável autorizado pela correção ou exclusão concreta.
**PER:** PER-028, PER-034, PER-040, PER-046, PER-052, PER-063, PER-116, PER-278.
    - Condições especiais (somente na ação concreta): PER-063: Analisar dependências; exigir privilégio administrativo específico e, se afetar materiais, autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10.
**Pré-condições:** Exclusão/correção de entidade por ação concreta e condição normativa; destinação condicionada; não criar privilégio genérico de exclusão.
**Entradas:** Entidade, identidade, dependências, histórico, motivo e autorização.
**Fluxo principal:** 
- FLO-058.P01 — Identificar entidade e natureza da exclusão ou correção.
- FLO-058.P02 — Localizar procedimento específico e verificar identidade, histórico e dependências.
- FLO-058.P03 — Aplicar somente ação autorizada.
- FLO-058.P04 — Impedir exclusão ou correção genérica quando não admitida.
- FLO-058.P05 — Preservar registro e histórico.
**Fluxos alternativos:** FLO-058.A01 — Excluir 028/034/040/046/052 se admitido; corrigir 063/116 quando aplicável; destinação 278 condicionada.
**Fluxos de exceção:** FLO-058.E01 — Não substituir cancelamento ou desativação por exclusão; política indefinida impede destinação.
**Transições operacionais:** Ação específica confirmada preservando registros obrigatórios.
**Unidade de integridade:** ação confirmada, conforme §10.
**Referências:** RF-091; RN primárias recuperadas: RN-392, RN-393, RN-394;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-038, RNF-039, RNF-044, RNF-094, RNF-111, RNF-116, RNF-126.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** PC-01.14, DOC04:05.04; blocos DOC05/CA05 relacionados: 05.
**Cenários de validação:** 
- FLO-058.V01 — RF-091: Excluir entidade com dependência ou identidade protegida: rejeitar; correção autorizada preserva histórico conforme regra específica.
- FLO-058.V02 — Tentar excluir entidade com histórico protegido: impedir.

#### FLO-059 — Tratar inconsistência histórica residual
**Atores:** Responsável com permissão concreta de correção; não existe privilégio genérico de inconsistência.
**PER:** Sem PER autônoma; ação concreta mantém autorização própria.
**Pré-condições:** Inconsistência identificada, evidências, dependências e procedimento específico conhecido.
**Entradas:** Classe, entidade, registros anteriores, evidências, impactos e procedimento aplicável.
**Fluxo principal:** 
- FLO-059.P01 — Identificar e classificar inconsistência.
- FLO-059.P02 — Localizar procedimento corretivo específico.
- FLO-059.P03 — Conferir evidências, autorizações e unidades de integridade.
- FLO-059.P04 — Confirmar somente correções admitidas.
- FLO-059.P05 — Validar dependências antes de considerar resolvida.
- FLO-059.P06 — Se não houver procedimento, preservar inconsistência e impedir operações incompatíveis.
**Fluxos alternativos:** FLO-059.A01: cadastro; FLO-059.A02: custódia; FLO-059.A03: produção; FLO-059.A04: atividade PER-116; FLO-059.A05: resultado desconhecido FLO-057, conforme natureza.
**Fluxos de exceção:** FLO-059.E02: sem procedimento aprovado, preservar e impedir apenas operações incompatíveis; FLO-059.E03: dependências não resolvidas impedem declarar regularização integral. Aplicar FLO-057 se resultado desconhecido.
**Validações e pontos de decisão:** Condições das decisões DOC05 e CA05 aprovadas. Aplicar FLO-055.
**Transições operacionais:** Correções específicas confirmadas e dependências validadas ou inconsistência preservada para análise.
**Unidade de integridade:** Conforme operação específica; não criar unidade composta genérica.
**Referências:** RF-075, RF-091, RF-090; RN primárias recuperadas: RN-327, RN-328, RN-329, RN-330, RN-331, RN-332, RN-333, RN-334, RN-386, RN-387, RN-388, RN-389, RN-390, RN-391, RN-392, RN-393, RN-394;  PER conforme DOC-04.
    - RNF de incidência específica conforme operação: RNF-033, RNF-034, RNF-038, RNF-044, RNF-091, RNF-094, RNF-097, RNF-098.
    - RNF transversais de autorização, minimização e validação: RNF-004, RNF-007, RNF-013, RNF-043, RNF-050.
    - RNF condicionais a confirmação, falha ou auditoria: RNF-031, RNF-032, RNF-033, RNF-037, RNF-091, RNF-093, RNF-098.
**Decisões relacionadas:** DOC05:05.18–26; CA05-14; PC-03.14, PC-04.20, PC-05.18, PC-06.10. Incidência condicionada à ação concreta.
**Cenários de validação:** 
- FLO-059.V01 — RF-075: Corrigir registro operacional: preservar acontecimento original e vincular correção, autoria e datas.
- FLO-059.V02 — RF-091 complementado / DOC05:05.19, 05.22–25: inconsistência de entidade sem procedimento corretivo definido permanece registrada; impedir operação incompatível e encaminhar definição; não utilizar PER-116 para corrigir outra entidade.
- FLO-059.V03 — RF-090: Reenviar solicitação após perda de conexão: verificar resultado oficial e não repetir efeito; sem confirmação, sinalizar resultado desconhecido.
- FLO-059.V90 — Inconsistência sem procedimento: bloquear somente ação incompatível; correção de uma entidade não encerra dependências pendentes.

## 8. Matrizes de estados e transições
| Dimensão | Origem | Ação | Resultado / condição |
|---|---|---|---|
| Atividade | AGUARDANDO | Iniciar | Em execução, se elegível |
| Atividade | AGUARDANDO | Concluir diretamente | Concluída; duração indeterminada sem início válido |
| Atividade | Em execução | Interromper | Interrompida; preservar progresso |
| Atividade | Interrompida | Retomar | Em execução; não concluir diretamente |
| Atividade | Em execução | Concluir | Concluída |
| Atividade | CONCLUÍDO | Reprovar | REPROVADO; sem retorno distante |
| Tentativa | REPROVADO | Executar correção | Nova tentativa de correção; preservar reprovação anterior |
| Avaliação | REPROVADO | Aceitar correção em nova avaliação | Nova conclusão válida; preservar histórico |
| Divergência | Identificada | Analisar | Em análise |
| Divergência | Em análise | Solicitar esclarecimento | Aguardando esclarecimento |
| Divergência | Aguardando esclarecimento | Retomar análise | Em análise |
| Divergência | Em análise | Resolver | Resolvida, justificativa |
| Divergência | Resolvida | Reabrir | Análise autorizada |
| Produção | Em elaboração | Confirmar/encerrar elaboração | Confirmada atomicamente PER-150+151 |
| Produção | Em elaboração | Cancelar | CANCELADA, conforme PC-05.23 |
| Produção | Confirmada | Retificar ou estornar | RETIFICADA ou ESTORNADA, situação derivada de registro corretivo vinculado; original preservado |
| Produção | Confirmada | Complementar | Registro complementar vinculado, sem reabertura da produção original |

Complementação conferida contra PC-03.01/02 (DOC-14): nomenclatura oficial AGUARDANDO, EM EXECUÇÃO, INTERROMPIDO, CONCLUÍDO e REPROVADO. A reprovação mantém a tentativa anterior; executar correção gera nova tentativa sem apagar a reprovação; aceitar correção em nova avaliação gera nova conclusão válida. Não concluir diretamente de INTERROMPIDO. FLO-015–021. PC-04.08 admite análise, esclarecimento, resolução, retorno à análise e reabertura justificada, com histórico (FLO-008); as linhas acima não constituem lista exaustiva de caminhos autorizados. A situação de produção confirmada não é etapa de execução. A confirmação e fechamento são o mesmo ato, PER-150+151.

PC-03.15 (FLO-024/025): retirada exige disponibilidade física e custódia, localização e atribuição conhecidas, ausência de simultaneidade incompatível, responsabilidade individual e impedimento na caixa original; preservar progresso. A ausência física não desaparece pelo encaminhamento da caixa. As dimensões de custódia, atribuição, selos e situação derivada não são estados da atividade. A matriz integral dessas dimensões permanece sujeita à auditoria.

### 8.A — Dimensões independentes (complementação)
| Dimensão | Operação | Efeito e limite | Fonte |
|---|---|---|---|
| Situação derivada da caixa | Recalcular apresentação | DEVOLVIDA > CONCLUÍDA > EM PENDÊNCIAS > APTA PARA ENCAMINHAMENTO > EM EXECUÇÃO > DISPONÍVEL; precedência visual, não supressão de condições | PC-03.03 |
| Condição cadastral | Cancelar caixa | CANCELADO separado da situação derivada; impedir operações incompatíveis | PC-03.04 |
| Presença física | Cancelar urgente ausente | Manter impedimento até retorno físico ou destinação definitiva formalizada | PC-03.18 |
| Atribuição e turno | Encerrar turno com urgente | Continuidade, interrupção, encaminhamento, retorno ou redistribuição individual por ação autorizada | PC-03.19 |
| Custódia e origem | Transferir documento | Saldo na origem; distribuição física na caixa atual; baixa somente na saída efetiva | PC-04.14 |
| Custódia e elegibilidade | Transferir entre caixas | Disponibilidade física, custódia válida, compatibilidade institucional e de fluxo, autorização e ausência de conflitos | PC-04.15 |

### 8.B — Condições complementares de transição e preservação

Recuperação literal das decisões vigentes do DOC-14 v1.3; estas condições complementam as matrizes anteriores, sem criar estados ou permissões.

| Decisão | Condição aprovada |
|---|---|
| PC-03.05 | Origem do selo PENDENTE: B — Permitir origem manual autorizada ou derivação de condição prevista, com identificação da causa e de seu tratamento. |
| PC-03.06 | Múltiplas causas do selo PENDENTE: B — Registrar cada causa independentemente, mantendo o selo enquanto existir causa aplicável não resolvida. |
| PC-03.07 | Selos operacionais após cancelamento ou retirada: B — Encerrar as demandas incompatíveis com a condição terminal, preservando os selos e causas anteriores no histórico e as obrigações de custódia ainda existentes. |
| PC-03.08 | Coexistência de CANCELADO e RETIRADA: B — Admitir coexistência quando representarem fatos cadastrais e de custódia distintos, validamente registrados, sem reativação automática. |
| PC-03.09 | Destinação física de material cancelado: B — Preservar a custódia até destinação formal autorizada, sem presumir descarte, destruição ou saída física. |
| PC-03.10 | Cancelamento após produção confirmada: B — Preservar a produção originalmente confirmada e exigir análise e tratamento por retificação autorizada, quando aplicável. |
| PC-03.11 | Reativação quando existe cadastro substituto: B — Impedir a reativação incompatível até que o cadastro substituto receba tratamento autorizado e a unicidade operacional seja validada. |
| PC-03.12 | Reversão da condição RETIRADA: B — Permitir correção somente quando o evento de saída tiver sido registrado incorretamente; nova entrada física real constitui novo recebimento. |
| PC-03.13 | Condições operacionais após reativação: B — Revalidar progresso, vínculos, impedimentos e elegibilidade, preservando atividades válidas e exigindo atribuição autorizada quando necessária. |
| PC-03.14 | Correção cadastral com substituição de registro: B — Vincular os registros, reconciliar a identidade física e exigir validação expressa das atividades aproveitáveis; tratar produção e devoluções pelas regras específicas. |
| PC-03.16 | Atribuição e redistribuição de urgentes individuais: B — Permitir atribuição e redistribuição individual autorizada, sem duplicidade de responsabilidade sobre a mesma atividade e sem limite quantitativo artificial. |
| PC-03.17 | Retorno de urgente em etapa mais avançada: B — Preservar atividades válidas e ajustar expressamente atribuições individuais incompatíveis no retorno, sem regressão automática. |
| PC-03.20 | Retorno parcial de múltiplos urgentes: B — Resolver individualmente cada ausência, preservando as obrigações restantes e admitindo outras atividades compatíveis sem avanço irregular. |
| PC-03.21 | Falha identificada em etapa distante: B — Registrar pendência excepcional de qualidade e encaminhar para análise autorizada, impedindo avanço incompatível e sem retorno direto ou em cadeia; eventual alteração dessa restrição exige revisão normativa expressa. |
| PC-04.16 | Transferências e substituições após produção confirmada: B — Preservar a contabilização histórica, registrar a transferência ou substituição autorizada e encaminhar eventuais efeitos quantitativos ao procedimento de retificação definido no Bloco 05. |
| PC-04.17 | Conferência anterior à devolução: B — Conferir a identificação e a presença efetiva dos materiais envolvidos, distinguir retiradas anteriores, validar as condições da modalidade de saída e registrar a confirmação autorizada. |
| PC-04.18 | Documentos ausentes em devolução antecipada: B — Exigir retorno físico, retirada definitiva já formalizada ou outra destinação individual autorizada e registrada, compatível com a devolução da caixa. |
| PC-04.19 | Saída física de documentos cancelados: B — Permitir destinação ou devolução autorizada, registrando os itens efetivamente entregues e preservando cancelamento e histórico, sem considerar conclusão regular fictícia. |
| PC-04.20 | Estorno ou correção de devolução: B — Registrar correção ou estorno vinculado ao acontecimento original, com justificativa, autoria, conferência física e análise das dependências de produção, custódia e encerramento. |
| PC-04.21 | Novo recebimento físico no mesmo setor: B — Criar novo recebimento e novo registro documental com nova etiqueta quando o material for efetivamente recebido novamente, permitindo vínculo histórico com o cadastro anterior quando identificado. |
| PC-04.22 | Atomicidade das devoluções consolidadas: B — Permitir preparação e validação individual dos itens, mas exigir confirmação indivisível do conjunto efetivamente entregue, após ajuste expresso da seleção. |
| PC-04.23 | Cálculo dos saldos de custódia: B — Calcular saldos distintos de caixas e documentos a partir dos acontecimentos efetivos de entrada, constituição, transferência, correção e saída, distinguindo origem e localização atual, sem duplicar materiais. |
| PC-05.15 | Quantidade ausente ou inválida: B — Impedir a contabilização enquanto existir quantidade ausente ou inválida entre os documentos aplicáveis, exigindo regularização autorizada. |
| PC-05.17 | Correção quantitativa após CQ e antes da produção: B — Permitir correção autorizada e auditada, com revalidação da quantidade e da elegibilidade, distinguindo erro de registro de falha real de qualidade. |
| PC-05.18 | Correção das quantidades após produção confirmada: B — Preservar os valores originais e efetuar retificação oficial vinculada quando a correção afetar o resultado contabilizado. |
| PC-05.19 | Duração e liberação das reservas: B — Manter as reservas vinculadas à elaboração até confirmação, remoção, cancelamento ou liberação autorizada, sem expiração automática inicialmente. |
| PC-05.20 | Perda de elegibilidade após seleção: B — Impedir confirmação da seleção incompatível, identificar os itens afetados e exigir tratamento ou remoção expressa antes de nova tentativa. |
| PC-05.21 | Reserva e continuidade do fluxo físico: B — Permitir atividades e movimentações compatíveis, revalidando alterações que afetem a composição, os quantitativos ou a elegibilidade. |
| PC-05.22 | Complementação de produção diária já confirmada: B — Permitir complementação por novo registro vinculado à produção diária existente, com seleção, reserva, confirmação e histórico próprios. |
| PC-05.23 | Situações da entidade Produção: A — Adotar EM ELABORAÇÃO, CONFIRMADA, CANCELADA, RETIFICADA e ESTORNADA, sendo as duas últimas derivadas dos registros corretivos. |
| PC-05.24 | Atomicidade das contabilizações e ajustes: B — Exigir confirmação indivisível de cada produção, complementação, retificação ou estorno, incluindo itens, quantitativos, reservas afetadas e registros históricos correspondentes. |
| PC-05.25 | Reabertura versus registros corretivos: B — Manter a confirmação original e realizar complementações, retificações ou estornos por novos registros vinculados. |
| PC-05.26 | Estorno e nova contabilização do material: B — Permitir nova contabilização quando os efeitos anteriores correspondentes tiverem sido validamente estornados e as condições atuais forem satisfeitas, preservando os vínculos históricos. |

## 9. Condições, impedimentos e exceções
### 9.1 Catálogos aprovados (80 motivos; 13 categorias/tipos)
#### Divergência — Quantitativa
- Quantidade de caixas inferior à informada
- Quantidade de caixas superior à informada
- Quantidade de documentos inferior à informada
- Quantidade de documentos superior à informada
- Outra divergência quantitativa
#### Divergência — Identificação
- Identificação ausente
- Identificação ilegível
- Identificação incorreta
- Identificação duplicada
- Identificação incompatível com a remessa
- Outra divergência de identificação
#### Divergência — Incompatibilidade documental
- Material pertencente a outro cliente
- Material pertencente a outro projeto
- Material destinado a outro setor
- Composição documental divergente
- Material documental não previsto
- Outra incompatibilidade documental
#### Reprovação — Preparação física
- Higienização insuficiente
- Elementos de fixação não removidos
- Preparação física inadequada
- Outra não conformidade de preparação física
#### Reprovação — Qualidade das imagens
- Imagem ilegível
- Imagem desfocada
- Imagem cortada
- Orientação incorreta da imagem
- Inclinação inadequada da imagem
- Brilho ou contraste inadequado
- Presença de manchas, linhas ou artefatos de digitalização
- Resolução incompatível com o padrão aplicável
- Modo de cor incompatível com o padrão aplicável
- Outra não conformidade na qualidade das imagens
#### Reprovação — Integridade documental
- Página ou imagem ausente
- Página ou imagem duplicada indevidamente
- Página ou imagem pertencente a outro documento
- Sequência de páginas incorreta
- Quantitativo de páginas inconsistente
- Digitalização incompleta
- Outra não conformidade de integridade documental
#### Reprovação — Identificação e metadados
- Metadado obrigatório ausente
- Metadado incorreto
- Metadado incompatível com o documento
- Identificação documental incorreta
- Nomenclatura do arquivo incorreta
- Outra não conformidade de identificação ou metadados
#### Reprovação — Organização e remontagem
- Ordenação física incorreta
- Remontagem incompleta
- Remontagem inadequada
- Documento acondicionado incorretamente
- Outra não conformidade de organização ou remontagem
#### Reprovação — Conformidade técnica
- Arquivo digital ausente
- Arquivo digital corrompido
- Formato de arquivo incompatível
- Arquivo digital incompatível com o documento
- Padrão técnico aplicável não atendido
- Outra não conformidade técnica
#### Interrupção — Organização operacional
- Encerramento do turno
- Passagem de turno
- Redirecionamento autorizado de prioridade
- Redistribuição autorizada de atividades
- Necessidade de orientação operacional
- Indisponibilidade operacional temporária
- Outra necessidade de organização operacional
#### Interrupção — Impedimentos relacionados ao material
- Material temporariamente indisponível
- Necessidade de conferência do material
- Necessidade de esclarecimento documental
- Impedimento relacionado à condição física do material
- Ausência temporária de informação necessária
- Outro impedimento relacionado ao material
#### Interrupção — Infraestrutura e recursos
- Falha de equipamento
- Equipamento temporariamente indisponível
- Indisponibilidade de recurso ou insumo necessário
- Falha de software necessário à atividade
- Indisponibilidade de rede ou conectividade
- Falta de energia elétrica
- Outro impedimento de infraestrutura ou recurso
#### Interrupção — Interrupções institucionais
- Manutenção programada
- Suspensão operacional determinada pela gestão
- Participação em atividade institucional
- Situação excepcional de segurança operacional
- Outra interrupção institucional

Motivos genéricos exigem descrição; reprovação exige observação; interrupção e divergência conforme configuração. Uma ocorrência possui motivo principal. Manutenção independente por catálogo, sem exclusão nesta fase. Alteração semântica exige novo motivo.
### 9.2 Calendário operacional
Classificações: expediente habitual; feriado nacional; feriado estadual ou distrital; feriado municipal; ponto facultativo; recesso institucional; suspensão excepcional do expediente; expediente especial; outro evento de calendário (descrição obrigatória). Efeitos: expediente normal; sem expediente previsto; expediente diferenciado. Classificação não determina isoladamente o efeito.
Precedência: calendário global, exceção setorial, turno habitual e disponibilidade semanal, exceção individual, elegibilidade efetiva. Cadastro manual, data/período ou recorrência anual configurada. Não equivale a controle de ponto. Alterações com vigência expressa preservam ocorrências iniciadas, atividades e atribuições. Turnos especiais atravessam uma mudança de data, duração inferior a 24h, referência no início e datas efetivas preservadas. Notificação no fim real, não na meia-noite.

## 10. Unidades de integridade e operações em lote
| Operação | Unidade | Resultado parcial |
|---|---|---|
| Cadastro | Documento individual | Entre cadastros independentes |
| Atividade / lote | Atividade por documento | Entre documentos independentes |
| Movimentação de caixa | Movimentação completa | Não dentro da movimentação |
| Recebimento | Acontecimento físico confirmado | Entre acontecimentos independentes |
| Devolução consolidada | Conjunto efetivamente entregue | Não na confirmação do conjunto |
| Produção oficial e ajustes | Registro e elementos constitutivos | Não |
| Regularização excepcional | Atividade individual | Lote não admitido |

Conferência direta das unidades expressas no DOC-14: PC-02.18 (FLO-011, 015, 016, 019, 056): atividade independente, cadastro individual e movimentação indivisível de caixa. PC-06.08 (FLO-006): cada acontecimento de recebimento e registros constitutivos, sem presumir quantidades desconhecidas. PC-04.22 (FLO-037/038): preparação individual, confirmação indivisível do conjunto efetivamente entregue após ajuste expresso. PC-05.24 (FLO-033/034): cada produção, complementação, retificação ou estorno inclui itens, quantitativos, reservas afetadas e histórico correspondente. DOC05:05.14: regularização individual (FLO-054). RNF-041/042 e DOC03:07.06 exigem auditoria obrigatória consistente dentro da unidade crítica antes da confirmação; logs técnicos não necessariamente transacionais. RNF-036 exige evento durável junto à unidade aplicável e distribuição após confirmação.

As demais ações não recebem atomicidade de conjunto por analogia: a unidade editorial da ficha não é uma transação. As unidades não explicitadas acima permanecem para conferência específica; não habilitar operações compostas sem definição aprovada.

## 11. Eventos, notificações e auditoria
Preservar matrizes vigentes DOC-02 §10.4 e DOC-04 §9. Distinguir fato operacional confirmado, tentativa, falha efetivamente constatada e resultado desconhecido; falhas e alertas previstos na matriz são acontecimentos próprios. Notificação de encerramento uma vez por colaborador e horário individual aplicável se atividade em andamento, sincronizada entre sessões, sem interrupção automática. Matrizes de destinatários vigentes reproduzidas abaixo. Campo 20 das 59 fichas indexa eventos candidatos, sujeitos a validação semântica; ausência de associação não elimina obrigação vigente.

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

Inclusão, remoção e reserva refletem-se em tempo real para usuários autorizados. A prioridade, essencialidade, agrupamento e retenção foram aprovadas no Bloco 03 (referência histórica ao DOC-02 §10.5; aplicar DOC-02 e DOC-04 vigentes).

Aplicar DOC04:13.01–13.11 e DOC02:02.03, 02.07, 03.04–03.10: não notificar indiscriminadamente; revalidar conteúdo/destino; não ampliar acesso por evento; retenção vigente preservada. A matriz de destinatários não é matriz de privilégios.

### 11.A — Destino procedimental dos acontecimentos
Associação editorial ao produtor do acontecimento; FLO-050 distribui conforme matriz vigente, sem criar destinatários. Emitir apenas quando a condição nominal efetivamente ocorrer; os quatro acontecimentos de produção sem notificação permanecem apenas no histórico/atualização aplicável. Falha de relatório/exportação é acontecimento de falha efetivamente constatada, não confirmação de sucesso. Em FLO-044, o término de turno por si só não confirma interrupção ou redistribuição; estas exigem ato independente autorizado. Em FLO-039, saída excepcional não equivale automaticamente a devolução regular. Em FLO-013, mera consulta ou seleção não constitui atribuição. Em FLO-034, notificação de retificação que afete devolução exige devolução regular já realizada e efetivamente afetada. Em FLO-031/032, inclusão, remoção e reserva não geram notificação.

| Acontecimento | Processo de origem candidato | Condição de incidência (leitura procedimental) |
|---|---|---|
| Nova remessa disponibilizada | 007 | Disponibilização efetiva para cadastro, não mero recebimento. |
| Divergência identificada | 006, 008 | Divergência efetivamente identificada e registrada, não simples suspeita. |
| Atribuição de caixa | 013, 014 | Atribuição efetivamente confirmada; consulta ou seleção não basta. |
| Redistribuição de caixa | 014, 044 | Redistribuição confirmada com responsável anterior e novo responsável. |
| Urgência atribuída | 023 | Atribuição efetiva da urgência, não mera consulta. |
| Retirada temporária de urgente | 024 | Retirada temporária efetivamente registrada, com responsabilidade individual. |
| Retorno de urgente | 026, 028 | Retorno físico efetivamente registrado. |
| Retirada definitiva | 026, 028, 039 | Retirada definitiva formalizada conforme hipótese admitida. |
| Reprovação | 020 | Reprovação confirmada por ato autorizado. |
| Correção concluída | 021,027 | Conclusão da tentativa de correção, sem presumir aceitação na nova avaliação. |
| Interrupção | 017, 028, 044 | Interrupção efetivamente registrada; término de turno não basta. |
| Pendência resolvida | 018 | Resolução efetiva da pendência aplicável; não presumir resolução de outras causas. |
| Caixa encaminhada | 019,025 | Encaminhamento confirmado; destinatário individual somente quando houver atribuição. |
| Caixa integralmente concluída | 019 | Conclusão integral efetivamente apurada; não confundir com produção oficial. |
| Devolução confirmada | 038, 039 | Devolução efetivamente confirmada; preparação ou saída excepcional isolada não basta. |
| Encerramento de turno com atividade em andamento | 044 | Horário individual aplicável atingido com atividade em andamento; uma ocorrência por colaborador e horário, sincronizada entre sessões. |
| Alteração de permissões | 046 | Alteração efetiva de permissões; usuário afetado quando possuir acesso direto. |
| Exaustão ou alerta antecipado de sequencial | 002, 011 | Exaustão ou alerta antecipado efetivamente constatado; publicação de fórmula não equivale à geração. |
| Relatório ou exportação disponível | 035, 040, 052, 053 ; capacidades §13.B | Disponibilidade efetiva do relatório ou exportação solicitada. |
| Falha de relatório ou exportação | 035, 040, 052, 053 ; capacidades §13.B | Falha efetivamente constatada na solicitação; não confundir com resultado desconhecido ou sucesso. |
| Criação de produção em elaboração | 031 | Criação efetiva da elaboração; somente histórico. |
| Inclusão de caixas | 031,032 | Inclusão efetiva; somente histórico. |
| Remoção de caixas | 031, 032 | Remoção efetiva; somente histórico. |
| Reserva de caixas | 032 | Reserva efetiva; histórico e atualização operacional. |
| Liberação administrativa de reserva | 032 | Liberação administrativa efetivamente confirmada, distinta da remoção ordinária. |
| Perda de elegibilidade de caixa selecionada | 032 | Perda efetivamente constatada de elegibilidade de caixa selecionada. |
| Confirmação da produção | 033 | Confirmação indivisível da produção, PER-150 e PER-151. |
| Cancelamento da elaboração | 031,032 | Cancelamento autorizado e confirmado da elaboração, PER-156. |
| Confirmação de complementação | 034 | Complementação efetivamente confirmada, vinculada ao original. |
| Retificação confirmada | 034 | Retificação efetivamente confirmada, vinculada ao original. |
| Estorno confirmado | 034 | Estorno efetivamente confirmado, vinculado ao original. |
| Retificação que afete devolução regular realizada | 034 | Retificação confirmada que efetivamente afete devolução regular já realizada. |

## 12. Continuidade, recuperação e reconciliação
Consultar resultado oficial antes de repetir; preservar confirmação existente; se desconhecido, impedir repetição incompatível. Registro posterior somente pelas quatro hipóteses aprovadas em DOC05:05.02; correções temporais e de autoria comprovadas conforme DOC05:05.11/21; exigir evidência suficiente, autoria confiável, elegibilidade histórica, PER-116 atual, coerência temporal, análise de impacto, correção individual vinculada. Não inventar horários nem reabrir produção.
Classes: registro ausente; registro duplicado; inconsistência temporal; inconsistência de autoria; inconsistência de vínculo; inconsistência de estado; inconsistência de quantitativos; inconsistência físico-operacional; inconsistência de produção; outra inconsistência histórica (descrição obrigatória). Classificação procedimental, não nova entidade automaticamente.
Informações mínimas: entidade/atividade, natureza, hipótese normativa, procedimento, registros anteriores e corrigidos quando aplicáveis, executor quando relacionado à execução, registrador, momento efetivo conforme precisão comprovada, momento real da regularização, justificativa, referências às evidências, dependências/impactos quando aplicáveis, resultado. Encerrar após confirmação e validação de dependências. Sem procedimento definido, preservar inconsistência e bloquear somente ações incompatíveis.

## 13. Cobertura e condições cumulativas

O índice inverso de PER com linha está substituído pelas referências PER nas fichas. A classificação residual abaixo permanece.

### 13.C — Conferência de condições cumulativas

As condições abaixo são transcritas do catálogo da minuta DOC-04 v1.1; não representam concessão de privilégio.

| PER | Condição específica |
|---|---|
| PER-056 | Exige cumulativamente privilégio administrativo e autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10; validar compatibilidade e preservação. |
| PER-063 | Analisar dependências; exigir privilégio administrativo específico e, se afetar materiais, autorização operacional individual para SUP, SER ou CG (N COL), conforme AUD-10. |
| PER-101 | Assistência: P SUP, N demais; cadastramento, execução, interrupção, retomada, conclusão, correção e encaminhamento ordinário, com autorizações cumulativas; excluir atos administrativos, produção, decisões excepcionais e confirmações logísticas privativas. Registrar executor e registrador, justificar por contexto. A habilitação do executor físico não exige credencial; exigir sua elegibilidade e autorização operacional aplicável, distinta do acesso de autenticação. Não simular identidade; registrar responsável efetivo. |
| PER-108 | Autorização contextual cumulativa, não executável isoladamente. Exigir PER-097 para atribuir, PER-098 para redistribuir, PER-099 para liberar atribuição alheia, PER-104 para interrupção e PER-105 para retomada (observadas as condições específicas de autoria e atribuição), PER-125 para resolver impedimento; PER-114/115 quando se tratar de gestão de retrabalho de terceiro. Não utilizar permissões de atividade própria para registrar como se fosse o executor original: quando houver registro assistido, exigir também PER-101 e suas condições. Se a operação concreta não for normativamente admitida ou não possuir autorização verificável, negar. Preservar progresso, autoria, causas independentes e confirmação de movimentação. |
| PER-109 | Autorização etapa CQ e ação concreta; não substitui iniciar/concluir/reprovar. Autorização contextual cumulativa de CQ; exigir a PER concreta e a autorização individual da etapa; não é operação isolada que conclui CQ. |
| PER-150 | Concessão independente; revalidar, confirmar atomicamente, sem duplicação. Quando confirmar e fechar no mesmo ato, exigir PER-151 cumulativamente; não criar estado adicional. |
| PER-151 | Exigir cumulativamente PER-150 e PER-151 no ato de confirmação que encerra elaboração; não criar estado ou ato independente não previsto. |
| PER-283 | Privilégio administrativo específico para responsável designado; contextual e cumulativo com cada medida concreta autorizada, como PER-008/011/015, respeitando escopo, auditoria e proteção da última conta. Não é permissão emergencial irrestrita, não habilita execução técnica externa. |

## 14. Pendências e limitações

P-RN-041: não implementar retorno distante/reexecução em cadeia. P-RN-114/P-RNF-038: arquivamento, recuperação e destinação dependem de política institucional. P-RNF-020: recuperação de acesso depende de especificação técnica. P-RNF-025: unidades de integridade ainda sujeitas a auditoria. Oito LD tratadas documentalmente, sem baixa definitiva.

### 14.5 — Parecer de fechamento dos controles AUD05 — 18/12/2026

Resultado: fechamento do parecer de auditoria, não certificação integral. À data deste parecer, a Etapa 5 estava condicionada à deliberação expressa sobre as limitações abaixo; a AF05-01 posterior (§14.6) autorizou o encaminhamento, mantendo a obrigação de corrigir impedimentos materiais. Não presumir conformidade pela ausência de achado. Os resultados anteriores são históricos.

| Controle | Evidência comprovada ou registrada nas execuções anteriores | Limitação residual não dispensada |
|---|---|---|
| AUD05-01 | RNF-041/042: unidade aprovada e sucesso parcial apenas em unidades independentes, confrontados com DOC-03; índice de 966 pares reconciliado anteriormente | L05-01: pertinência individual dos pares e destinos técnicos não certificada |
| AUD05-02 | 33 transcrições PC conferidas anteriormente; RF-063 esclarecido nesta execução conforme PER-171/172 | L05-02: referências secundárias restantes não certificadas |
| AUD05-03 | PER-259–264 e PER-284–293 confrontadas com complementações RF e CA05-02–13; consulta operacional de equipe/programação não concede consulta administrativa de calendário | L05-03: autorização por perfil, cenário, escopo e cumulatividade não certificada integralmente |
| AUD05-04 | PC-05.23–25 e RNF-041/042: situações derivadas, registros vinculados e atomicidade preservados | L05-04: completude multidimensional e unidades residuais não certificadas |
| AUD05-05 | 32 linhas de destinatários conferidas anteriormente e condições individualizadas em §11.A | L05-05: caminhos de emissão e destinatários por cenário não certificados integralmente |
| AUD05-06 | Seis complementações RF examinadas; 80 motivos e oito LD rastreados anteriormente | L05-06: redação dos 80 motivos contra propostas originais e suficiência semântica de cada LD não certificadas |

Correção desta execução: RF-063 na minuta DOC-02 v1.1 explicita que PER-171 consulta equipe programada e PER-172 consulta própria programação, não consulta administrativa do calendário. Nenhum privilégio novo. As seis fontes oficiais tiveram hashes conferidos. Não foram realizados testes. A limitação histórica de 1.484 páginas permanece aceita.

Proposta histórica AF05-01 (posteriormente aprovada na alternativa B): autorizar harmonização de minutas com L05-01–06 expressamente registradas, sem dispensar correção de incompatibilidade material conhecida, sem declarar certificação integral, sem encerrar automaticamente as LD e sem autorizar emissão. Alternativamente, manter a auditoria aberta até certificação integral. Nenhum impedimento material adicional foi demonstrado na conferência dirigida desta execução; isso não comprova inexistência de impedimentos no universo não certificado.

## Anexo D — Tabelas de decisão
| Condição | Ação |
|---|---|
| Autorização ausente ou condição obrigatória ausente | Impedir operação incompatível |
| Resultado desconhecido | Consultar fonte oficial, não repetir incompatível |
| Produção confirmada afetada | Ajuste específico autorizado, não editar original |
| Não conformidade tardia sem retorno ordinário admissível | Pendência excepcional, não retorno distante |
| Motivo desativado | Impedir seleção nova, preservar ocorrências |
| Registro posterior sem evidência/autoria/dado obrigatório | Não confirmar |

### Complementação de controle da consolidação — CF05-01
CF05-01 — B: autorizada preparação do DOC-02 v1.1, complementando requisitos afetados, preservando 102 RF, catálogo de indicadores e decisões anteriores; emissão condicionada à aprovação documental.

Nesta revisão foram individualizados atores, entradas, modalidades, impedimentos e resultados das 47 fichas restantes e acrescentados cenários específicos. A unidade de integridade indicada em cada ficha é uma remissão à unidade normativa da operação, não uma nova definição de atomicidade; a conferência individual de RNF, notificações e associações secundárias permanece pendente.

**Registro histórico de submissão — Etapa 7 (18/12/2026):** aprovação conjunta solicitada para DOC-00 v1.5, DOC-02 v1.1, DOC-04 v1.1, DOC-05 v1.0 e DOC-14 v1.4. Preservar DOC-01 v1.1 e DOC-03 v1.0. Permanecem L05-01 a L05-06 (DOC-05 §14.5 e DOC-14 §12.2), a limitação histórica de releitura integral de 1.484 páginas e as limitações anteriores não superadas, inclusive P-RN-041. Não presumir baixa das LD, homologação ou autorização de implantação. Corrigir incompatibilidades materiais conhecidas. Emissão somente após aprovação expressa conforme EF-07 e EF-08.

---
