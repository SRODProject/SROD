# SROD-DOC-03 — Requisitos Não Funcionais

**Versão:** 2.0 | **Data:** 18/12/2026 | **Situação:** reestruturação para aprovação; não substitui a edição oficial até aprovação expressa.

**Fonte:** SROD-DOC-03_v1.0.md. **Destino:** `docs/SROD-DOC-03.md`.

Garantias verificáveis de qualidade, segurança, integridade, desempenho e operação. RNF-001–126 estáveis; metas preliminares não são SLA. Critérios são testes futuros.

Aplicar o conjunto DOC-00 a DOC-05 e DOC-14. IDs preservados; decisões posteriores expressas prevalecem no próprio escopo. Não inferir autorização, regra ou requisito a partir de associação editorial. Conflitos e pendências impeditivas devem ser resolvidos antes de implementar a parte afetada. As limitações anteriores permanecem (DOC-14 §12.2). Menções a emissões, auditorias e versões anteriores são históricas, não certificações desta reestruturação. Referências a seções suprimidas devem ser consultadas na versão-fonte identificada no cabeçalho.

## 04. Catálogo de requisitos

### 04.01. SEG — Segurança

#### RNF-001 — Autenticação individual

**Requisito:** Utilizar Supabase Auth para autenticação interna, com integração institucional futura possível; contas criadas administrativamente, sem autocadastro público; login por usuário ou e-mail cadastrado, resolução segura sem exposição; identidade técnica vinculada ao ID numérico operacional; trabalhador pode não possuir credencial; MFA fora da fase inicial.

**Aceitação:** Conta válida e habilitada autentica; inválida ou desabilitada não autentica; trabalhador sem credencial pode ser cadastrado; vínculo técnico-operacional consistente; não há autocadastro nem enumeração.

**Complementações aprovadas:** DOC03:01.01.

#### RNF-002 — Credenciais e recuperação

**Requisito:** Proteger senhas por mecanismos seguros do provedor, sem criptografia própria ou texto simples; cumprir 01.04 e 01.07 integralmente.

**Aceitação:** Testar limites, espaços, colagem, gerenciadores, senhas comuns/comprometidas e recuperação verificada/administrativa; redefinição revoga sessões antigas; senha atual não é exposta.

**Complementações aprovadas:** DOC03:01.04; DOC03:01.07.

#### RNF-003 — Transporte seguro

**Requisito:** Proteger comunicações com HTTPS e transporte seguro, incluindo credenciais e dados privados.

**Aceitação:** Conexões produtivas protegidas; tentativas de transmissão insegura não expõem dados ou credenciais.

#### RNF-004 — Autorização central

**Requisito:** Autorizar no servidor por perfil, ação, escopo, etapa e regras; negar se autorização não puder ser verificada; RLS restritiva nos recursos expostos pelas APIs Supabase além do backend; credenciais privilegiadas só servidor e bypass RLS exige autorização e escopo explícitos.

**Aceitação:** Solicitações diretas e interfaces não autorizadas negadas; testar RLS e serviços privilegiados com escopo autorizado e não autorizado.

#### RNF-005 — Menor privilégio

**Requisito:** Conceder somente privilégios necessários a usuário e serviço.

**Aceitação:** Matriz de permissões demonstra necessidade; tentativa fora do escopo rejeitada.

#### RNF-006 — Elevação indevida

**Requisito:** Impedir ampliação de privilégios por manipulação ou concessão além da autoridade do concedente.

**Aceitação:** Alterações de parâmetros e concessões não autorizadas rejeitadas; auditoria aplicável preservada.

#### RNF-007 — Restrição antes do frontend

**Requisito:** Não enviar dados sem autorização, inclusive em consultas, cache, exportações e eventos; ocultação visual não é controle suficiente.

**Aceitação:** Inspecionar respostas e eventos em contextos sem acesso: conteúdo proibido ausente.

#### RNF-008 — Sessões

**Requisito:** Manter sessões múltiplas identificáveis, encerramento individual/global, revogação administrativa e revalidação; cookies e sessão seguros; limites e atividade conforme 01.05.

**Aceitação:** Testar 12h absolutas, 60min de inatividade, aviso 5min, SSE/consultas automáticas sem reinício, revogação e renovação; atribuição preservada.

**Complementações aprovadas:** DOC03:01.05; DOC03:01.07.

#### RNF-009 — Proteção contra abuso e injeção

**Requisito:** Validar entradas, parametrizar consultas, proteger XSS/CSRF e limitar solicitações abusivas sem enumeração ou bloqueio permanente automático.

**Aceitação:** Tentativas representativas de injeção e abuso não causam efeitos indevidos; limitação proporcional e registros autorizados verificáveis.

**Complementações aprovadas:** DOC03:01.06.

#### RNF-010 — Segredos técnicos

**Requisito:** Manter segredos e credenciais privilegiadas exclusivamente em contexto servidor autorizado; vedar valores em Git, frontend, logs e exportações.

**Aceitação:** Inspeção de repositório, respostas, registros e configurações não identifica exposição de segredos.

#### RNF-011 — Segurança de dependências

**Requisito:** Avaliar dependências conforme política de vulnerabilidades RNF-118; ciclo de vida RNF-124.

**Aceitação:** Inventário e avaliação permitem identificar dependência afetada e impedir publicação conforme gravidade.

**Complementações aprovadas:** DOC03:01.09; DOC03:06.05.

#### RNF-012 — Proteção dos canais e armazenamento

**Requisito:** Aplicar criptografia em repouso e proteção adicional seletiva conforme risco, com mecanismos reconhecidos e sem criptografia própria; proteger canais, banco, backups, cache e arquivos pertinentes.

**Aceitação:** Verificar criptografia em repouso, mecanismos reconhecidos, autorização dos canais e proteção adicional definida por risco; justificar a seleção de medidas adicionais.

**Complementações aprovadas:** DOC03:01.03.

#### RNF-118 — Verificação de segurança

**Requisito:** Aplicar ASVS e Top 10 conforme 01.01; classificar vulnerabilidades e tratar conforme 01.09; não declarar certificação/conformidade antecipada.

**Aceitação:** Matriz de controles e evidências, com bloqueio crítico/alto conforme política; não aplicáveis justificados; versão/nível pendentes.

**Complementações aprovadas:** DOC03:01.01; DOC03:01.09.

### 04.02. PRI — Privacidade

#### RNF-013 — Minimização de dados

**Requisito:** Coletar, persistir e disponibilizar dados pessoais necessários a finalidade autorizada; operação real depende de autorização institucional.

**Aceitação:** Inventário de dados/finalidades e autorização aplicável demonstram necessidade; dados excessivos não coletados.

**Complementações aprovadas:** DOC03:01.02; DOC03:01.10.

#### RNF-014 — Privacidade individual

**Requisito:** Restringir dados e indicadores individuais ao próprio trabalhador e responsáveis autorizados conforme escopo; sem exposição competitiva.

**Aceitação:** Perfis sem autorização não consultam informações individuais por interface, serviço ou exportação.

#### RNF-015 — Erros e logs seguros

**Requisito:** Não expor credenciais ou conteúdo protegido desnecessário em erros, mensagens e diagnósticos; aplicar RNF-105.

**Aceitação:** Testar falhas com conteúdo sensível; registros e mensagens não revelam valores protegidos.

**Complementações aprovadas:** DOC03:07.05.

#### RNF-016 — Não vigilância

**Requisito:** Proibir vigilância pessoal, controle de ponto e avaliação comportamental não autorizada, gamificação, mecanismos competitivos e alertas por indicadores operacionais.

**Aceitação:** Inspecionar funcionalidades, métricas e telemetria: não há captura de teclado/mouse/tela para vigilância, gamificação, mecanismos competitivos ou alertas operacionais por indicador.

**Complementações aprovadas:** DOC03:07.05.

#### RNF-017 — Cache privado

**Requisito:** Isolar e invalidar cache, arquivos temporários e exportações privados conforme acesso; não usar cache como modo operacional offline.

**Aceitação:** Mudança de escopo, revogação e encerramento impedem reutilização indevida de recursos sob controle da aplicação.

**Complementações aprovadas:** DOC03:07.05.

#### RNF-119 — Classificação e dados protegidos

**Requisito:** Classificar interna/restrita/crítica, minimizar e proteger ambientes; dados fictícios padrão, exceções anonimizadas autorizadas, recuperação real isolada conforme CONS-01; operação real depende de autorização.

**Aceitação:** Verificar classificação, dados de teste/IA e autorização; pseudonimização não presumida anonimização; ambiente real protegido e isolado.

**Complementações aprovadas:** DOC03:01.02; DOC03:01.08; DOC03:01.10; DOC03:CONS-01.

### 04.03. DES — Desempenho

#### RNF-018 — Consulta comum

**Requisito:** Meta preliminar P95 ≤1 s de envio a resultado utilizável nas condições homologadas.

**Aceitação:** Medir P95 ponta a ponta conforme 02.01–03; registrar falhas e condições separadamente. A meta preliminar é atendida somente quando o P95 observado é ≤ 1 s nas condições de referência; registrar não atendimento e falhas separadamente, sem ocultar resultados.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.02; DOC03:02.03.

#### RNF-019 — Confirmação comum

**Requisito:** Meta preliminar P95 ≤2 s de envio confirmado a resultado oficial apresentado.

**Aceitação:** Medir P95 ponta a ponta, excluindo tempo humano; contabilizar falhas e resultados desconhecidos. A meta preliminar é atendida somente quando o P95 observado é ≤ 2 s nas condições de referência; registrar não atendimento e falhas separadamente, sem ocultar resultados.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.02; DOC03:02.03.

#### RNF-020 — Atualização operacional

**Requisito:** Meta preliminar P95 ≤2 s da confirmação na origem à atualização do destinatário conectado.

**Aceitação:** Medir P95 em sessões representativas autorizadas, sem confundir meta com prazo rígido por evento. A meta preliminar é atendida somente quando o P95 observado é ≤ 2 s nas condições de referência; registrar não atendimento e falhas separadamente, sem ocultar resultados.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.02; DOC03:02.03; DOC03:04.02.

#### RNF-021 — Carregamento inicial

**Requisito:** Meta preliminar P95 ≤3 s da navegação ao conteúdo principal utilizável.

**Aceitação:** Medir P95 de páginas comuns em ambiente de referência; contabilizar falhas. A meta preliminar é atendida somente quando o P95 observado é ≤ 3 s nas condições de referência; registrar não atendimento e falhas separadamente, sem ocultar resultados.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.02; DOC03:02.03.

#### RNF-022 — Notificações

**Requisito:** Meta preliminar P95 ≤3 s de evento confirmado a disponibilidade ao destinatário autorizado conectado.

**Aceitação:** Medir P95 da entrega interna; contabilizar falhas e recuperar entregas sem duplicidade. A meta preliminar é atendida somente quando o P95 observado é ≤ 3 s nas condições de referência; registrar não atendimento e falhas separadamente, sem ocultar resultados.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.02; DOC03:02.03; DOC03:04.02.

#### RNF-023 — Indicadores atuais

**Requisito:** Meta preliminar P95 ≤5 s de acontecimento confirmado a indicador atualizado, sem alterar catálogo/fórmulas.

**Aceitação:** Medir P95 e conferir consistência com fonte oficial; não transformar em prazo por evento. A meta preliminar é atendida somente quando o P95 observado é ≤ 5 s nas condições de referência; registrar não atendimento e falhas separadamente, sem ocultar resultados.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.02; DOC03:02.03; DOC03:04.02.

#### RNF-024 — Processamentos extensos

**Requisito:** Processar tarefas longas sem bloquear operações regulares; distinguir aceitação, espera, processamento e disponibilização, identificar falha/resultado, notificar internamente e revalidar acesso ao arquivo; prevenir acúmulo.

**Aceitação:** Executar tarefa extensa enquanto operação comum permanece utilizável; resultado identificável e acesso revalidado; metas próprias fundamentadas.

**Complementações aprovadas:** DOC03:02.02; DOC03:02.08.

#### RNF-025 — Grandes consultas

**Requisito:** Paginação no servidor, consultas indexadas, carregamento progressivo e virtualização quando necessária, inclusive Todos/Todas; sem truncamento silencioso.

**Aceitação:** Consultar conjunto grande, comparar total e resultados oficiais; opção Todos/Todas não carrega/renderiza indiscriminadamente nem omite itens.

**Complementações aprovadas:** DOC03:02.02.

### 04.04. CAP — Capacidade e escalabilidade

#### RNF-026 — Dimensionamento

**Requisito:** Dimensionar usuários, sessões, abas, conexões, solicitações, eventos, entidades, histórico, índices, backups, temporários e crescimento por dados reais.

**Aceitação:** Levantamento documenta população, turnos, frequências, concorrência, volumes e premissas; dados de demonstração não são capacidade oficial.

**Complementações aprovadas:** DOC03:02.03; DOC03:02.04; DOC03:02.05; DOC03:02.06.

#### RNF-027 — Carga

**Requisito:** Comprovar capacidade com cenários normal, pico, prolongado, sobrecarga e recuperação e equipamentos/redes representativos.

**Aceitação:** Registrar condições e resultados; normal/pico devem demonstrar atendimento às metas aplicáveis; registrar não atendimento como tal; sobrecarga preserva integridade/segurança e recuperação é demonstrada.

**Complementações aprovadas:** DOC03:02.03; DOC03:02.05; DOC03:02.07.

#### RNF-028 — Evolução da capacidade

**Requisito:** Medir, analisar, otimizar, ampliar e validar preservando arquitetura e regras; dimensionar notificações persistentes sem exclusão indevida.

**Aceitação:** Tendências e limites identificáveis; alterações revalidadas; notificações não expiradas preservadas.

**Complementações aprovadas:** DOC03:02.06; DOC03:02.09; DOC03:02.10.

### 04.05. DIS — Disponibilidade

#### RNF-029 — Aplicação online

**Requisito:** Aplicação web exclusivamente online; não confirmar operações oficiais offline.

**Aceitação:** Desconexão impede confirmação sem backend e cache não atua como modo operacional offline.

#### RNF-030 — Segregação de ambientes

**Requisito:** Separar desenvolvimento, homologação e produção com bancos, credenciais e configurações independentes; recuperação protegida conforme CONS-01.

**Aceitação:** Inspecionar segregação e isolamento; dados reais fora de produção somente no contexto protegido e autorizado de recuperação.

**Complementações aprovadas:** DOC03:01.08; DOC03:CONS-01.

#### RNF-120 — Disponibilidade

**Requisito:** Janela 24h×7d, medir mês civil no fuso oficial, A=(T-D)/T×100, sendo T a duração total do período de referência e D a duração acumulada das indisponibilidades abrangidas, sem duplicar intervalos simultâneos; bruta inclui manutenção, ajustada evidencia manutenção autorizada; percentual e medida-alvo a aprovar.

**Aceitação:** Reconstituir medidas de operações essenciais e componentes, distinguir rejeições legítimas e falha local; meta não presumida.

**Complementações aprovadas:** DOC03:03.01; DOC03:03.02; DOC03:03.03; DOC03:03.04.

#### RNF-121 — Manutenção e degradação

**Requisito:** Manutenção planejada/emergencial controlada e comunicada, preservar operações seguras independentes e transações confirmadas; aplicar 03.04–03.07 por componente, negar sem validação.

**Aceitação:** Simular falha de autenticação, autorização, banco, SSE, notificações, Dashboard e exportações; continuidade apenas segura e recuperação validada.

**Complementações aprovadas:** DOC03:03.04; DOC03:03.05; DOC03:03.06; DOC03:04.02.

### 04.06. CON — Confiabilidade

#### RNF-031 — Persistência confirmada

**Requisito:** Preservar efeitos confirmados perante falhas ordinárias; desastre tratado em RNF-109/110.

**Aceitação:** Simular interrupção após confirmação: efeito oficial não perdido nem duplicado; recuperação coerente.

#### RNF-032 — Idempotência

**Requisito:** Reenvios não duplicam efeitos, distinguindo operações legítimas novas; conservar evidências conforme 04.03.

**Aceitação:** Repetir solicitação idêntica e simular expiração técnica: restrições permanentes preservadas; nova operação legítima não rejeitada por semelhança.

**Complementações aprovadas:** DOC03:04.03.

#### RNF-033 — Resultado desconhecido

**Requisito:** Consultar resultado efetivo; se indeterminado, manter incerteza, impedir repetições incompatíveis e permitir reconciliação autorizada.

**Aceitação:** Simular perda de resposta antes/depois da confirmação; distinguir resultado conhecido e desconhecido sem inventar sucesso/falha.

**Complementações aprovadas:** DOC03:04.03.

#### RNF-034 — Recuperação de estado

**Requisito:** Recuperar fonte oficial após falhas, revalidar autorização, distinguir recuperação transitória de crítica; posição registrada não comprova posição física; divergência exige regularização autorizada.

**Aceitação:** Reconexão converge para estado oficial; recuperação crítica não libera sem validação; não inventa movimentação física ou confirmação.

**Complementações aprovadas:** DOC03:03.07; DOC03:04.04; DOC03:08.02.

#### RNF-035 — Preservação operacional

**Requisito:** Desconexão, expiração de sessão ou falha técnica não alteram automaticamente atribuições, atividades, localização ou custódia.

**Aceitação:** Simular desconexão e expiração com atribuição ativa; estado oficial não sofre conclusão, cancelamento ou transferência fictícia.

**Complementações aprovadas:** DOC03:01.05; DOC03:03.07.

#### RNF-036 — Eventos duráveis

**Requisito:** Registrar eventos duráveis junto à unidade transacional aplicável (outbox ou equivalente), distribuir após confirmação e recuperar com consumidores idempotentes.

**Aceitação:** Falha após confirmação e antes da entrega preserva evento; reentrega não duplica efeito; transação revertida não publica fato confirmado.

**Complementações aprovadas:** DOC03:04.04.

#### RNF-037 — Confirmação verdadeira

**Requisito:** Apresentar sucesso apenas após confirmação oficial; distinguir processamento, rejeição e resultado desconhecido.

**Aceitação:** Simular erro, atraso e perda de resposta; não exibir conclusão fictícia.

### 04.07. INT — Integridade

#### RNF-038 — Integridade referencial

**Requisito:** Preservar referências e vínculos obrigatórios durante criação, alteração e destinação.

**Aceitação:** Tentativas de criar referência inválida ou eliminar vínculo obrigatório rejeitadas.

**Complementações aprovadas:** DOC03:08.10.

#### RNF-039 — Identificadores protegidos

**Requisito:** Preservar unicidade, imutabilidade e não reutilização conforme regras específicas, distinguindo IDs operacionais numéricos e IDs técnicos.

**Aceitação:** Alterações ou reutilizações proibidas rejeitadas; correções autorizadas de outros campos não são impedidas indevidamente.

**Complementações aprovadas:** DOC03:04.03; DOC03:08.10.

#### RNF-040 — Geração concorrente

**Requisito:** Gerar etiquetas e identificadores de forma transacional protegida por escopo aplicável, sem MAX+1 desprotegido.

**Aceitação:** Emissões concorrentes por letra/setor/projeto/ano não duplicam etiquetas.

#### RNF-041 — Atomicidade

**Requisito:** Aplicar unidade de integridade aprovada: atividade independente, cadastro individual, movimento indivisível de caixa, recebimento, conjunto de devolução e produção conforme regras; incluir histórico/eventos obrigatórios quando integrantes da unidade.

**Aceitação:** Forçar falha em cada unidade; efeitos obrigatórios confirmados juntos ou revertidos, sem auditoria inconsistente.

**Complementações aprovadas:** DOC03:07.06.

#### RNF-042 — Persistência parcial

**Requisito:** Impedir persistência parcial incompatível; preservar sucesso parcial autorizado em unidades independentes e individualizar resultados.

**Aceitação:** Lote misto preserva unidades válidas e identifica rejeitadas, sem fragmentar unidade indivisível.

#### RNF-043 — Validação no servidor

**Requisito:** Validar estrutura, semântica, regras e condições declarativas; normalização somente configurada, conteúdo original preservado; fórmulas não alteram original; sem código arbitrário em regras declarativas.

**Aceitação:** Rejeitar entradas inválidas, preservar zero/falso válidos e metadados sem transformação; configuração incompatível não publicada.

#### RNF-044 — Consistência de estado

**Requisito:** Manter estado oficial, vínculos, histórico e acontecimentos coerentes conforme unidade de integridade.

**Aceitação:** Operações confirmadas reconciliam estado com histórico obrigatório; divergências detectadas e tratadas autorizadamente.

**Complementações aprovadas:** DOC03:07.06.

#### RNF-045 — Versionamento histórico

**Requisito:** Preservar versões de configurações, metadados, fórmulas e fluxos; publicar expressamente versão validada; migração autorizada não inventa valores nem altera etiquetas indevidamente; conservar o conteúdo original quando não houver transformação expressamente configurada, conforme DOC02:06.05.

**Aceitação:** Alteração de tipo/obrigatoriedade não reinterpreta cadastros históricos; dependências inválidas impedem publicação.

**Complementações aprovadas:** DOC03:06.03.

#### RNF-046 — Produção consistente

**Requisito:** Preservar reservas, confirmação, transferência, retificação e estorno segundo regras específicas, sem dupla contabilização ativa.

**Aceitação:** Operações concorrentes de produção/transferência não duplicam contabilização; retificações preservam resultado histórico.

**Complementações aprovadas:** DOC03:08.07.

#### RNF-047 — Temporalidade

**Requisito:** Instantes em UTC, fuso America/Sao_Paulo, DD/MM/AAAA e 24h; interpretar turnos e ano de etiqueta no fuso oficial; servidor referência de confirmação; distinguir execução e registro.

**Aceitação:** Testar limites de dia/ano e execução retroativa autorizada; apresentação e referência oficiais coerentes.

### 04.08. SIN — Concorrência e sincronização

#### RNF-048 — Atribuições concorrentes

**Requisito:** Preservar restrições de atribuição e estação operacional diante de concorrência.

**Aceitação:** Duas pessoas assumindo mesma caixa não produzem atribuições incompatíveis; segunda caixa regular bloqueada conforme regras, urgentes individuais permitidos.

#### RNF-049 — Conflitos de edição

**Requisito:** Impedir sobrescrita incompatível; apresentar estado atual e exigir revisão/reaplicação consciente; combinação automática somente prevista e comprovadamente compatível.

**Aceitação:** Editar simultaneamente mesmos dados: conflito explícito e sem perda silenciosa de alteração válida.

**Complementações aprovadas:** DOC03:04.01.

#### RNF-050 — Revalidação na confirmação

**Requisito:** Revalidar estado oficial, permissões e condições operacionais ao confirmar.

**Aceitação:** Dados antigos ou acesso revogado não permitem confirmação incompatível.

**Complementações aprovadas:** DOC03:03.05; DOC03:04.01.

#### RNF-051 — Sincronização autorizada

**Requisito:** Utilizar SSE para distribuição e HTTP para operações, com autorização por contexto, duração controlada, reconexão automática e revalidação de permissões.

**Aceitação:** Sessões sem autorização não recebem conteúdo; conexão e revalidação seguem arquitetura aprovada.

**Complementações aprovadas:** DOC03:04.01; DOC03:04.04.

#### RNF-052 — Recuperação de acontecimentos

**Requisito:** Reconectar, recuperar incrementalmente ou consultar fonte oficial; deduplicar e impedir regressão por ordem incorreta, revalidando permissões.

**Aceitação:** Simular perda, repetição e inversão de eventos; estado converge, sem fatos fictícios; consulta oficial quando histórico insuficiente.

**Complementações aprovadas:** DOC03:04.01; DOC03:04.04.

#### RNF-053 — Interação preservada

**Requisito:** Atualizações externas não interrompem indevidamente foco, seleção ou edição; detectar conflitos e recuperar contexto autorizado.

**Aceitação:** Receber evento durante edição: dados e foco preservados, conflito identificado, sem recarga indiscriminada.

**Complementações aprovadas:** DOC03:04.01; DOC03:04.04.

#### RNF-054 — Convergência entre sessões

**Requisito:** Sessões autorizadas convergem para estado oficial; distinguir sincronizado, potencialmente desatualizado e recuperação; respeitar estação única.

**Aceitação:** Desconectar e reconectar sessões: sinalização adequada e convergência sem perda indevida de edição.

**Complementações aprovadas:** DOC03:04.01; DOC03:04.04.

#### RNF-055 — Notificações sem duplicidade

**Requisito:** Prevenir duplicidades por acontecimento/destinatário conforme agrupamento autorizado; preservar evidências após remoção.

**Aceitação:** Reentrega e reprocessamento não duplicam efeitos; agrupamento respeita operação, contexto autorizado, tipo, destinatário e separa prioridades ou essencialidades distintas; proximidade temporal ou caixa isoladamente não justificam agrupamento.

**Complementações aprovadas:** DOC03:04.03.

### 04.09. USA — Usabilidade

#### RNF-056 — Equivalência funcional

**Requisito:** Modalidades e visualizações previstas preservam regras e resultado de operação autorizada.

**Aceitação:** Executar operação equivalente em modalidades aplicáveis; resultado e validações coincidem.

#### RNF-057 — Linguagem humanizada

**Requisito:** Mensagens claras, respeitosas e em português, sem códigos internos como mensagem principal ou rótulos pessoais.

**Aceitação:** Inspecionar mensagens de fluxos normais/excepcionais e erros; linguagem coerente e sem exposição técnica indevida.

#### RNF-058 — Feedback contextual

**Requisito:** Identificar carregamento, vazio, ausência de resultados, acesso negado, conexão, processamento, confirmação, rejeição e resultado desconhecido; comunicar indisponibilidade conforme 03.06.

**Aceitação:** Simular estados representativos; mensagens identificam condição e alternativas seguras sem apresentar sucesso fictício.

**Complementações aprovadas:** DOC03:03.05; DOC03:03.06; DOC03:04.01.

#### RNF-059 — Contexto de uso

**Requisito:** Preservar filtros, seleção, paginação, posição e preferências conforme os comportamentos aprovados; a memorização de contexto é opcional e sua restauração é padrão quando habilitada, com revalidação de permissões; caixa atribuída permanece visível.

**Aceitação:** Navegar e retornar, alterar acesso, recuperar contexto: dados não autorizados ausentes e contexto válido preservado.

#### RNF-060 — Confirmações proporcionais

**Requisito:** Aplicar confirmação conforme natureza e impacto, sem alterar procedimentos específicos nem exigir confirmação inútil de ação simples.

**Aceitação:** Fluxos críticos exigem confirmação prevista; ações simples não recebem confirmações desnecessárias.

#### RNF-061 — Consistência de componentes

**Requisito:** Componentes equivalentes respeitam Design System, variantes, estados e comportamentos; testar contextos dependentes quando alterados.

**Aceitação:** Comparar componentes e contextos representativos; regressões obrigatórias tratadas conforme 05.07.

**Complementações aprovadas:** DOC03:05.07.

#### RNF-062 — Interação não bloqueante

**Requisito:** Notificações sem som e animações não essenciais não bloqueiam trabalho; preferências não suprimem notificações essenciais; leitura/arquivo não resolve impedimento.

**Aceitação:** Simular recebimento e movimento reduzido: operação continua; notificação essencial preservada, estado operacional inalterado.

#### RNF-063 — Preferências independentes

**Requisito:** Preferências pessoais não alteram dados, permissões ou histórico; sincronizar por conta e manter escolhas específicas do dispositivo localmente.

**Aceitação:** Alterar/restaurar tema, densidade, escala e filtros; fonte oficial e autorização inalteradas.

#### RNF-123 — Avaliação de usabilidade

**Requisito:** Avaliar eficácia, eficiência, compreensão, prevenção e recuperação de erros, aprendizagem, consistência e satisfação, com usuários/tarefas representativos, inspeção e feedback; sem métricas pessoais arbitrárias.

**Aceitação:** Relatório registra tarefas, amostra fundamentada, resultados, limitações e tratamento de regressões, sem diagnósticos pessoais.

**Complementações aprovadas:** DOC03:05.05; DOC03:05.06; DOC03:05.07.

### 04.10. ACE — Acessibilidade

#### RNF-064 — WCAG 2.2 AA

**Requisito:** Objetivo obrigatório de conformidade com critérios aplicáveis; não declarar atendimento antecipado.

**Aceitação:** Matriz de critérios aplicáveis, verificações automatizadas/manuais e evidências; não conformidades obrigatórias corrigidas antes da homologação afetada.

**Complementações aprovadas:** DOC03:05.06; DOC03:05.07.

#### RNF-065 — Contraste

**Requisito:** Atender contraste 4,5:1 texto comum e 3:1 texto grande/elementos essenciais aplicáveis, respeitando critérios e exceções WCAG.

**Aceitação:** Medir contraste em temas e estados aplicáveis; registrar critérios/exceções.

#### RNF-066 — Informação perceptível

**Requisito:** Não depender exclusivamente de cor, forma ou movimento para transmitir informação.

**Aceitação:** Estados e alertas permanecem identificáveis por alternativas acessíveis.

#### RNF-067 — Teclado

**Requisito:** Navegação integral convencional por teclado, sem introduzir atalhos adicionais de produtividade.

**Aceitação:** Fluxos aplicáveis realizados sem mouse ou toque obrigatório.

**Complementações aprovadas:** DOC03:05.06.

#### RNF-068 — Foco

**Requisito:** Garantir foco visível, lógico, restaurado após sobreposição e contido em modais quando aplicável.

**Aceitação:** Testar abertura, navegação e fechamento de modais/drawers e atualizações; foco não se perde.

#### RNF-069 — Tecnologia assistiva

**Requisito:** Estruturas semânticas, nomes, relações, descrições e anúncios de atualização sem roubar foco; matriz de tecnologias assistivas conforme 05.06.

**Aceitação:** Leitores de tela e demais combinações homologadas identificam estados, instruções e resultados.

**Complementações aprovadas:** DOC03:05.06.

#### RNF-070 — Ampliação e refluxo

**Requisito:** Escala interna 100–150% sem restringir zoom; ampliação de texto 200% e refluxo 320px largura/256px altura conforme aplicabilidade; rolagem bidimensional necessária localizada.

**Aceitação:** Testar dimensões e ampliação; funções essenciais preservadas e alternativas acessíveis disponíveis.

**Complementações aprovadas:** DOC03:05.04; DOC03:05.06.

#### RNF-071 — Alvos de interação

**Requisito:** Referência própria de 44×44 pixels CSS para controles principais, alternativas acessíveis para compactos; cumprir critérios WCAG aplicáveis. A referência de 44 × 44 é própria do SROD; o critério 2.5.8 (AA) da WCAG 2.2 estabelece 24 × 24 pixels CSS, com as exceções normativas aplicáveis.

**Aceitação:** Medir controles principais e testar alternativas compactas, teclado/toque conforme aplicável; verificar separadamente o critério 2.5.8 da WCAG 2.2.

**Complementações aprovadas:** DOC03:05.04.

#### RNF-072 — Formulários acessíveis

**Requisito:** Rótulos, instruções, obrigatoriedade, erros associados e preservação de entradas válidas.

**Aceitação:** Submeter dados inválidos e corrigir com teclado/leitor; mensagens associadas e entradas válidas preservadas.

#### RNF-073 — Alternativas de gráficos e exportações

**Requisito:** Resumos e dados tabulares acessíveis para gráficos; considerar acessibilidade das exportações conforme formato.

**Aceitação:** Informações essenciais disponíveis em alternativa textual/tabular; verificar características aplicáveis dos arquivos.

#### RNF-074 — Movimento reduzido

**Requisito:** Respeitar movimento padrão/reduzido/desativado e preferência do dispositivo quando não há escolha explícita.

**Aceitação:** Alterar preferência: movimentos não essenciais reduzidos, informações e funções preservadas.

**Complementações aprovadas:** DOC03:05.06.

#### RNF-075 — Alternativa ao arraste

**Requisito:** Oferecer alternativa acessível a arraste e gestos complexos, incluindo acionamento por ponteiro único sem arrastar nos casos aplicáveis ao critério 2.5.7 da WCAG 2.2, preservando regras e resultado.

**Aceitação:** Realizar operação por alternativa acessível, inclusive ponteiro único sem arrastar quando aplicável, com mesmas validações e efeitos oficiais.

### 04.11. COM — Compatibilidade

#### RNF-076 — Desktop First

**Requisito:** Adotar adaptação responsiva conforme dimensões aprovadas, não mínimo de acesso nem breakpoints definitivos.

**Aceitação:** Verificar os sete viewports de 05.04 sem ocultação indevida de função essencial.

**Complementações aprovadas:** DOC03:05.02; DOC03:05.04.

#### RNF-077 — Operações entre dispositivos

**Requisito:** Preservar operações autorizadas em computadores, tablets e smartphones nas combinações homologadas; sem app nativo/offline obrigatório.

**Aceitação:** Executar fluxos representativos por dispositivo com adaptações apropriadas e mesma autoridade oficial.

**Complementações aprovadas:** DOC03:05.02.

#### RNF-078 — Múltiplos dispositivos

**Requisito:** Permitir sessões em dispositivos distintos preservando estação operacional única e atribuições vigentes.

**Aceitação:** Acesso simultâneo não cria estação ou atribuição incompatível.

**Complementações aprovadas:** DOC03:05.02.

#### RNF-122 — Matriz de compatibilidade

**Requisito:** Chrome/Edge/Firefox/Safari, dispositivos/sistemas e versões conforme 05.01–05.04; matriz representativa com tecnologias assistivas 05.06.

**Aceitação:** Combinações declaradas suportadas possuem evidências de operação, segurança, SSE, exportação e acessibilidade; incompatibilidades comunicadas.

**Complementações aprovadas:** DOC03:05.01; DOC03:05.02; DOC03:05.03; DOC03:05.06.

### 04.12. MAN — Manutenibilidade

#### RNF-079 — Arquitetura modular

**Requisito:** Preservar monólito modular, apresentação/aplicação/domínio/infraestrutura, stack e responsabilidades aprovadas; Vercel/Supabase; Docker onde compatível, sem containers arbitrários/Kubernetes obrigatório.

**Aceitação:** Revisão arquitetural e dependências demonstra separação e aderência às tecnologias aprovadas; alterações estruturais exigem decisão.

**Complementações aprovadas:** DOC03:06.01.

#### RNF-080 — Centralização das regras

**Requisito:** Centralizar regras e validações oficiais no backend e serviços responsáveis.

**Aceitação:** Operações equivalentes em interfaces diferentes e chamadas diretas utilizam mesmas regras, sem divergência.

**Complementações aprovadas:** DOC03:06.01.

#### RNF-081 — Componentes reutilizáveis

**Requisito:** Componentes compartilhados com contratos, propriedades, variantes, estados, documentação e acessibilidade verificáveis.

**Aceitação:** Inspeção e testes de componentes/contextos comprovam reutilização e consistência.

**Complementações aprovadas:** DOC03:06.01.

#### RNF-082 — Evolução de contratos

**Requisito:** Versionar contratos/configurações, analisar compatibilidade e consumidores, coordenar mudanças; tratar sessões abertas incompatíveis com segurança.

**Aceitação:** Mudança incompatível não produz perda silenciosa de dados ou operação confirmada; consumidores identificados e verificados.

**Complementações aprovadas:** DOC03:06.01; DOC03:06.03.

#### RNF-083 — Migrações

**Requisito:** Migrações versionadas e controladas preservam dados institucionais, etiquetas, IDs e histórico; distinguir rollback de código e banco; inventário/transição dependem de autorização.

**Aceitação:** Migrar conjunto representativo e verificar integridade, compatibilidade, vínculos e estratégia de recuperação.

**Complementações aprovadas:** DOC03:06.01; DOC03:06.03.

#### RNF-084 — Qualidade técnica

**Requisito:** TypeScript estrito, nomes claros e comentários relevantes; formatação, análise estática, tipos, testes, dependências, compilação e revisão proporcional; aplicar dez dimensões de 06.01.

**Aceitação:** Pipeline e revisão registram verificações, exceções justificadas e impedimentos; mudanças compartilhadas verificam dependentes.

**Complementações aprovadas:** DOC03:05.07; DOC03:06.01; DOC03:06.02.

#### RNF-085 — Bloqueio de publicação

**Requisito:** Falhas relevantes obrigatórias impedem integração/implantação afetada; vulnerabilidades e acessibilidade conforme políticas próprias.

**Aceitação:** Introduzir falha impeditiva: publicação afetada bloqueada; não conformidade obrigatória corrigida antes da homologação pertinente.

**Complementações aprovadas:** DOC03:05.07; DOC03:06.01; DOC03:06.02.

#### RNF-086 — Rastreabilidade e testes

**Requisito:** Relacionar decisão, requisito, implementação e teste; evidências por requisito/risco e cenário; unitários, componentes, integração, E2E e verificações pertinentes; DoR/DoD.

**Aceitação:** Cada obrigação aplicável ao escopo homologado possui evidência de cenário, condições, versão, esperado, obtido, resultado e limitações; testes existentes não bastam se houver lacuna.

**Complementações aprovadas:** DOC03:05.07; DOC03:06.01; DOC03:06.02.

#### RNF-087 — IA e governança

**Requisito:** Git oficial, branch principal protegida, versionamento semântico, CHANGELOG.md e AGENTS.md conforme documento mestre; IA segue mesmos controles, escopo e proteção de dados.

**Aceitação:** Revisar alterações assistidas por IA: documentação, testes, escopo, ausência de dados reais/segredos e registro de limitações.

**Complementações aprovadas:** DOC03:01.08; DOC03:06.01.

#### RNF-124 — Dependências

**Requisito:** Justificar inclusão e licença, segurança, suporte, compatibilidade, desempenho, acessibilidade, redundância e substituição; controlar atualizações e versões diretas/indiretas reproduzíveis.

**Aceitação:** Inventário e registros versionados permitem reproduzir condições da entrega; regressões e mudanças incompatíveis verificadas.

**Complementações aprovadas:** DOC03:06.05.

### 04.13. IOP — Interoperabilidade

#### RNF-088 — Contratos tipados

**Requisito:** Contratos TypeScript documentados com validação em execução, evolução coordenada conforme 06.03.

**Aceitação:** Entradas/saídas inválidas rejeitadas; mudanças incompatíveis identificadas e verificadas.

**Complementações aprovadas:** DOC03:06.03.

#### RNF-089 — Resultados e erros

**Requisito:** Padronizar respostas estruturadas e erros compreensíveis em português sem detalhes protegidos.

**Aceitação:** Serviços equivalentes apresentam resultados coerentes e erros seguros.

#### RNF-090 — Exportações interoperáveis

**Requisito:** PDF/XLSX/CSV UTF-8 válidos, mesma base/filtros/autorização e resultados aplicáveis, campos mínimos, precisão, caracteres, IDs, datas, ausência distinta de zero; preservar original dos metadados quando sem normalização; proteção contra fórmulas e truncamento; autorização geração/download.

**Aceitação:** Exportar mesmo recorte, conciliar totais, campos, retificações e estornos; testar IDs com zeros, caracteres especiais, tipos, texto perigoso e limites; negar download sem acesso.

**Complementações aprovadas:** DOC03:06.04.

### 04.14. AUD — Auditoria

#### RNF-091 — Completude da auditoria

**Requisito:** Cobrir acontecimentos e tentativas aplicáveis, individualizar lotes e preservar informações obrigatórias conforme natureza; critérios de 07.06.

**Aceitação:** Operações abrangidas reconciliam com evidências completas, inclusive entidade, evento, etapa/status, origem/destino, causa e responsáveis quando aplicáveis.

**Complementações aprovadas:** DOC03:07.06.

#### RNF-092 — Executor e registrador

**Requisito:** Distinguir executor físico, registrador e responsáveis efetivos.

**Aceitação:** Registro por terceiro autorizado preserva os dois papéis sem exigir acesso direto do executor.

**Complementações aprovadas:** DOC03:07.06.

#### RNF-093 — Proteção da auditoria

**Requisito:** Restringir acesso, alteração e eliminação indevida; manutenção técnica com controles próprios; retenção e suspensão conforme política.

**Aceitação:** Tentativas não autorizadas impedidas; intervenção autorizada rastreável e evidências obrigatórias conservadas.

**Complementações aprovadas:** DOC03:07.06; DOC03:08.06.

#### RNF-094 — Correções rastreáveis

**Requisito:** Preservar original e vincular correção autorizada; não fabricar fatos; distinguir data efetiva e regularização.

**Aceitação:** Corrigir acontecimento: original permanece, vínculo e autoria identificáveis, sem sobrescrita indevida.

**Complementações aprovadas:** DOC03:07.06.

#### RNF-095 — Auditoria administrativa

**Requisito:** Rastrear alterações relevantes de configuração, entidades e privilégios.

**Aceitação:** Concessão, alteração e revogação aplicáveis registram autoria e acontecimento correspondente.

**Complementações aprovadas:** DOC03:07.06.

#### RNF-096 — Emissões e exportações

**Requisito:** Auditar exportações aplicáveis; referência única por emissão oficial com solicitante, instante, filtros, níveis, formato e versão de modelo; sem guarda permanente obrigatória do arquivo.

**Aceitação:** Gerar exportação/emissão oficial: registros obrigatórios e referência verificáveis; autorização de download revalidada.

**Complementações aprovadas:** DOC03:06.04; DOC03:07.06.

#### RNF-097 — Reconstrução oficial

**Requisito:** Permitir reconstrução autorizada de resultados históricos; relatório oficial apresenta resultado atualizado, indicando retificações/estornos do recorte; anteriores somente em histórico/auditoria.

**Aceitação:** Comparar resultado original, retificado e relatório atualizado com registros preservados.

**Complementações aprovadas:** DOC03:07.06; DOC03:08.07.

#### RNF-098 — Autoria e temporalidade

**Requisito:** Preservar instantes, datas efetivas, autoria e vínculos dos acontecimentos.

**Aceitação:** Consulta autorizada distingue execução/registro e respectivos responsáveis, conforme natureza.

**Complementações aprovadas:** DOC03:07.06.

### 04.15. OBS — Observabilidade

#### RNF-099 — Erros técnicos

**Requisito:** Monitorar falhas e erros relevantes, distinguindo rejeição legítima de falha técnica.

**Aceitação:** Erro inesperado gera diagnóstico suficiente; rejeição normal não é automaticamente incidente.

**Complementações aprovadas:** DOC03:07.01; DOC03:07.02; DOC03:07.03.

#### RNF-100 — Desempenho e capacidade observáveis

**Requisito:** Monitorar latência, disponibilidade, capacidade e tendências, sem indicadores pessoais novos.

**Aceitação:** Responsável autorizado identifica degradação, utilização e tendência com medidas e contexto.

**Complementações aprovadas:** DOC03:02.01; DOC03:02.10; DOC03:03.03; DOC03:07.03.

#### RNF-101 — Conectividade observável

**Requisito:** Monitorar conexões, reconexões, distribuição, perdas e atrasos conforme impacto/persistência.

**Aceitação:** Simular falha SSE: ocorrência detectável, correlacionável e recuperável; atraso isolado não vira incidente crítico indiscriminadamente.

**Complementações aprovadas:** DOC03:04.02; DOC03:07.02; DOC03:07.03.

#### RNF-102 — Tarefas observáveis

**Requisito:** Monitorar tarefas demoradas, tempos, acúmulos, falhas e resultados desconhecidos.

**Aceitação:** Simular fila/erro: tarefa e estado técnico identificáveis, sem falso resultado oficial.

**Complementações aprovadas:** DOC03:02.08; DOC03:07.03.

#### RNF-103 — Backups observáveis

**Requisito:** Monitorar execução, falha, validade das cópias e condições de restauração.

**Aceitação:** Simular falha de backup ou ausência de cópia válida: alerta proporcional aos responsáveis.

**Complementações aprovadas:** DOC03:07.03.

#### RNF-104 — Segurança observável

**Requisito:** Monitorar tentativas indevidas e padrões abusivos, sem exposição de segredos ou vigilância pessoal.

**Aceitação:** Simular abuso: registro e tratamento proporcional, sem enumeração de contas.

**Complementações aprovadas:** DOC03:01.06; DOC03:07.03.

#### RNF-105 — Diagnóstico protegido

**Requisito:** Minimizar e proteger registros técnicos; aplicar coleta permitida/condicionada/proibida e diagnóstico excepcional conforme 07.05.

**Aceitação:** Inspecionar logs e ferramentas; segredos ausentes; acesso restrito; coleta excepcional autorizada, limitada e destinada.

**Complementações aprovadas:** DOC03:07.05; DOC03:08.08.

#### RNF-125 — Incidentes técnicos

**Requisito:** Classificar e correlacionar ocorrências, alertar proporcionalmente, atribuir responsabilidades autorizadas e verificar encerramento conforme 07.01–07.04; sem vigilância ou alertas por indicador operacional.

**Aceitação:** Simular incidentes representativos: natureza, gravidade, correlação, deduplicação de alertas, responsáveis, resolução e limitações identificáveis.

**Complementações aprovadas:** DOC03:03.06; DOC03:07.01; DOC03:07.02; DOC03:07.03; DOC03:07.04.

### 04.16. REC — Recuperabilidade

#### RNF-106 — Backups abrangentes

**Requisito:** Automatizar proteção dos recursos necessários à recuperação conforme DOC03:08.01; incluir acontecimentos duráveis, informações de recuperação de tarefas e evidências de idempotência necessárias; não armazenar PDFs digitalizados nem comprovantes de remessas/devoluções; derivados reconstruíveis dispensáveis.

**Aceitação:** Inventário identifica cobertura e mecanismo por recurso; cópias válidas e reconstrução segura comprováveis.

**Complementações aprovadas:** DOC03:08.01.

#### RNF-107 — Cópias protegidas

**Requisito:** Separar e proteger cópias, aplicar retenção escalonada conforme 08.04, proteger recuperação com dados reais conforme CONS-01.

**Aceitação:** Demonstrar cópia recuperável independente do ambiente afetado em cenário representativo, proteção e política de retenção.

**Complementações aprovadas:** DOC03:08.01; DOC03:08.04; DOC03:CONS-01.

#### RNF-108 — Exercícios de restauração

**Requisito:** Testes iniciais, periódicos e por mudanças relevantes; abrangência 08.03, ambiente protegido CONS-01; validação técnica e operacional.

**Aceitação:** Executar cenário representativo com evidência de restauração, integridade, autorização e liberação; calendário fundamentado.

**Complementações aprovadas:** DOC03:03.07; DOC03:08.03; DOC03:CONS-01.

#### RNF-109 — RPO

**Requisito:** Meta preliminar 1h em desastre; medir incidente menos ponto consistente efetivamente recuperado; não autoriza perda rotineira.

**Aceitação:** Exercício representativo mede o RPO observado; a meta preliminar é atendida somente se ≤1 h. Registrar não atendimento ou impossibilidade de comprovação como tal; reconciliar divergências autorizadamente.

**Complementações aprovadas:** DOC03:08.02.

#### RNF-110 — RTO

**Requisito:** Meta preliminar 4h da interrupção à retomada validada das operações essenciais, incluindo detecção, mobilização, dependências e autorização.

**Aceitação:** Exercício mede o tempo total; a meta preliminar é atendida somente se ≤4 h até a retomada validada. Registrar não atendimento ou impossibilidade de comprovação como tal; restaurar banco sozinho não basta.

**Complementações aprovadas:** DOC03:08.02.

### 04.17. RET — Retenção

#### RNF-111 — Políticas de retenção

**Requisito:** Conservar histórico, auditoria, produção, backups e registros técnicos conforme políticas específicas, finalidade e autorização; sem eliminação presumida; proteger evidências e suspensões.

**Aceitação:** Inventário de políticas registra categorias, marcos, prazos, impedimentos e destinação; sem política aprovada não elimina por prazo presumido.

**Complementações aprovadas:** DOC03:04.03; DOC03:08.04; DOC03:08.05; DOC03:08.06; DOC03:08.08.

#### RNF-112 — Arquivamento recuperável

**Requisito:** Preservar integridade, identificadores, versões, significado, vínculos, autorização, segurança, rastreabilidade e objetivos próprios de recuperação; arquivar não muda estado/custódia/produção.

**Aceitação:** Arquivar e recuperar registro autorizado, comparar vínculos e estado; acesso revogado negado; nenhuma alteração de fato operacional.

**Complementações aprovadas:** DOC03:08.09.

#### RNF-113 — Notificações sem expiração inicial

**Requisito:** Preservar notificações nunca lidas nem arquivadas sem expiração automática inicial.

**Aceitação:** Passagem de tempo não torna registro elegível por si só; acesso condicionado à autorização vigente.

**Complementações aprovadas:** DOC03:02.09.

#### RNF-114 — Retenção de notificações

**Requisito:** Prazo inicial configurável 90 dias desde primeira leitura ou primeiro arquivamento, o primeiro que ocorrer; não reiniciar ao marcar não lida ou desarquivar.

**Aceitação:** Simular ambos marcos e mudanças de estado; calcular elegibilidade sem reinício indevido.

**Complementações aprovadas:** DOC03:02.09.

#### RNF-115 — Remoção independente

**Requisito:** Remover notificações elegíveis por rotina autorizada, preservando acontecimentos, auditoria e evidências de não duplicidade; não aplicar 90 dias a outras categorias.

**Aceitação:** Remoção autorizada não altera histórico/produção; reprocessamento não duplica efeito indevido.

**Complementações aprovadas:** DOC03:02.09; DOC03:08.10.

#### RNF-116 — Conservação de contexto

**Requisito:** Preservar informações, versões e vínculos necessários à interpretação histórica durante conservação obrigatória.

**Aceitação:** Alterar configuração, arquivar ou desativar: registro histórico continua interpretável e identificável.

**Complementações aprovadas:** DOC03:08.05; DOC03:08.06; DOC03:08.09.

#### RNF-117 — Conservação de produção

**Requisito:** Conservar composição, quantitativos, autoria, retificações/estornos, vínculos e evidências necessárias à reconstrução oficial durante obrigação institucional; RNF-097 disciplina consulta.

**Aceitação:** Reconstruir resultados anterior e retificado após arquivamento e mudança cadastral, conforme autorização.

**Complementações aprovadas:** DOC03:08.07; DOC03:08.09.

#### RNF-126 — Destinação autorizada

**Requisito:** Destinar apenas com política, elegibilidade, autorização, verificação de impedimentos, integridade, identidade protegida, auditoria e resultado verificável; tratar restauração e CONS-01; sem ampliar exclusões ou destruição física.

**Aceitação:** Bloquear eliminação inelegível; destinação autorizada restrita e rastreável; restauração não disponibiliza indevidamente dados já destinados.

**Complementações aprovadas:** DOC03:04.03; DOC03:08.10; DOC03:CONS-01.

## 05. Condições normativas complementares

As condições abaixo integram os requisitos associados, sem duplicar identificadores.
### Bloco 01 — Segurança e privacidade

**DOC03:01.01 — Verificação de segurança (alternativa C, aprovada).** Adotar OWASP ASVS como referência de verificação e OWASP Top 10 como referência complementar de riscos. Versão e nível a definir no DOC-11/13; não alegar certificação ou conformidade integral sem evidência; MFA fora da implementação inicial.

Rastreabilidade: RNF-118, RNF-001.

**DOC03:01.02 — Classificação (alternativa C, aprovada).** Classificação operacional interna, restrita e crítica conforme risco e exposição, subordinada à política institucional. Não substitui classificação jurídica nem concede permissões; segredos não são expostos.

Rastreabilidade: RNF-119, RNF-013.

**DOC03:01.03 — Criptografia (alternativa C, aprovada).** Criptografia em repouso e proteção adicional seletiva conforme risco; mecanismos reconhecidos, sem criptografia própria.

Rastreabilidade: RNF-012.

**DOC03:01.04 — Senhas (alternativa C, aprovada).** Mínimo 15 caracteres; aceitar máximo de pelo menos 64; admitir espaços, frases-senha, colagem e gerenciadores; não exigir composição artificial ou troca periódica sem causa; bloquear senhas comuns ou comprometidas; verificar viabilidade no provedor.

Rastreabilidade: RNF-002.

**DOC03:01.05 — Sessões (alternativa C, aprovada).** Limite absoluto 12h, inatividade 60min, aviso 5min antes da expiração por inatividade; renovação técnica apenas dentro dos limites; revogação impede novas operações protegidas; reautenticação em operações sensíveis quando aplicável; SSE e consultas automáticas não constituem atividade humana; preservar atribuições; sem monitoramento pessoal.

Rastreabilidade: RNF-008, RNF-035.

**DOC03:01.06 — Abuso (alternativa C, aprovada).** Limitação progressiva proporcional, sem bloqueio permanente automático nem enumeração de contas; registrar tentativas pertinentes; limiares DOC-11/13.

Rastreabilidade: RNF-009, RNF-104.

**DOC03:01.07 — Recuperação de acesso (alternativa C, aprovada).** Recuperação individual por meio verificado e alternativa administrativa segura; comprovar identidade, uso temporário e limitado, não revelar senha existente, revogar sessões anteriores após redefinição. E-mail de autenticação não constitui notificação operacional externa.

Rastreabilidade: RNF-002, RNF-008.

**DOC03:01.08 — Dados não produtivos (alternativa B, aprovada).** Dados fictícios por padrão; excepcionalmente dados adequadamente anonimizados e institucionalmente autorizados; pseudonimização não equivale automaticamente a anonimização. Proibir dados reais de produção e segredos no Git; IA utiliza dados fictícios ou anonimizados autorizados. Exceção de recuperação conforme CONS-01.

Rastreabilidade: RNF-030, RNF-087, RNF-119.

**DOC03:01.09 — Vulnerabilidades (alternativa C, aprovada).** Avaliar gravidade, aplicabilidade, exposição e impacto. Crítica: bloquear implantação afetada e priorizar imediatamente; alta: bloquear até correção ou mitigação validada; média: registrar e planejar; baixa: manutenção regular conforme risco; não aplicável: justificar. Sem prazos arbitrários.

Rastreabilidade: RNF-011, RNF-118.

**DOC03:01.10 — Autorização institucional (alternativa C, aprovada).** Desenvolvimento controlado com dados fictícios; tratamento real e produção institucional dependem de autorização, finalidades, base aplicável, responsabilidades, necessidade, retenção, direitos, incidentes e provedores. Aprovação documental não supre autorização.

Rastreabilidade: RNF-013, RNF-119.

### Bloco 02 — Desempenho, capacidade e escalabilidade

**DOC03:02.01 — Medição (alternativa C, aprovada).** P95 ponta a ponta; componentes para diagnóstico. Consulta: envio a resultados utilizáveis; confirmação: envio confirmado a resultado oficial apresentado; página: navegação a conteúdo principal utilizável; sincronização: confirmação na origem a atualização de destinatário conectado; notificação: evento confirmado a disponibilidade ao destinatário autorizado conectado; indicador: evento confirmado a atualização. Excluir tempo humano físico, preenchimento e decisão; contabilizar falhas, timeouts e resultados desconhecidos separadamente, sem ocultar degradação.

Rastreabilidade: RNF-018, RNF-019, RNF-020, RNF-021, RNF-022, RNF-023, RNF-100.

**DOC03:02.02 — Classes de operação (alternativa C, aprovada).** Distinguir operações comuns, compostas (lotes, devoluções, produção, grandes seleções) e extensas; metas próprias fundamentadas para extensas, sem reclassificar operações comuns para evadir metas.

Rastreabilidade: RNF-018, RNF-019, RNF-020, RNF-021, RNF-022, RNF-023, RNF-024, RNF-025.

**DOC03:02.03 — Condições de teste (alternativa C, aprovada).** Referência controlada e representativa de equipamentos e rede; registrar CPU, memória, navegador, resolução, conectividade, latência e condições aplicáveis. Condições adversas verificam integridade, não necessariamente os mesmos tempos.

Rastreabilidade: RNF-026, RNF-027, RNF-018, RNF-019, RNF-020, RNF-021, RNF-022, RNF-023.

**DOC03:02.04 — População (alternativa C, aprovada).** Dimensionar com população, acessos, turnos e crescimento reais; sem limites arbitrários.

Rastreabilidade: RNF-026.

**DOC03:02.05 — Concorrência técnica (alternativa C, aprovada).** Dimensionar separadamente usuários, sessões, abas, conexões SSE, taxa HTTP, concorrência, entregas, reconexões e turnos; não criar teto de sessões sem necessidade demonstrada e aprovação.

Rastreabilidade: RNF-026, RNF-027.

**DOC03:02.06 — Volume (alternativa C, aprovada).** Dimensionar entidades, registros associados, eventos, histórico, crescimento, índices, backups e temporários; PDFs digitalizados fora do armazenamento; dados de demonstração não são capacidade oficial.

Rastreabilidade: RNF-026, RNF-028.

**DOC03:02.07 — Carga (alternativa C, aprovada).** Testar normal e pico (metas), prolongado, sobrecarga (segurança e integridade, não desempenho ilimitado) e recuperação.

Rastreabilidade: RNF-027.

**DOC03:02.08 — Tarefas extensas (alternativa C, aprovada).** Definir aceitação, espera, processamento e disponibilidade conforme natureza e volume; não bloquear operações regulares; identificar falhas e resultados, revalidar acesso ao resultado e prevenir acúmulo; sem tempos arbitrários.

Rastreabilidade: RNF-024, RNF-102.

**DOC03:02.09 — Notificações e capacidade (alternativa B, aprovada).** Dimensionar persistência inclusive nunca lidas nem arquivadas; preservar prazo inicial 90 dias desde primeira leitura ou arquivamento, sem exclusão para liberar capacidade; monitorar crescimento e não duplicidade.

Rastreabilidade: RNF-028, RNF-113, RNF-114, RNF-115.

**DOC03:02.10 — Escalabilidade (alternativa C, aprovada).** Medir, analisar, otimizar, ampliar e validar progressivamente; preservar monólito modular, Vercel/Supabase e regras; mudanças estruturais exigem aprovação; sem limiar universal arbitrário.

Rastreabilidade: RNF-028, RNF-100.

### Bloco 03 — Disponibilidade e confiabilidade

**DOC03:03.01 — Janela de serviço (alternativa B, aprovada).** Disponibilidade esperada 24h por dia, 7 dias por semana, independente dos turnos; não significa 100% nem suporte humano contínuo.

Rastreabilidade: RNF-120.

**DOC03:03.02 — Percentual (alternativa D, aprovada).** Definir e aprovar percentual de disponibilidade antes da homologação, conforme criticidade, infraestrutura, custo, recuperação e testes; sem SLA presumido.

Rastreabilidade: RNF-120.

**DOC03:03.03 — Medição de disponibilidade (alternativa C, aprovada).** Medir operações essenciais ponta a ponta e componentes para diagnóstico, mês civil America/Sao_Paulo; A=(T-D)/T×100, com T igual à duração total do período e D igual à duração acumulada das indisponibilidades abrangidas; não duplicar intervalos simultâneos; rejeições legítimas não são indisponibilidade; distinguir falha da rede local.

Rastreabilidade: RNF-120, RNF-100.

**DOC03:03.04 — Manutenção (alternativa C, aprovada).** Planejar, autorizar e comunicar intervenções de baixo impacto; admitir emergência; proteger transações confirmadas e validar após intervenção; registrar indisponibilidade real. Bruta inclui manutenção; ajustada evidencia manutenção autorizada separadamente; decidir posteriormente a medida-alvo; sem janela ou aviso numérico arbitrário.

Rastreabilidade: RNF-121, RNF-120.

**DOC03:03.05 — Degradação controlada (alternativa C, aprovada).** Preservar funções independentes seguras (ex.: falha Dashboard/exportações); notificações preservam eventos e recuperam entrega; SSE indica desatualização, recupera fonte oficial; operar apenas com validação backend; falha de autenticação impede novos acessos, sessões existentes apenas se validade e autorização verificáveis; falha banco não confirma sucesso; falha autorização nega; desconexão local não permite offline; estados técnicos não são novos status de negócio.

Rastreabilidade: RNF-121, RNF-050, RNF-058.

**DOC03:03.06 — Comunicação (alternativa C, aprovada).** Mensagens contextuais internas quando disponíveis; comunicação institucional independente na indisponibilidade, sem novos canais operacionais externos; identificar funções afetadas, resultado confirmado/rejeitado/desconhecido e alternativas seguras, sem segredos.

Rastreabilidade: RNF-058, RNF-121, RNF-125.

**DOC03:03.07 — Retomada (alternativa C, aprovada).** Recuperação automática transitória após validação; falha crítica exige validação técnica e liberação autorizada. Verificar conexão, autenticação, permissões, estado oficial, resultados pendentes, integridade, sincronização, tarefas e auditoria; não concluir/cancelar/mover custódia ou inventar tempos automaticamente.

Rastreabilidade: RNF-034, RNF-035, RNF-108.

### Bloco 04 — Integridade, concorrência e sincronização

**DOC03:04.01 — Desatualização (alternativa C, aprovada).** Identificar estado sincronizado, potencialmente desatualizado ou em recuperação conforme conexão, eventos e evidência de validade. Atualizações não conflitantes discretas; preservar edição, detectar conflito, revisar/reaplicar conscientemente; recuperar fonte oficial; sem recarregar toda página por evento ou limiar universal de idade; backend valida confirmação.

Rastreabilidade: RNF-049, RNF-050, RNF-051, RNF-052, RNF-053, RNF-054, RNF-058.

**DOC03:04.02 — Atrasos (alternativa C, aprovada).** Tratar atraso conforme persistência, escopo e impacto; P95 2s sincronização, 3s notificações, 5s indicadores não são prazos rígidos por evento. Registrar atraso isolado detectável sem bloquear desnecessariamente; persistência indica desatualização; recuperar fonte oficial; operações independentes seguras continuam com validação backend; limiares DOC-11/13.

Rastreabilidade: RNF-020, RNF-022, RNF-023, RNF-101, RNF-121.

**DOC03:04.03 — Idempotência (alternativa C, aprovada).** Retenção técnica proporcional a natureza, risco, reenvio, recuperação e diagnóstico; preservar evidências de resultado desconhecido até resolução; unicidade e restrições de negócio independem da expiração. Não presumir sucesso/falha ou rejeitar nova operação legítima semelhante; preservar etiquetas emitidas/canceladas, atribuições incompatíveis, custódia sem duplicidade, produção sem dupla contagem ativa e notificações por evento/destinatário. Sem período numérico.

Rastreabilidade: RNF-032, RNF-033, RNF-039, RNF-055, RNF-111, RNF-126.

**DOC03:04.04 — Recuperação de eventos (alternativa C, aprovada).** Recuperar incrementalmente quando suficiente, consultar fonte oficial quando necessário; revalidar permissões, deduplicar, impedir regressão por ordem incorreta; se histórico insuficiente consultar contexto afetado e entidades relacionadas; preservar edições autorizadas e política de conflito; precedência relevante, sem ordem global obrigatória; distinguir recuperação técnica e regularização operacional autorizada PC-02.17/PC-06.10, sem fatos fictícios.

Rastreabilidade: RNF-034, RNF-036, RNF-051, RNF-052, RNF-053, RNF-054.

### Bloco 05 — Usabilidade, acessibilidade e compatibilidade

**DOC03:05.01 — Navegadores (alternativa C, aprovada).** Chrome, Edge, Firefox, Safari inicialmente oficiais; combinações homologadas preservam operações, segurança, consistência, acessibilidade, SSE e exportação; outros sem garantia formal, sem bloqueio automático quando tecnicamente seguros e suficientes.

Rastreabilidade: RNF-122.

**DOC03:05.02 — Dispositivos (alternativa C, aprovada).** Desktop First; computadores Windows/macOS/Linux; tablets Android/iPadOS/Windows compatível; smartphones Android/iOS; homologar combinações representativas, não produto cartesiano; sem retirar operações autorizadas por dispositivo, sem app nativo/offline/instalação obrigatória; estação operacional única.

Rastreabilidade: RNF-076, RNF-077, RNF-078, RNF-122.

**DOC03:05.03 — Versões (alternativa C, aprovada).** Versão estável atual suportada, imediatamente anterior enquanto segura e versões de suporte prolongado mantidas e homologadas; beta sem garantia, obsoletas/inseguras fora da matriz; comunicar incompatibilidade, não enfraquecer segurança; matriz DOC-11/13.

Rastreabilidade: RNF-122.

**DOC03:05.04 — Dimensões (alternativa C, aprovada).** Referências de viewport CSS 1920×1080, 1440×900, 1366×768, 1024×768, 768×1024, 390×844, 320×640; não são breakpoints ou mínimo de acesso. Escala interna 100–150% não restringe zoom; texto 200%; refluxo 320px largura/256px altura conforme aplicabilidade; rolagem bidimensional necessária localizada e alternativas acessíveis; não ocultar função essencial.

Rastreabilidade: RNF-070, RNF-071, RNF-076.

**DOC03:05.05 — Usabilidade (alternativa C, aprovada).** Avaliar eficácia, eficiência, compreensão, prevenção de erros, recuperação, aprendizagem, consistência e satisfação mediante tarefas representativas, inspeção, observação e feedback; avaliar aplicação, não trabalhador; sem metas arbitrárias de tempo, cliques, erros ou satisfação, nem novos indicadores oficiais.

Rastreabilidade: RNF-123.

**DOC03:05.06 — Tecnologias assistivas (alternativa C, aprovada).** Matriz representativa de dispositivos, interações, teclado, leitores, zoom, contraste, movimento reduzido, toque e preferências. Windows NVDA/Narrador, Apple VoiceOver, Android TalkBack, Linux Orca quando aplicável. Participantes operacionais/administrativos representativos e, quando viável, usuários reais de tecnologias assistivas; amostra fundamentada, sem diagnósticos, documentar ausência; automação não substitui avaliação manual/usuários; sem obrigação de compra de licenças.

Rastreabilidade: RNF-064, RNF-067, RNF-069, RNF-070, RNF-074, RNF-122, RNF-123.

**DOC03:05.07 — Regressões (alternativa C, aprovada).** Verificar continuamente componentes, fluxos e homologação; regressões relevantes impedem implantação afetada. Impeditiva: bloquear publicação; não conformidade obrigatória: corrigir antes da homologação do escopo afetado; melhoria: planejar; falso positivo: justificar. Sem dispensa WCAG AA ou alegação integral indevida; testar contextos dependentes de componentes alterados.

Rastreabilidade: RNF-064, RNF-061, RNF-084, RNF-085, RNF-086, RNF-123.

### Bloco 06 — Manutenibilidade e interoperabilidade

**DOC03:06.01 — Qualidade do código (alternativa C, aprovada).** Verificações automatizadas, critérios arquiteturais e revisão proporcional. Legibilidade, modularidade, reutilização sem abstração desnecessária, tipagem, testabilidade, complexidade, acoplamento, documentação, evolução e rastreabilidade. Impeditiva: corrigir antes de integração/implantação afetada; relevante: corrigir ou justificar sem violar obrigação; melhoria: planejar; exceção: documentar necessidade e impacto. Sem limites universais arbitrários de linhas, funções, complexidade, duplicação; IA sujeita aos mesmos critérios.

Rastreabilidade: RNF-079, RNF-080, RNF-081, RNF-082, RNF-083, RNF-084, RNF-085, RNF-086, RNF-087.

**DOC03:06.02 — Testes (alternativa C, aprovada).** Cobertura por requisitos, cenários e riscos; métricas de código auxiliares, sem percentual global. Testar sucesso/rejeição/exceções, segurança, integridade, concorrência, acessibilidade, desempenho, recuperação e compatibilidade conforme aplicável. Evidência: requisito, cenário, condições, versão, esperado, obtido, resultado, falhas/limitações. Testes existentes aprovados não bastam se obrigação aplicável sem cobertura.

Rastreabilidade: RNF-084, RNF-085, RNF-086.

**DOC03:06.03 — Contratos (alternativa C, aprovada).** Classificar mudanças compatíveis, incompatíveis, semânticas, estruturais e descontinuação; identificar consumidores, impacto, atualização coordenada e migração versionada; alterações de decisões exigem aprovação. Preservar significado e versões históricas, IDs, vínculos, resultados oficiais, autorização e erros; tratar sessões antigas com segurança; não manter todas versões indefinidamente nem impor nova tecnologia.

Rastreabilidade: RNF-045, RNF-082, RNF-083, RNF-088.

**DOC03:06.04 — Exportações (alternativa C, aprovada).** PDF/XLSX/CSV UTF-8; mesma base, filtros, autorização e resultados aplicáveis; validade estrutural, legibilidade e acessibilidade aplicável; células XLSX tipadas, CSV convenções documentadas, identificadores com zeros/letras/separadores, precisão, caracteres, datas e ausência distintos de zero; cabeçalhos compreensíveis; proteger texto contra fórmulas perigosas, sem macros desnecessárias, sem truncamento silencioso; informar falhas/incompletude; autorização geração/download; orientar importação CSV sem garantir comportamento de terceiros; não exigir PDF/A, assinatura, importação, integração ou armazenamento permanente.

Rastreabilidade: RNF-090, RNF-096.

**DOC03:06.05 — Dependências (alternativa C, aprovada).** Justificar finalidade, compatibilidade, manutenção, segurança, licença, desempenho, acessibilidade, redundância e substituição; atualizações de segurança conforme 01.09, funcionais/compatíveis com regressão, incompatíveis com migração; descontinuadas avaliar substituição/mitigação, não usadas remover com segurança; versões diretas/indiretas registradas e reproduzíveis; sem exigir binários idênticos, ferramenta ou periodicidade arbitrária.

Rastreabilidade: RNF-011, RNF-124.

### Bloco 07 — Auditoria e observabilidade

**DOC03:07.01 — Ocorrências (alternativa C, aprovada).** Classificar por natureza (aplicação, infraestrutura, desempenho, comunicação, segurança, integridade, processamento, recuperação, implantação), gravidade (crítica: imediata prioritária e recuperação controlada; alta: prioritária; média: investigar/planejar; baixa: registrar/acompanhar; informativa: conforme necessidade), abrangência, impacto, duração, recorrência e recuperação; reclassificar conforme evidência; rejeições legítimas não são falhas por si; sem prazos arbitrários.

Rastreabilidade: RNF-099, RNF-125.

**DOC03:07.02 — Correlação (alternativa C, aprovada).** Distinguir IDs operacionais, de evento, idempotência e correlação; relacionar solicitação, evento, tarefa, componente, instante, resultado, versão e ambiente conforme necessidade; distinguir confirmação oficial de falha de entrega; sem obrigar ferramenta específica.

Rastreabilidade: RNF-099, RNF-101, RNF-125.

**DOC03:07.03 — Alertas (alternativa C, aprovada).** Alertas técnicos por gravidade, persistência, recorrência e impacto; detectar, avaliar, correlacionar, comunicar, acompanhar e encerrar após verificar resolução; evitar redundância sem perder evidências. Cobrir disponibilidade, desempenho, capacidade, segurança, integridade, eventos, tarefas, backups, recuperação, implantação, auditoria e falhas do monitoramento quando detectáveis. Canais técnicos autorizados independentes possíveis; sem alertas por indicadores operacionais ou vigilância, sem novo módulo obrigatório nem ampliação do catálogo de indicadores operacionais; limiares e canais a definir.

Rastreabilidade: RNF-099, RNF-100, RNF-101, RNF-102, RNF-103, RNF-104, RNF-125.

**DOC03:07.04 — Responsabilidades (alternativa C, aprovada).** Separar monitoramento, diagnóstico, intervenção, segurança/privacidade, validação operacional, comunicação institucional, autorização de retomada e encerramento; mesma pessoa pode acumular funções se competente e autorizada; não conceder privilégios automaticamente; intervenção técnica não substitui regularização de negócio; nomes, horários e escalonamento DOC-12 e permissões competentes.

Rastreabilidade: RNF-125.

**DOC03:07.05 — Diagnóstico (alternativa C, aprovada).** Coletar proporcionalmente IDs de correlação, componente, código, tempo, versão, ambiente, resultado; usuário, IP, dispositivo e metadados somente por necessidade legítima/autorização; evitar formulários integrais; nunca registrar valores de senhas, tokens, cookies ou chaves privadas; proibir vigilância por mouse, teclas ou tela. Diagnóstico excepcional com finalidade, necessidade, autorização, duração e destinação; sem desativar segurança, transferir dados a serviços não autorizados ou manter coleta indefinidamente. Ferramentas externas com mesma proteção.

Rastreabilidade: RNF-015, RNF-016, RNF-017, RNF-105.

**DOC03:07.06 — Auditoria (alternativa C, aprovada).** Completude, exatidão, individualização, autoria, temporalidade, vinculação, integridade, disponibilidade autorizada, reprodutibilidade, verificabilidade. Auditoria obrigatória da unidade crítica deve ser consistente antes da confirmação; logs técnicos não necessariamente transacionais. Divergência: identificar impacto, preservar evidência, investigar, corrigir autorizadamente, registrar resolução/limitações; não fabricar fatos, distinguir data efetiva e regularização; sem tecnologia específica obrigatória.

Rastreabilidade: RNF-041, RNF-044, RNF-091, RNF-092, RNF-093, RNF-094, RNF-095, RNF-096, RNF-097, RNF-098.

### Bloco 08 — Backup, recuperação e retenção

**DOC03:08.01 — Abrangência (alternativa C, aprovada).** Proteger estrutura institucional, documentos/remessas/caixas/metadados, execução, custódia, produção, histórico/auditoria, administração, notificações e não duplicidade, autenticação, tarefas, código/migrações/dependências, configurações e serviços. Mecanismos conforme natureza; segredos protegidos; derivados e caches reconstruíveis não exigem cópia; PDFs digitalizados e comprovantes fora do armazenamento; sem conservação permanente de relatórios gerados.

Rastreabilidade: RNF-106, RNF-107.

**DOC03:08.02 — RPO/RTO (alternativa C, aprovada).** RPO observado = instante do incidente menos ponto consistente efetivamente recuperado; RTO = retomada validada menos interrupção. Considerar detecção, mobilização, restauração, dependências, autenticação, autorização, integridade e liberação. Metas preliminares 1h/4h; frequência nominal não comprova; RPO não autoriza perda rotineira de operações confirmadas; reconciliar perdas após desastre sem inventar fatos.

Rastreabilidade: RNF-109, RNF-110, RNF-034.

**DOC03:08.03 — Testes de recuperação (alternativa C, aprovada).** Homologação inicial, calendário periódico aprovado e mudanças relevantes; testar banco, ambiente, cópia inválida/alternativa, ponto temporal quando aplicável, divergências posteriores, autenticação, migração e registros oficiais. Exercícios controlados; dados reais apenas se necessários e autorizados em ambiente protegido CONS-01; periodicidade fundamentada sem intervalo arbitrário.

Rastreabilidade: RNF-108.

**DOC03:08.04 — Backups e retenção (alternativa C, aprovada).** Retenção escalonada recente, intermediária, maior duração e extraordinária quando necessária/autorizada; considerar validade, janela temporal, separação de domínios de falha, proteção contra alteração/eliminação, comprometimento principal, custos, destinação segura e obrigações institucionais; quantidades e períodos dependem de estratégia e planos, sem valor arbitrário.

Rastreabilidade: RNF-107, RNF-111.

**DOC03:08.05 — Histórico (alternativa C, aprovada).** Conservar histórico documental, caixas, remessas, custódia, configurações, administração e produção conforme políticas específicas; encerramento, devolução ou desativação não autorizam eliminação. Política define categoria, finalidade, marco, prazo, arquivamento, recuperação, suspensão, destinação e responsabilidade; ausência de prazo impede eliminação presumida, não determina conservação permanente.

Rastreabilidade: RNF-111, RNF-116.

**DOC03:08.06 — Retenção da auditoria (alternativa C, aprovada).** Política própria conforme finalidade e vínculos de operações, custódia, administração, privilégios, correções, produção e exportações; preservar evidências obrigatórias e resolver conflitos de prazos; suspender destinação durante investigação/auditoria ou obrigação formal, com autorização, identificação e encerramento competente; sem prazo definitivo presumido.

Rastreabilidade: RNF-093, RNF-111, RNF-116.

**DOC03:08.07 — Produção (alternativa C, aprovada).** Conservar ID, referência, setor/projeto, caixas/documentos, quantitativos confirmados, exceções, complementações, retificações/estornos, autoria/instantes e referências de emissão conforme regras e política institucional; relatório oficial atualizado, reconstrução histórica autorizada; arquivamento/encerramento não prejudica reconstrução obrigatória; sem guardar permanentemente cada arquivo emitido.

Rastreabilidade: RNF-046, RNF-097, RNF-117.

**DOC03:08.08 — Logs técnicos (alternativa C, aprovada).** Retenção diferenciada para informativos, falhas, métricas, segurança, incidentes, idempotência, tarefas e evidências de recuperação, conforme finalidade, risco e obrigações. Consolidar granularidade quando não prejudicar evidências; minimizar dados pessoais, preservar investigações e resultados desconhecidos, destinar autorizadamente, sem eliminar auditoria obrigatória; prazos fundamentados pendentes.

Rastreabilidade: RNF-105, RNF-111.

**DOC03:08.09 — Arquivamento (alternativa C, aprovada).** Preservar integridade, IDs, versões, interpretação, vínculos, autorização revalidada, rastreabilidade, reprodutibilidade, segurança e objetivos próprios de desempenho; não alterar estado, custódia, produção, permissões ou prazo sem fundamento, nem eliminar por transferência. Sem banco separado, armazenamento frio ou módulo obrigatório.

Rastreabilidade: RNF-112, RNF-116, RNF-117.

**DOC03:08.10 — Destinação (alternativa C, aprovada).** Política vigente, elegibilidade, autorização, integridade, identidade protegida, auditoria, impedimentos, execução limitada, verificação e rastreabilidade; rotina automatizada previamente autorizada possível. Cópias protegidas podem conservar temporariamente dados legitimamente destinados conforme política; após restauração verificar/reaplicar destinação antes de disponibilização indevida. Não ampliar exclusões, reutilizar etiquetas, apagar produção/histórico ou autorizar destruição física.

Rastreabilidade: RNF-038, RNF-039, RNF-115, RNF-126.

### DOC03:CONS-01 — Ambiente protegido de recuperação

Alternativa C, aprovada. Dados reais em recuperação apenas quando indispensáveis e institucionalmente autorizados; ambiente isolado, temporário ou específico, segurança equivalente à produção, acesso restrito, impedir comunicações/efeitos indevidos sobre produção, destinar dados ao término e preservar evidências e limitações. Não autoriza dados reais em desenvolvimento/homologação convencional nem exige quarta infraestrutura permanente.

Rastreabilidade: RNF-030, RNF-107, RNF-108, RNF-119, RNF-126.

## 06. Pendências e encaminhamentos
| ID | Pendência aberta | Vínculo histórico/editorial | DOC responsáveis | Decisão |
|---|---|---|---|---|
| P-RNF-001 | Autorização institucional para dados reais | Q-16A | 03/12 | DOC03:01.10 |
| P-RNF-002 | Retenção do histórico | Q-12A; P-RN-113 | 03/06/14 | DOC03:08.05 |
| P-RNF-003 | Retenção da auditoria | Q-12A; P-RN-113 | 03/06/14 | DOC03:08.06 |
| P-RNF-004 | Conservação da produção | P-RN-113; PC-06.07 (reprodução histórica, não prazo de retenção) | 03/06/14 | DOC03:08.07 |
| P-RNF-005 | Responsabilidades segurança e incidentes | Q-08A; Q-16A (relacionadas) | 04/12 | DOC03:07.04 |
| P-RNF-006 | População e volumes | Q-15B | 03/12 | DOC03:02.04 |
| P-RNF-007 | Equipamentos e rede | Q-15B | 03/12/13 | DOC03:02.03 |
| P-RNF-008 | Carga quantitativa | Q-15B | 11/13 | DOC03:02.07 |
| P-RNF-009 | Objetivos tarefas extensas | Q-15B | 03/11/13 | DOC03:02.08 |
| P-RNF-010 | Percentual de disponibilidade | Nova | 03/12 | DOC03:03.02 |
| P-RNF-011 | Operações essenciais e criticidade | Nova | 03/11/12 | DOC03:03.03 |
| P-RNF-012 | Medida alvo bruta ou ajustada | Nova | 03 | DOC03:03.04 |
| P-RNF-013 | Limites dos provedores | Q-15B | 11/12 | DOC03:02.05 |
| P-RNF-014 | Limiares de ampliação | Q-15B | 11/12 | DOC03:02.10 |
| P-RNF-015 | Versão e nível ASVS | Nova | 11/13 | DOC03:01.01 |
| P-RNF-016 | Viabilidade autenticação e sessões | Q-15A | 11/13 | DOC03:01.05 |
| P-RNF-017 | Limiares antiabuso | Q-15A | 11/13 | DOC03:01.06 |
| P-RNF-018 | Classificação de campos e entidades | Nova | 06 | DOC03:01.02 |
| P-RNF-019 | Criptografia e chaves | Q-15A (relacionada) | 11 | DOC03:01.03 |
| P-RNF-020 | Recuperação de acesso | Q-15A; P-RN-098 (relação indireta: habilitação/desabilitação/reativação de acesso, não recuperação de credenciais) | 04/05/11 | DOC03:01.07 |
| P-RNF-021 | Anonimização | Nova | 06/11/13 | DOC03:01.08 |
| P-RNF-022 | Procedimentos de vulnerabilidades, prazos se fundamentados | Nova | 11/12 | DOC03:01.09 |
| P-RNF-023 | Limiares de degradação | Q-09A; Q-15B | 11/13 | DOC03:04.02 |
| P-RNF-024 | Retenção técnica de idempotência | P-RN-131 (relação indireta: resultado desconhecido já resolvido normativamente por PC-06.10; retenção técnica é distinta) | 03/06/11 | DOC03:04.03 |
| P-RNF-025 | Unidades de integridade | P-RN-129; PC-02.18; PC-04.22; PC-05.24; PC-06.08 | 05/11 | DOC03:07.06 (auditoria integrante da unidade); DOC03:04.04 (relacionada à recuperação) |
| P-RNF-026 | Matriz de navegadores | Nova | 11/13 | DOC03:05.03 |
| P-RNF-027 | Matriz de dispositivos e tecnologias assistivas | Nova | 11/13 | DOC03:05.06 |
| P-RNF-028 | Avaliações com usuários | Nova | 12/13 | DOC03:05.06 |
| P-RNF-029 | Métricas auxiliares do código | Nova | 11 | DOC03:06.01 |
| P-RNF-030 | Convenção CSV | Q-17D; P-RN-126 (relações indiretas: formato e campos institucionais; convenção CSV é detalhamento técnico distinto) | 11/13 | DOC03:06.04 |
| P-RNF-031 | Ferramentas de observabilidade | Nova | 11 | DOC03:07.02 |
| P-RNF-032 | Limiares, frequência e canais de alertas | Nova | 11/12/13 | DOC03:07.03 |
| P-RNF-033 | Responsáveis e atendimento técnico | Nova | 12 | DOC03:07.04 |
| P-RNF-034 | Estratégia de backup | Q-15B | 11 | DOC03:08.01 |
| P-RNF-035 | Periodicidade dos testes de restauração | Nova | 12/13 | DOC03:08.03 |
| P-RNF-036 | Retenção de backups | Q-15B | 03/11/12 | DOC03:08.04 |
| P-RNF-037 | Retenção técnica | Nova | 03/11 | DOC03:08.08 |
| P-RNF-038 | Arquivamento e destinação | P-RN-113; P-RN-114; PC-01.14 | 05/06/11 | DOC03:08.09; DOC03:08.10 |
| P-RNF-039 | Comprovação RPO e RTO | Q-15B | 13 | DOC03:08.02 |
| P-RNF-040 | Evidências de conformidade e qualidade | DOC-00 §23.5 (relacionada) | 13 | DOC03:06.02 |

Os P-RNF detalham ou relacionam questões históricas sem substituí-las. Nova indica origem no DOC-03, não inexistência certificada de antecedente. O encerramento do detalhamento não encerra automaticamente a questão original. Q-12A/P-RN-113 seguem abertos quanto à retenção institucional; P-RN-109 tem solução funcional aprovada, capacidade quantitativa pendente; P-RN-110 mantém detalhamento de dados; P-RN-117 mantém catálogo fechado; P-RN-129 mantém unidades detalhadas nos DOC-05/11; P-RN-131 mantém solução de resultado desconhecido.

## 08. Limitações e controle de emissão

As 60 decisões de conteúdo foram aprovadas e a emissão desta edição foi posteriormente autorizada expressamente em 16/12/2026; essa aprovação não equivale à homologação. Permanecem as limitações de EF-08: ausência dos PDFs históricos originais, não certificação semântica exaustiva de todas as associações secundárias, recuperação das matrizes PC-02.11, PC-03.01, PC-03.15 e Q-08A nos DOC-04/05 antes da implementação dependente, e P-RN-041 preservada. As referências editoriais primárias e as associações de decisões não substituem a leitura das fontes integrais. Não foram executados testes da aplicação nem verificação de planos contratados. A conferência final consultou as referências oficiais WCAG 2.2 (https://www.w3.org/TR/WCAG22/), OWASP ASVS (https://owasp.org/projects/ASVS) e OWASP Top 10 (https://owasp.org/projects/top-ten/), para delimitar os critérios de acessibilidade e a finalidade das referências de segurança. A versão/nível do ASVS permanece pendente; a consulta não constitui avaliação de conformidade da aplicação nem mapeamento completo de controles. Autorizações institucionais, prazos de retenção, metas definitivas de disponibilidade, dimensionamento e comprovação de RPO/RTO permanecem pendentes nos documentos responsáveis.

Versão 1.0: aprovada documentalmente e emitida mediante autorização expressa de 16/12/2026.
