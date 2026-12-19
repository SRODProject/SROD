# SROD-DOC-11 — Arquitetura Técnica

**Versão:** 1.0 | **Data:** 18/12/2026 | **Situação:** aprovado documentalmente — oficial | **Destino:** `docs/SROD-DOC-11.md`

## 1. Autoridade e aplicação

Especificação de implementação do Sistema de Rastreabilidade Operacional de Documentos (SROD). O = obrigatório; R = recomendado, com desvio fundamentado. Salvo indicação R, os contratos AT são obrigatórios nesta edição oficial. IDs estáveis. Aplicar DOC-00–05 e DOC-14 v2.0 fornecidos, DOC-06–10 v1.0 oficiais e registros de emissão 07–10. Os cabeçalhos das reestruturações v2.0 não comprovam sua emissão oficial. Decisões expressas prevalecem no próprio escopo. Não resolver conflito normativo mediante código. As regras, permissões, entidades, fórmulas, processos, rotas, componentes e movimentos pertencem às respectivas fontes; esta arquitetura não os redefine. Aprovação não autoriza implantação nem tratamento real de dados.

## 2. Arquitetura geral (AT-001–006)

Monólito modular Next.js, reconstruído em novo repositório, frontend e backend separados por fronteiras de execução, não por serviços distribuídos. PostgreSQL/Supabase é a fonte persistida; backend é autoridade operacional. Estado atual relacional + histórico; sem Event Sourcing integral, microserviços, barramento externo ou Kubernetes inicial. Serviços técnicos de execução assíncrona pertencem ao mesmo sistema e código, sem criar novos domínios.

```mermaid
flowchart TD
  B[Navegador: apresentação e intenções] --> H[Next.js: rotas HTTP e Server Actions]
  H --> A[Aplicação: casos de uso e autorização]
  S[Server Components] --> A
  A --> D[Domínio: políticas e contratos]
  A --> I[Infraestrutura: adaptadores e repositórios]
  I --> P[(PostgreSQL: RPC e restrições)]
  I --> U[Supabase Auth]
  P --> O[Outbox e tarefas duráveis]
  O --> W[Processadores técnicos limitados]
  W --> P
  P --> E[SSE autorizado e recuperação]
  E --> B
```

- AT-001: apresentação recebe projeções autorizadas, estado visual e intenções; não consulta tabelas privadas, resolve permissões oficiais ou confirma fatos.
- AT-002: aplicação orquestra casos de uso, autorização, validação e mapeamento de resultados; domínio contém políticas independentes de React/Next/Supabase; infraestrutura implementa acesso a dados e serviços. SQL crítico é a implementação autoritativa das invariantes concorrentes; não manter duas regras divergentes em TS e SQL.
- AT-003: dependências: entrada → aplicação → domínio/portas; adaptadores de infraestrutura implementam portas; composição server-only liga implementações. Domínio não importa infraestrutura, UI ou framework. Contratos serializáveis compartilhados não importam código servidor. Módulos não acessam repositório privado de outro módulo; usar interface pública e, se necessário, RPC coordenadora da unidade aprovada. Não transformar cada entidade em serviço remoto.
- AT-004: módulos e proprietários abaixo. Consulta transversal é projeção autorizada, não novo proprietário de estado. Ciclos entre módulos proibidos; coordenação transversal em caso de uso explícito, com transação única quando exigida.

| Módulo lógico | Responsabilidade / fontes |
|---|---|
| identidade-acesso | Trabalhadores/contas/sessões, motor de autorização e concessões; DOC-04, FLO-046–049 |
| institucional | Clientes, setores, projetos, composições e catálogos; FLO-001–005 |
| remessas-custodia | Recebimento, divergência, saldo, devolução e saída; FLO-006–009,036–042; INC-02 |
| documentos | Cadastro, metadados, fórmulas, etiquetas e correções; FLO-011–012 |
| caixas-estantes | Identidade, agrupamento, posições, encaminhamento e localização; DOC-06 §§4–5 |
| fluxos-execucao | Versões, etapas, atividades, tentativas, CQ, impedimentos, urgências; FLO-013–030 |
| estacoes-equipe | Atribuições, estação pessoal, turnos e assistência; FLO-013–022,043–045 |
| producao | Elegibilidade, reserva, registro diário e ajustes; FLO-031–035 |
| comunicacao | Outbox, SSE, notificações e recuperação; FLO-050–051 |
| analises-relatorios | Indicadores oficiais, consultas, emissão/exportação e tarefas; DOC-02 §8, AI-070–072 |
| historico-auditoria | Leitura histórica, auditoria e regularização autorizada; FLO-052–054 |
| preferencias | Preferências previstas e restauração; RF-097–099 |

AT-005: escalar por medição, otimização de consultas, processamento limitado e ampliação de capacidade contratada; nenhuma alteração estrutural sem aprovação. AT-006: preservar legado apenas como referência e possível fonte de migração, nunca reutilizar comportamento contraditório por conveniência.

## 3. Stack e dependências (AT-010–019)

| Tecnologia | Uso | Origem |
|---|---|---|
| Next.js App Router, React, TypeScript strict, Node.js | Rotas, SSR, componentes e backend | Stack aprovada; App Router complementa organização |
| Tailwind CSS + CSS custom properties, HTML/SVG | DOC-08/10, tokens runtime | Aprovada |
| PostgreSQL, Supabase JS, Supabase Auth | Persistência, RPC e identidade | Aprovada; sem Prisma inicial |
| Vercel, Docker, Git | Hospedagem, ambiente local/testes, versionamento | Aprovada |
| HTTP, SSE, CSS transitions/WAAPI | Comunicação e movimento | Aprovada; solução nativa de movimento preferencial |
| Zod | Validação estrutural de contratos TS; sem substituir SQL | Complementar |
| TanStack Query | Cache e sincronização de projeções cliente | Complementar |
| React state/reducer/context | Estado visual local e compartilhado limitado | Complementar; sem store global inicial |
| npm + lockfile | Gerenciamento reproduzível | Complementar |
| Supabase SSR | Adaptador de sessão Next.js | Complementar |
| ESLint, Prettier, Vitest, Testing Library, Playwright, pgTAP | Qualidade e testes TS/React/E2E/SQL | R: seleção inicial sujeita à verificação do conjunto instalado |

AT-011: não fixar versões de pacotes nesta edição. Na preparação do repositório, verificar releases estáveis, engines Node, peer dependencies React/Next, TS, Tailwind, SDK/CLI, PostgreSQL disponível, licença, vulnerabilidades e manutenção. Registrar versão exata do runtime, dependências diretas/indiretas e lockfile; `npm ci` em CI. Provar instalação limpa, compilação, tipos, testes, execução local e implantação de homologação. Não usar canary por padrão nem resolver conflitos com `--force`. Ferramentas de PDF/XLSX, virtualização e validação de acessibilidade selecionadas após ensaio representativo, sem contratação presumida. CSV UTF-8 pode ser implementado com serializador testado; não construir formatos complexos manualmente. Não instalar biblioteca de animação ou ORM adicional sem necessidade demonstrada.

## 4. Organização do código (AT-020–029)

Árvore de referência; criar apenas arquivos com consumidor real. Nomes de rotas seguem DOC-07 integralmente (árvore abreviada); grupos de rota não integram URL.

```text
srod/
  docs/                         # Markdown normativo e ADRs
  public/                       # recursos públicos, nunca documentos privados
  src/
    app/
      (acesso)/login/page.tsx
      (acesso)/recuperar-acesso/page.tsx
      (srod)/layout.tsx
      (srod)/operacao/[setor]/page.tsx
      (srod)/estacao/page.tsx
      (srod)/remessas/[id]/page.tsx
      (srod)/estantes/page.tsx
      (srod)/caixas/[id]/page.tsx
      (srod)/documentos/[id]/page.tsx
      (srod)/pendencias/page.tsx
      (srod)/urgentes/page.tsx
      (srod)/devolucoes/[id]/page.tsx
      (srod)/producao/{page.tsx,elegiveis/page.tsx,[id]/page.tsx}
      (srod)/dashboard/page.tsx
      (srod)/relatorios/[categoria]/page.tsx
      (srod)/{historico,notificacoes,conta,preferencias,pesquisa}/
      (srod)/admin/              # destinos AI-030–041
      api/v1/                   # consultas, comandos, resultado, eventos, arquivos
      api/internal/             # execução técnica autenticada
      (dev)/playground/         # ausente em produção
      globals.css
    modules/
      identidade-acesso/
      institucional/
      remessas-custodia/
      documentos/               # exemplo de estrutura interna
        contracts/              # DTOs, schemas, códigos de ação
        domain/                 # políticas puras e portas
        application/            # cadastrar-documento, corrigir-metadados, consultas
        infrastructure/         # implementação de repositórios e mapeadores
        presentation/           # composições, hooks e formulários
        public.server.ts         # interface de aplicação server-only
      caixas-estantes/
      fluxos-execucao/
      estacoes-equipe/
      producao/
      comunicacao/
      analises-relatorios/
      historico-auditoria/
      preferencias/
    design-system/
      tokens/{primitives.css,semantic.css,components.css}
      ui/                       # Button, Field, Table, Modal, Drawer etc.
      patterns/
      domain/{objects,structures,information,patterns,vectors}/
      docs/
      playground/
    motion/{tokens.css,preferences,anchors,transitions,coordinator}/
    components/                 # composição transversal da aplicação
    server/{auth,db,authorization,composition,http,events,jobs,logging,config}/
    shared/{contracts,validation,errors,format,types}/
  supabase/{migrations,seed.sql,tests,config.toml}
  tests/{unit,components,integration,contracts,e2e,security,concurrency,performance,recovery}/
  .env.example                  # nomes, sem segredos
  package.json
  package-lock.json
  tsconfig.json
```

AT-021: `page`, `layout`, `route`, `loading`, `error` seguem convenções do framework; não usar páginas como serviços. Componentes PascalCase; funções, hooks `useX`, props camelCase; nomes de arquivos de casos de uso kebab-case; banco snake_case DOC-06. Português para mensagens, termos de negócio e nomenclatura oficial; nomes técnicos convencionais em inglês quando necessários. IDs e códigos oficiais não traduzidos em persistência por apresentação.

AT-022: `shared` somente abstrações realmente transversais, sem regra de módulo. Contratos, constantes e schemas específicos ficam no módulo proprietário. `server-only` nas entradas e adaptadores privados; `use client` somente nos limites interativos necessários. Proibir barrels que misturam exportações servidor/cliente. Alias `@/` para src; verificar fronteiras por lint e build. Testes podem importar internals do módulo sob teste, não criar dependência de produção. Configuração validada no início da execução; separar schema público de privado. Não criar arquivo gigante de serviços, tipos ou utilitários indiscriminados.

## 5. Frontend (AT-030–039)

Server Components para shell e consultas iniciais autorizadas, chamando diretamente aplicação, sem HTTP interno desnecessário. Client Components para formulário, interação, SSE, seleção, geometria, movimento e preferências. Layout privado verifica sessão mas não substitui verificação por operação/consulta. Rotas AI-010–041, entradas por perfil, navegação contextual, equivalência de rota/modal/drawer, sete áreas e cinco áreas da estação conforme DOC-07. Não incluir dados protegidos em HTML, RSC payload, prefetch ou props não utilizadas.

| Estado | Fonte / mecanismo |
|---|---|
| Seleção, foco, abertura, arraste, edição | React local/reducer; intenção não altera domínio |
| Filtros navegáveis | URL com parâmetros não sensíveis; revalidar contexto |
| Projeção oficial | Consulta server-side e TanStack Query no cliente |
| Preferências | Conta ou dispositivo conforme DOC-08/09; aplicar antes da pintura quando possível |
| Comando | Máquina técnica local: preparado, enviando, confirmado, rejeitado, incerto; não status de negócio |

AT-031: chaves de cache incluem identidade/sessão, escopo, contexto, consulta, filtros e versão de autorização quando disponível. QueryClient separado por sessão e por render servidor; destruir caches privados, overlays, seleções e streams em logout/revogação/troca de identidade. Não persistir cache de dados operacionais em storage local, service worker, CDN ou cache compartilhado. Respostas privadas `Cache-Control: private, no-store`; desabilitar cache estático de rota privada e revalidar autorização em navegação. Invalidar projeções afetadas, não página inteira; usar resposta oficial/revisão quando suficiente, refetch quando incompleta. Não regressar revisão ao receber resposta atrasada. Revalidar no retorno de conexão/foco quando necessário. Mutation retry automático desligado para comandos críticos; reconciliar conforme §7.

AT-032: formulário usa schema estrutural e definições versionadas para metadados; servidor repete validação e aplica regra. Preservar zero/false, entrada válida, erros por campo e edição não salva. Não editar campos gerados. Rejeição de revisão mostra alteração concorrente e permite revisão/reaplicação consciente, não merge silencioso. Estados de carregamento, vazio real, sem resultados, acesso negado, falha, desatualização e incerteza distintos; skeleton não cria dados; erro seguro não expõe existência protegida. Controle visual de ações consome descritores autorizados DC-003/004, sem substituir backend.

## 6. Backend e casos de uso (AT-040–049)

Cada comando tem ação identificável, entrada validada, permissão concreta, política operacional, unidade de integridade, contrato de saída e testes. Queries não mutam domínio. Fluxo obrigatório: resolver sessão → validar entrada → autorização → iniciar RPC/unidade → revalidar autorização/escopo e condições concorrentes dentro da unidade → aplicar regra → persistir estado, histórico, auditoria e evento → commit → devolver projeção autorizada. Falhas anteriores ao commit não geram fato confirmado. Não executar chamadas externas dentro de transação. Autorização de alteração e de retorno de dados são distintas. Validação prévia de elegibilidade apenas informativa; nunca reserva implícita.

| Caso de uso representativo | Serviço / invariantes |
|---|---|
| CadastrarDocumento | contador por escopo/ano, etiqueta reservada, metadados versionados, caixa e atividade inicial; RF-003–009 |
| AssumirCaixa / RedistribuirCaixa | elegibilidade e exclusividade por caixa/estação; preservação de progresso; PC-02.11 |
| ConcluirAtividade / Interromper / Retomar | versão e tentativa, transições autorizadas, executor/registrador distintos; PC-03.01/02 |
| EncaminharCaixa | caixa inteira, destino, vínculos, urgentes e impedimentos; sem avanço automático |
| Reprovar / AceitarCorrecao | etapa anterior, tentativas e selo até aceitação; P-RN-041 não resolvida |
| RetirarUrgente / RetornarUrgente | presença/custódia, atribuição, impedimento e progresso independentes |
| ConfirmarRecebimento / Devolucao | fato físico confirmado, saldo e histórico; INC-02 bloqueia persistência afetada |
| ConfirmarProducao / Retificar / Estornar | registro diário, reservas, itens, quantitativos e unicidade ativa; não etapa |
| PublicarFluxo / MigrarFluxo | publicação distinta de migração; versão e permissões cumulativas |
| RegularizarAtividade | hipótese autorizada, individual, trilha; nunca edição arbitrária |

AT-041: usar Supabase JS no backend; uma RPC para toda unidade crítica, não múltiplas requisições que fingem transação. Políticas de autorização e invariantes persistentes em funções SQL privadas reutilizáveis, com adaptador TS que as invoca; não duplicar matriz PER em frontend. Consultas podem usar RPC/views autorizadas ou acesso relacional restrito. Operações externas de Auth/arquivo não são atomicamente combináveis com PostgreSQL: usar estados técnicos duráveis de reconciliação, negar acesso enquanto vínculo/habilitação não confirmado, retries idempotentes e compensação autorizada; nunca conceder acesso parcial ou apagar história para compensar. Sem novo estado de negócio.

## 7. Contratos e comunicação (AT-050–059)

HTTP same-origin, Route Handlers `/api/v1`; Server Actions para formulários/coordenadores locais simples, mesmas funções de aplicação. Consultas GET sem efeitos operacionais; POST para comandos explícitos; não oferecer PATCH genérico de etapa, status ou localização. API interna não é integração externa pública. Exemplos de rotas técnicas, não novas ações:

```text
GET  /api/v1/caixas?setor=...&cursor=...&limit=...
GET  /api/v1/documentos/:id
POST /api/v1/caixas/:id/assumir
POST /api/v1/caixas/:id/encaminhar
POST /api/v1/atividades/:id/concluir
GET  /api/v1/operacoes/:chave?acao=...
GET  /api/v1/eventos
```

```ts
type Id = string; // decimal canônico positivo, sem perda bigint
// Códigos concretos gerados/validados a partir dos catálogos oficiais.
type Command<T> = { operationId: string; expectedRevision?: string; input: T };
type Result<T> =
  | { kind: 'confirmed'; operationId: string; data: T; eventIds: string[] }
  | { kind: 'rejected'; operationId: string; error: SafeError }
  | { kind: 'unknown'; operationId: string; error: SafeError };
type SafeError = { code: string; message: string; correlationId: string;
  fields?: Record<string, string> };
type Page<T> = { items: T[]; nextCursor: string | null; total?: string };
```

AT-051: UUID para operationId/idempotência e correlação técnica distinta; chave de operação vinculada a conta + ação + hash canônico do alvo/entrada/revisão (não incluir segredos). Identidade de ator vem da sessão, nunca do body. ID bigint/quantidades potencialmente grandes e decimal exato atravessam SQL/RPC como texto, inclusive JSON construído no banco: não esperar conversão posterior de number já arredondado. Validar forma canônica, limites técnicos do tipo e semântica DOC-06. Datas civis ISO, instantes UTC com offset, apresentação brasileira/fuso America/Sao_Paulo. Ausência, null, zero e false distintos. DTOs por finalidade, sem serializar linha inteira; revisão opaca por entidade; códigos discriminados e schemas de entrada/saída. Não confiar em type assertion de JSON externo.

AT-052: HTTP 400 entrada malformada, 401 sessão inválida, 403 ação negada quando não expõe existência, 404 ausência ou recurso oculto, 409 conflito de revisão/idempotência/concorrência, 422 condição operacional inválida, 429 limitação, 503 indisponibilidade; 2xx não basta para confirmar comando, corpo deve declarar resultado oficial. 202 apenas tarefa aceita, não conclusão. Timeout, perda de resposta ou 5xx após envio podem significar resultado desconhecido. Consulta de resultado restrita à conta/ação e autorização atual, sem expor resultado previamente autorizado após revogação. Mesma chave/entrada retorna efeito confirmado se permitido; hash diferente rejeita; nova intenção usa nova chave. Enquanto desconhecido, bloquear repetição incompatível, recuperar resultado e contexto; ausência de registro isolada não comprova falha durante execução concorrente. Reenvio controlado somente com mesma chave, após reconciliação e conforme retenção/evidências; se inconclusivo, FLO-057. Não criar fila offline.

AT-053: lista com filtros/ordenação permitidos pelo servidor, cursores opacos vinculados ao contexto e desempate ID; rejeitar cursor incompatível; paginação por offset limitada quando navegação direta exigir. Total autorizado conforme necessidade, declarar se contagem não disponível; não inventar. Todos/Todas usa páginas progressivas, virtualização e seleção por IDs; seleção de conjunto amplo requer resolução no servidor e resumo/validação no momento da confirmação, sem presumir autorização. Alteração concorrente invalida página/contexto quando necessário. Exportação usa base, recorte e referência coerentes, não DOM. Contratos versionados; mudança incompatível exige consumidores/migração e teste de sessões antigas, sem manter versões indefinidamente.

## 8. Dados e integridade (AT-060–069)

Implementar ENT-001–073 conforme DOC-06; esquemas privados de domínio, auditoria e integração, superfície de RPC/views mínima. Migrações SQL versionadas, geração de tipos do schema como auxílio (ajustar bigint/decimal na fronteira); nunca confundir tipos gerados com DTOs autorizados. FKs compostas/contexto, UNIQUE/índices parciais, CHECK, NOT NULL e RESTRICT/NO ACTION; registros históricos preservados. JSONB por campo definido e versionado, não objeto livre; expressões de fórmula declarativas com allowlist de operadores/variáveis, sem eval, SQL arbitrário ou execução de código de configuração. Validar versão, opções, obrigatoriedade, normalização e dependências em RPC. Q02A não resolvida por inferência.

| Unidade expressamente aprovada (DOC-05 §10 / DOC-06 §10) | Atomicidade |
|---|---|
| Cadastro individual | contador + documento + identificadores + metadados + histórico/evento |
| Atividade individual | tentativa + status + autoria + registros associados |
| Movimentação de caixa | conjunto indivisível, destino e vínculos |
| Recebimento | acontecimento físico e registros constitutivos |
| Devolução consolidada | conjunto efetivamente entregue |
| Produção, complementação, retificação, estorno | registro e todos elementos constitutivos |
| Regularização excepcional | atividade individual, sem lote |

AT-061: lotes só apresentam sucesso parcial entre unidades independentes autorizadas; IDs/chaves por item e resultado confirmado/rejeitado/incerto individual. Não habilitar unidade composta residual não definida. Preparação/seleção não é confirmação. Bloquear linhas de guarda e entidades em ordem determinística por tipo/ID, reler condições após locks, proteger predicados por guarda ou serializable; concorrência de concessão/revogação e execução deve compartilhar guarda de autorização pertinente, definindo precedência transacional. Índices únicos como defesa final. Retry limitado de deadlock/serialization com mesma chave, sem repetir efeitos externos. Revisão otimista para edição, sem substituir locks críticos. Contador etiqueta transacional por escopo, nunca MAX+1 desprotegido; alerta 95000, bloquear acima de 99999. IDs imutáveis, lacunas admitidas.

AT-062: não derivar etapa da localização, custódia da atribuição ou produção do progresso; calcular situação de caixa conforme precedência aprovada. Sem status genérico de caixa reprovada. Preservar fluxo/configuração históricos e tentativas; CQ e aceitação conforme versão. Projeções derivadas reconstruíveis; snapshots de produção preservam valores históricos. Reserva de produção sem expiração automática de negócio; lease de tarefa técnica não a libera. Índices iniciais DOC-06 §12; medir EXPLAIN e carga; não particionar preventivamente. UTC e data efetiva distinta de registro. Não armazenar PDFs digitalizados ou comprovantes. Migrações expansão → preenchimento validado → troca de consumidores → contração autorizada. INC-02 exige revisão expressa do DOC-06 antes de implementar vínculo remessa/recebimentos; não improvisar FK ou duplicação de remessa.

## 9. Segurança, autenticação e autorização (AT-070–079)

Supabase Auth, sessão SSR por cookies seguros (Secure em produção, SameSite adequado, HttpOnly para credenciais quando arquitetura exclusivamente servidor permitir; verificar integração SDK e impedir exposição de tokens ao JS quando desnecessária). Sem autocadastro público, MFA fora da fase inicial; criação administrativa; trabalhador pode não ter conta. Login por nome ou e-mail: resolver nome no servidor em consulta mínima, resposta genérica e comportamento comparável para inexistente/inválido; não retornar e-mail resolvido. Política senha DOC03:01.04: mínimo 15 caracteres, máximo aceito pelo menos 64, espaços/colagem/gerenciadores, sem composição ou troca periódica artificial, bloquear comuns/comprometidas; validar capacidade do provedor antes da liberação. Recuperação verificada ou administrativa temporária, revogar sessões antigas após redefinição. E-mail de Auth não é notificação operacional externa.

AT-071: sessão técnica Supabase vinculada ao ENT-061 e conta numérica, autenticar token e verificar sessão ativa/cadastro/habilitação no servidor, inclusive RPC. Expiração absoluta 12h, inatividade 60min, aviso 5min antes da expiração por inatividade; renovação não estende limite absoluto. Atividade humana por ação explícita de aplicação, não heartbeat, SSE, polling, foco automático ou coleta de teclado/mouse. Revogação individual/global e administrativa com revalidação; encerrar stream e invalidar cache; não liberar atribuição automaticamente. Proteger operações sensíveis com reautenticação quando aplicável. JWT não é autoridade exclusiva para revogação/permissão atual. Falha de verificação implica negar.

AT-072: resolução DOC-04 §3, negar por padrão; perfil operacional único e ADM independente; escopos setor, etapa e administrativo conforme ação; sem escopo autônomo projeto/composição; negar individual prevalece sobre permitir válido e padrão; N/NA não concedíveis; condições cumulativas não privilégio isolado. Proteger última conta competente, sem autoelevação, delegação além da autoridade ou privilégios temporários. Resolver PER concreta antes da leitura/mutação e revalidar no commit/distribuição/download. Serviços de assistência preservam executor distinto do registrador. PER-220–223 e demais autorizações técnicas não se tornam privilégios de aplicação.

AT-073: RLS restritiva em recursos expostos, GRANT mínimo, negar escrita direta de tabelas privadas, funções SECURITY DEFINER com search_path fixo, nomes qualificados, proprietário mínimo e execução explicitamente concedida; revogar PUBLIC. Usar contexto autenticado derivado de sessão; adaptador privilegiado separado, autorização e escopo explícitos quando contornar RLS; nunca chave privilegiada no navegador. Views com segurança do invocador ou filtro equivalente comprovado. Testar acesso direto à Data API, RPC e manipulação de IDs. Separar credenciais técnicas e papéis operacionais.

AT-074: HTTPS, proteção CSRF (origem/host e token quando necessário), cookies e CORS restritivos, CSP compatível com framework, headers de segurança, escape de texto, nenhuma injeção HTML não sanitizada, consultas parametrizadas, limites de corpo e schemas. Rate limit progressivo por identidade técnica/contexto e origem proporcional, armazenamento compartilhado durável, sem bloqueio permanente automático ou enumeração; limites numéricos dependem de carga e risco (Q15A). Não registrar senha, token, metadados pessoais desnecessários ou conteúdo protegido em diagnóstico. Segredos somente servidor/configuração protegida. Criptografia em trânsito/repouso e seletiva adicional conforme risco, sem criptografia própria. Classificação interna/restrita/crítica e autorização institucional DOC03:01.02/10.

AT-075: referência OWASP ASVS 5.0.0 nível 2, complementada pelo Top 10 como catálogo de riscos; avaliar controles superiores conforme risco e documentar aplicabilidade, inclusive exclusão inicial de MFA sem alegar atendimento integral. Versão 5.0.0 consta como estável na fonte consultada; nível 2 é decisão complementar, não certificação. Vulnerabilidade crítica bloqueia implantação afetada; alta bloqueia até correção/mitigação validada; média planejada, baixa manutenção; não aplicável justificada. DOC-13 detalhar matriz/limiares e evidências. Viabilidade de sessão, política de senha, recuperação, RLS e provedor permanece gate de implementação/homologação.

## 10. Eventos, SSE e processamento assíncrono (AT-080–089)

ENT-065–073, outbox durável na transação oficial; publicação após commit. Consumidores idempotentes, notificações por fato/destinatário/regra, sem criar evento funcional adicional. SSE é transporte de invalidação/projeção autorizada, não fonte de verdade. HTTP executa comandos. Revalidar autorização de destinatário ao distribuir e ler; não emitir payload, contagem ou identificação protegida. Matriz DOC-05 §11.A e DOC-02 §10.5 determina eventos notificáveis; nem toda mudança técnica gera notificação.

AT-081 — cursor seguro: não usar `evento.id`, timestamp de criação ou MAX(identity) como watermark de commit. Implementar log técnico de distribuição por canal lógico, com contador transacional protegido por linha de guarda; alocar posição somente após evento de origem estar confirmado e visível. Inserir registro de entrega + avançar contador + marcar outbox correspondente na mesma transação de distribuição, com unicidade evento/canal; lock do contador mantido até commit, sem publicar antes dele. Transação que aborta não avança posição visível. Trata-se de estrutura técnica complementar (não nova entidade de negócio); DOC-06 deverá incorporar schema físico, índices e retenção. Ordem de distribuição não significa ordem de execução original. Começar com canal técnico único privado ou canais segregados conforme medição; cada conexão recebe somente eventos autorizados, cursor opaco vinculado à identidade/escopo/versão de autorização, sem revelar lacunas de dados alheios. Se vários canais, cursor composto por posições de cada canal; não misturar máximos. Dedup por eventId/operação e comparação de revisão por agregado; evento atrasado não regride projeção.

AT-082 — conexão: `text/event-stream`, no-store, heartbeat técnico, abort ao desconectar, duração inferior ao limite efetivo da função Vercel e da sessão; reconexão automática com backoff/jitter, Last-Event-ID ou cursor opaco equivalente. Sem tokens na URL. Uma conexão por aba autenticada, multiplexada por contexto; compartilhamento entre abas somente se seguro e necessário. Revalidar sessão/escopo antes de cada lote e heartbeat, interromper em revogação; heartbeat não renova inatividade. Não sustentar loop infinito nem depender de memória da instância. Ler log em lotes limitados; cursor avança apenas sobre registros examinados de forma consistente, sem entregar não autorizados. Checkpoint emitido mesmo se lote não contém evento autorizado, sem expor número global. Cursor inválido/expirado/escopo alterado exige ressincronização.

AT-083 — bootstrap/recuperação: obter watermark de distribuição e projeções oficiais em snapshot consistente de leitura ou capturar watermark antes da consulta e reproduzir eventos posteriores; a segunda alternativa admite duplicatas, nunca lacuna. Revalidar autorização no processo; comparar revisões, recuperar agregados relacionados se necessário. Após desconexão, indicar potencial desatualização, reconciliar incrementalmente se janela suficiente, senão consultar contexto oficial e estabelecer novo cursor; não sobrescrever edição local. Eventos próprios identificados por operationId/eventId; efeito visual único, sem nova animação detalhada por eco SSE. Projeção incompleta aciona consulta, não inventa destino. MOT §§8–9 rege coordenação visual.

AT-084 — processadores: usar ENT-067 outbox e ENT-073 tarefa como filas duráveis no PostgreSQL; claim atômico em lote com `FOR UPDATE SKIP LOCKED`, lease com token de posse/fencing técnico e prazo, finalizar somente se token ainda válido, reprocessar lease vencido; dedup e resultados por chave. Não manter lock durante trabalho externo. Processador do mesmo repositório executado por invocações limitadas Node.js; tentativa após commit pode acelerar processamento, mas recuperação depende de agendamento durável independente de navegador e da invocação original. Selecionar agendador compatível com Vercel/Supabase, frequência e limites comprovados (não presumir cron de segundos em qualquer plano). Em desenvolvimento, processo local equivalente com Docker. Produção exige teste de entrega mesmo sem usuários conectados. Backoff, limite de tentativas e estado de falha técnica parametrizados por risco; falha persistente preserva registro, permite reprocessamento autorizado e não gera sucesso fictício. Nunca confiar somente em `waitUntil`, memória ou timer de função serverless. Se plano não sustentar metas, otimizar/avaliar capacidade e submeter mudança estrutural ou investimento; não trocar SSE por WebSocket silenciosamente.

AT-085 — relatórios: solicitação durável autorizada, estado de espera/processamento/disponibilização/falha; processar em unidades técnicas limitadas, checkpoint verificável, snapshot/coerência de referência conforme catálogo; não publicar arquivo parcial como completo. Revalidar autorização na execução e acesso, guardar arquivo temporário privado somente quando necessário, com referência opaca e expiração técnica a definir; download passa por controle servidor, sem link público permanente. PDF/XLSX/CSV UTF-8, preservar tipos, identificadores/zeros, precisão, datas, ausência, proteção contra fórmula de planilha, sem macro ou truncamento silencioso. Entrega interna conforme matriz. Se tarefa exceder limite de função, dividir com checkpoint ou avaliar executor aprovado; não presumir armazenamento/serviço contratado. Sem armazenamento permanente obrigatório de arquivos gerados.

AT-086 — retenção: notificações lidas/arquivadas inicialmente 90 dias desde primeiro marco aplicável, não reiniciar por mudança posterior; não lidas/arquivadas nunca expiram automaticamente. Preservar dedup de entrega. Janela de replay, idempotência e logs técnicos fundamentada em risco, não prazo arbitrário; preservar resultado desconhecido até resolução. Restrições permanentes de negócio independem da expiração técnica. Não usar TTL de lease para extinguir reserva de produção, atribuição ou impedimento.

## 11. Design, movimento e componentes de domínio (AT-090–099)

DOC-08 tokens primitivos → semânticos → componentes; `globals.css` importa fontes e tokens, Tailwind referencia variáveis CSS resolvidas em runtime; não duplicar hexadecimais ou temas. Inter e Material Symbols Outlined conforme DS, preferir recursos locais; sem misturar biblioteca de ícones. Temas, densidade, escala e preferências conforme DOC-08, acessibilidade WCAG 2.2 AA como objetivo. Biblioteca genérica não importa domínio; domínio consome genéricos e contratos de movimento; módulo de aplicação adapta projeções e ações. Playground exclusivamente fictício, excluído de produção, exemplos de props, código copiável, estados, tema, densidade, falha/incerteza e eventos simulados. Não conectar Playground a comandos reais.

AT-091: consumir DC-003/004 (`EntityRef`, `Projection`, `ActionDescriptor`, `DomainIntent`), tipos discriminados e IDs estáveis. `contextKey` não é autorização; identidade de projeção não é nova entidade. Geometrias SVG VG-01–07 e âncoras VG-08 centralizadas, dimensões visuais não físicas; âncora local registrada por entidade/contexto/papel, medir somente quando montada, invalidar ao desmontar/redimensionar/mudar contexto. Réplica decorativa sem semântica interativa, não duplicar foco ou rótulos. Estante 5×8, lacunas preservadas, compactação só pendências, equivalência de visual/cartão/tabela. Caixa inspeção modal, documento drawer direito, rotas equivalentes. Produção virtual sem estante/etapa/selo.

AT-092: `motion/coordinator` coordena intenção, estado de comando, confirmação oficial, dedup e geometria. CSS/WAAPI e FLIP quando necessário; tokens 0/150/250/350/500ms DOC-09, modos padrão/reduzido/desativado e fallback imediato. Não usar fim de animação para confirmar, enviar, cancelar ou liberar comando. Estado confirmado atualiza sem esperar efeito; falha retorna prévia sem simular deslocamento, incerteza preserva contexto. Concorrência invalida âncora obsoleta; sem origem/destino válido usar atualização estática. Arraste, botão, ponteiro único e teclado convergem para mesma intenção. Evitar animar grandes listas; preservar foco, leitura, seleção e edição. Testar CT-MOT-01–15 e CT-DC-01–22, não alegar fidelidade histórica sem fontes.

## 12. Desempenho e capacidade (AT-100–109)

P95 preliminar DOC-03: consulta comum 1s; confirmação comum 2s; atualização operacional 2s; notificação 3s; indicador atual 5s; carregamento inicial 3s. Não SLA nem prazo rígido por evento. Medir ponta a ponta nas condições homologadas, excluir tempo humano, registrar erros/incertezas separadamente sem ocultar falhas. Classes comuns, compostas e extensas conforme DOC03:02.02; não reclassificar para evadir meta. Dimensionar usuários, sessões, abas, SSE, HTTP, volume/histórico, picos, turnos, índices, backups, arquivos e crescimento com dados reais autorizados/estimativas validadas, não demonstrações.

AT-101: minimizar payload, evitar N+1, consultas em lote autorizado, índices justificados, lazy load de módulos pesados, Suspense, virtualizar quando necessário, limitar DOM e efeitos. Tabelas 10/20/50/100/Todos; estantes 1/2/4/8/Todas, inicial 2. Paginação servidor sem truncamento; cache privado e reconstruível. Medir latência de RPC/SQL, fila, reconexão, entrega, tamanho de resposta, memória, erros e custo; ensaiar normal/pico/prolongado/sobrecarga/recuperação. Limiares de atraso persistente e frequência de leitura de eventos definidos por carga e impacto, não transformar P95 em timeout. Operações independentes seguras continuam se autorização e integridade verificáveis; indicar desatualização; sem modo offline. Capacidade contratada e metas finais permanecem pendentes.

## 13. Integrações externas (AT-110–114)

Únicas interfaces iniciais: Supabase/PostgreSQL/Auth e Vercel, serviços técnicos inerentes à infraestrutura aprovada, incluindo recuperação de acesso verificada quando configurada. Não presumir API GPE, scanner, armazenamento PDF, e-mail operacional, GPS, sensor, importação automática ou integração institucional SSO. ID GPE Interno e nomenclatura PDF são identificadores gerados, não conexão externa. Integração institucional futura depende de contrato, credenciais, autoridade, minimização e aprovação específica. Adaptadores com timeout, validação, erros sanitizados, reprocessamento idempotente quando pertinente; não vazar segredo nem transformar indisponibilidade em fato oficial. Infraestrutura e arquivos temporários sujeitos à autorização institucional.

## 14. Ambientes, implantação e recuperação (AT-120–129)

| Ambiente | Diretriz |
|---|---|
| Desenvolvimento | Local Next/Node + Supabase local/Docker, dados fictícios, configuração reproduzível |
| Testes | Instâncias/credenciais isoladas, fixtures determinísticas, reset controlado; não usar produção |
| Homologação | Vercel/Supabase separados de produção, configuração representativa, dados fictícios ou exceção anonimizada autorizada |
| Produção | Vercel/Supabase conforme decisão, acesso e plano institucionalmente autorizados |
| Recuperação | CONS-01: ambiente protegido isolado, temporário/específico, dados reais somente indispensáveis e autorizados |

AT-121: variáveis separadas por ambiente (URL/credencial Supabase, segredos servidor, origem permitida, parâmetros de SSE/filas/limites, configuração de logs). `.env.example` sem valores reais, validação e falha segura; segredos rotacionáveis, acesso mínimo. Preview não conecta produção. Docker para dev/teste, não pressupor container arbitrário Vercel. CI: instalação lockfile, lint, formatação, tipos, testes, análise de dependências/segredos, build; bloquear falhas relevantes. Migrações revisadas, backup prévio quando aplicável, execução controlada separada do start de cada instância, verificação pré/pós, registro versão app/schema. Rollback de código somente compatível com schema e dados novos; preferir correção progressiva ou restauração autorizada com reconciliação. Não executar downgrade destrutivo automático.

AT-122: backup automatizado de dados, histórico/auditoria, auth/configuração necessária, migrações e evidências de não duplicidade; cópia protegida separada de domínio de falha, segredos protegidos; caches reconstruíveis não exigem cópia. Verificar plano/PITR e cobertura real, inclusive dependências Auth e arquivos pertinentes. RPO preliminar 1h, RTO 4h: medir ponto consistente recuperado e retomada validada, não frequência nominal. Exercícios de restauração inicial, periódicos aprovados e após mudanças relevantes; testar cópia inválida/alternativa, ponto temporal, autorização, vínculos, produção, eventos e reconciliação posterior. Não presumir perda tolerável de transação confirmada em falha ordinária. Retenção DOC03:08.04–10 e política institucional; suspensão de destinação em investigação, reaplicar destinação legítima após restauração. Sem prazo arbitrário para histórico/auditoria.

AT-123: disponibilidade 24h×7d, medida mês civil no fuso oficial conforme RNF-120, bruta/ajustada e manutenção autorizada distintas. Meta percentual pendente; monitorar operações essenciais e componentes, distinguir rejeição legítima e falha local. Planos, região, custos, limites de execução/conexões, capacidade, calendário de manutenção, retenção, responsáveis institucionais e recuperação não presumidos. Não autorizar implantação pelo documento.

## 15. Erros e observabilidade (AT-130–139)

Classificar validação estrutural, autorização, condição de negócio, conflito, limitação, indisponibilidade, falha interna e resultado desconhecido. Erros esperados retornam tipo estruturado; exceções inesperadas capturadas na fronteira HTTP/Action/job, correlacionadas com operação; mensagens em português, ação segura e sem stack/SQL/token. Falha auditável após rollback usa registro independente, sem criar confirmação. Não converter toda exceção em 200 nem divulgar existência protegida. Retry limitado apenas quando seguro; não ocultar falha de auditoria obrigatória.

| Registro | Conteúdo / autoridade |
|---|---|
| Log técnico | correlação, serviço, código seguro, latência, versão, falha; diagnóstico minimizado, não prova de negócio |
| Histórico operacional | fato confirmado e dimensões aplicáveis, autoria/instantes, origem/destino e causa; DOC-06 |
| Auditoria | ação relevante, ator/executor, alvo, resultado, anterior/posterior e motivo quando exigidos; imutável aos papéis da aplicação |

AT-131: instrumentação estruturada por operação/correlação, métricas agregadas de serviço, fila/lease, eventos, SSE, consultas, segurança, backups e recuperação. Alertas técnicos a responsáveis autorizados, não alertas por indicadores operacionais, produtividade ou vigilância. Não capturar tela, teclado, mouse, conteúdo de metadados ou posição pessoal; sem telemetria competitiva. Separar acesso e retenção por categoria, redigir dados sensíveis, preservar investigações e resultado desconhecido. Auditoria obrigatória integra transação crítica; logs técnicos não substituem trilha. Falha de banco impede confirmação; falha SSE sinaliza desatualização; falha relatório não bloqueia operação independente; falha autorização nega. DOC-03 §§7–8 rege detalhes.

## 16. Testes, qualidade e manutenção (AT-140–149)

Testes rastreáveis por requisito, regra, permissão, cenário e risco; sem percentual universal de cobertura. Evidência: cenário, versão, ambiente/carga, esperado, obtido, resultado, falhas/limites. Nenhum teste de aplicação executado nesta etapa.

| ID | Nível / critério mínimo futuro |
|---|---|
| CT-AT-01 | Unitário: transições, versão de fluxo, fórmulas declarativas, datas, zero/false, precisão bigint/decimal e mapeadores |
| CT-AT-02 | SQL/integração: concorrência de etiqueta, alerta 95000, bloqueio 99999, reserva histórica; rollback completo |
| CT-AT-03 | Concorrência: duas sessões assumem caixa/estação, disputa destino, edição e revogação; uma confirmação válida |
| CT-AT-04 | Integridade: encaminhamento/devolução/produção indivisíveis, lotes independentes com resultado por item; falha injetada |
| CT-AT-05 | Produção: dupla contabilização, reservas, retificação/estorno, histórico e devolução condicionada |
| CT-AT-06 | Contrato: validação, erro seguro, paginação completa, chave/hash, timeout antes/depois de commit, resultado desconhecido |
| CT-AT-07 | Segurança: matriz PER, negação sobreposta, escopo, assistência, RLS, RPC direta, CSRF/XSS/injeção, segredo, revogação |
| CT-AT-08 | Sessão: 12h/60min/aviso 5min, renovação, múltiplas sessões, SSE sem atividade humana, recuperação/revogação |
| CT-AT-09 | SSE: transação de origem com ID menor commit posterior; distribuição concorrente, cursor sem lacuna, reconexão, escopo alterado, dedup, revisão fora de ordem |
| CT-AT-10 | Job: lease vencido, executor antigo não finaliza, retry, indisponibilidade sem usuários, arquivo parcial não publicado, autorização download |
| CT-AT-11 | Componentes: DS, CT-MOT-01–15, CT-DC-01–22; teclado, leitor, contraste, zoom, modos de movimento, conflito de edição |
| CT-AT-12 | E2E: fluxo regular, urgência, CQ, impedimentos, produção e devolução, ações assistidas, preferências e notificações |
| CT-AT-13 | Desempenho: P95, carga/volume representativo, SSE sob limite real, reconexão em massa, Todos/Todas, custo, degradação |
| CT-AT-14 | Migração/recuperação: banco limpo/atualização, restauração, auth, reconciliação, RPO/RTO, rollback compatível |
| CT-AT-15 | Relatórios: catálogo e quatro níveis, base histórica/corrigida, PDF/XLSX/CSV, precisão, escopo, ausência sem zero fictício |
| CT-AT-16 | Fronteiras: dependências proibidas, bundle sem servidor/segredo, cache entre contas, Playground ausente em produção |

AT-141: usar testes TS puros, componentes React, PostgreSQL real local para RPC/RLS/concorrência (mock não comprova transação), E2E em navegadores Chrome, Edge, Firefox e Safari conforme combinações homologadas; WebKit automatizado não substitui Safari real quando necessário. Incluir viewport DOC03:05.04, texto 200%, refluxo e teste manual assistivo. Testar requisitos de segurança ASVS aplicáveis; não declarar certificação. Ferramentas são meios, não evidências por si. DOC-13 consolida plano de homologação.

AT-142: TypeScript strict, sem any para domínio, validação de fronteiras, funções pequenas por responsabilidade sem limite arbitrário de linhas; nomes claros, comentários explicam motivo, não repetir código óbvio. Refatorar preservando contrato e testes, evitar abstração especulativa. ADR para alteração arquitetural; Git e revisão proporcional, lockfile e inventário de dependências; atualizar com teste de regressão. IA deve ler fonte normativa da funcionalidade, localizar IDs pertinentes, implementar menor mudança coerente, testar sucesso/rejeição/concorrência, registrar limitações e não declarar implementação verificada sem evidência. Não inventar regra, PER, estado, indicador, contrato externo ou dado institucional. Bloquear somente parte afetada por pendência, prosseguir em partes independentes. Não enviar dados reais/segredos a IA.

## 17. ADRs — decisões arquiteturais

A = anteriormente aprovada; D = derivada diretamente; C = complementar aprovada nesta edição; U = depende de decisão do responsável; I = depende de validação institucional. C identifica decisão aprovada em 18/12/2026, não decisão anterior.

| ADR-11 | Contexto e decisão | Justificativa / consequência / dependência | Situação |
|---|---|---|---|
| 01 | Monólito modular, stack e plataformas DOC-00 §22 | Preserva decisão 15.04/46 e demais grupo 15; sem microserviços | A |
| 02 | Supabase JS, SQL/RPC, estado relacional + histórico | DOC-06 DT06-01–05; sem Prisma | A |
| 03 | HTTP + SSE, outbox, sessão e autorização central | DOC-00 §22, DOC-03/04/06 | A |
| 04 | App Router, árvore por domínio, composição server-only | Fronteiras verificáveis, sem API interna desnecessária | C |
| 05 | Zod, TanStack Query, npm e SSR Supabase | Validação runtime, cache isolado, reprodução; matriz de versões no setup | C |
| 06 | DTOs serializados sem perda, contratos e resultado explícito | DOC-06/10; adaptação SQL/JSON obrigatória | D/C |
| 07 | Cursor de distribuição separado, guarda transacional e dedup | Resolve risco identity/commit; extensão técnica do modelo, sem entidade de negócio | C |
| 08 | Processadores duráveis com claim/lease/fencing e recuperação agendada | Reutiliza outbox/tarefa; agendador/plano e capacidade pendentes | C/I |
| 09 | CSS/WAAPI, geometria/âncoras e Playground isolado | DOC-08/09/10; sem biblioteca extra inicialmente | D |
| 10 | ASVS 5.0.0 nível 2 como referência | Risco de dados internos; controles superiores por risco; sem certificação | C |
| 11 | Ferramentas de qualidade/teste recomendadas e matriz de compatibilidade | Reversível; validar releases e licenças no setup | C |
| 12 | Cardinalidade de remessa e recebimentos | INC-02 não resolvida; alteração física depende de revisão DOC-06 | U |
| 13 | Hospedagem efetiva, capacidade, custos, retenção, segurança e recuperação | Não presume contrato, base jurídica, disponibilidade ou autorização | I |

## 18. Pendências, limites e harmonização

| ID | Pendência / consequência |
|---|---|
| AT-P01 | INC-01: versão oficial DOC-04 (1.0 informada no DOC-06 vs 1.1 no histórico DOC-05); vigência das reestruturações DOC-00–05/14 v2.0 a confirmar. Não presumir emissão. |
| AT-P02 | INC-02: ENT-015 remessa referencia um recebimento, mas processo admite recebimentos múltiplos. Bloquear persistência afetada. Alternativa recomendada para revisão específica: vínculo 1:N remessa → acontecimentos de recebimento, preservando escopo, origem e histórico; avaliar primeiro a relação com entrega física e múltiplas remessas. Não alterar DOC-06 nem declarar decisão aprovada. |
| AT-P03 | Q02A fórmulas e códigos/normalização; Q06A/P-RN-041 retorno distante; Q09A calendário/turno; Q12A retenção; Q17D limites de imagens. Preservar bloqueios. |
| AT-P04 | Q15A: SQL/RLS, viabilidade Auth (nome/e-mail, senha, revogação, cookies), limiares abuso/atraso, janela replay/idempotência, armazenamento temporário e controles ASVS; contratos aqui definidos, parâmetros/ensaios pendentes. |
| AT-P05 | Q15B: planos, recursos, região, custo, capacidade, frequência agendador, SSE, backup/PITR, RPO/RTO; testar antes de homologar, mudança estrutural/investimento requer decisão. |
| AT-P06 | Q16A inventário/migração legado; fontes históricas integrais e código não anexados, não declarar fidelidade/compatibilidade do legado. |
| AT-P07 | AI-P01–03, DS-P01–06, MOT-P01–04, DC-P01–04, LD-01–08, L05-01–06 e DOC-14 §12.2 preservados. Organização técnica e cursores atendem parcela documental DS-P04/MOT-P03/DC-P03, não validação prática ou encerramento integral. |
| AT-P08 | Versões específicas, matriz instalada e evidência de compatibilidade, testes de arquitetura, acessibilidade, concorrência, segurança, capacidade e recuperação não executados. |
| AT-P09 | Autorização institucional, tratamento de dados reais, responsáveis, política de retenção e destinação e implantação continuam pendentes. |

| Documento | Harmonização futura (sem editar fonte) |
|---|---|
| DOC-00 | Referenciar DOC-11 como fonte técnica; manter stack e limites, registrar especificação de validação, organização e processamento. |
| DOC-06 | Incorporar contrato físico complementar de cursor/guarda/log de distribuição e token de lease, sem mudar entidades de negócio; solucionar INC-02 por decisão específica. |
| DOC-07 | Consumir rotas AI existentes; nenhuma mudança de navegação proposta. |
| DOC-08–10 | Referenciar estrutura física, dependências, integração de projeções e movimento; manter tokens, contratos e pendências de teste. |
| DOC-14 | Registrar ADRs complementares aprovados e AT-P01–09, preservar limitações anteriores e registros 07–10. |
| DOC-12/13 | Detalhar procedimentos técnicos/implantação e testes conforme seus escopos oficiais a confirmar; consumir CT-AT, CT-MOT, CT-DC, DS/RNF e pendências de segurança/infraestrutura. |

Não há necessidade de decisão estrutural nova para aprovar o contrato técnico proposto; INC-02 e demais questões impeditivas permanecem condicionando a implementação afetada. Caso o responsável decida alterar stack, modelo, cardinalidade, autorização ou contratar infraestrutura, registrar ato específico antes da execução. Nenhum arquivo anterior modificado.

## 19. Auditoria documental dirigida e referências técnicas

Conferência dirigida das 16 fontes anexadas, com foco nos contratos de arquitetura, decisões expressas, unidades transacionais, autorização, eventos e integrações. A matriz a seguir indica cobertura temática, não certificação individual de cada RN/RF/PER/FLO.

| Fonte | Controle confrontado | Resultado documental |
|---|---|---|
| DOC-00 §22 e DOC-14 grupos 15/16 | Stack, monólito, reconstrução, HTTP/SSE, Vercel, Supabase, Git, Docker | Preservados; ADR 01–03 |
| DOC-01 / DOC-02 | Identidade, etiqueta, transições, fluxo, urgências, produção, indicadores e limites | Casos de uso explícitos; sem estado/indicador novo |
| DOC-03 §§04–05 | Segurança, sessões, P95, disponibilidade, integridade, acessibilidade, retenção e recuperação | Contratos AT-070–149; parâmetros/ensaios pendentes |
| DOC-04 §3–4 | Perfis, negações, escopos, assistência, autoridade técnica | Autorização backend/RPC; INC-01 preservada |
| DOC-05 §§10–12 | Unidades expressas, notificações, incerteza | Atomicidade e lote independentes; sem unidade residual presumida |
| DOC-06 §§9–14 | ENT, bigint, RPC, outbox, idempotência, índices | Preservados; cursor e lease complementares; INC-02 preservada |
| DOC-07 | Rotas, áreas, estantes, contexto, paginação | Árvore e navegação de referência, sem alteração funcional |
| DOC-08 | Tokens, componentes, acessibilidade, Playground | Integração centralizada, sem dependência de domínio no genérico |
| DOC-09 | Escala, modos, confirmação, dedup, concorrência | Coordenador e SSE compatíveis no nível de contrato |
| DOC-10 | Projeções, geometrias, identidade e âncoras | Contratos consumidos; sem geometria/estado novo |
| Emissões 07–10 | Vigência, harmonizações e limitações | Preservadas em AT-P e matriz de harmonização |

Verificações de consistência interna: não usar Number para bigint inseguro; não confundir 202 com conclusão; não usar identity como ordem de commit; não depender de execução serverless infinita; não criar segunda fonte de autorização; não admitir atomicidade de lote por analogia; separar logs/auditoria/histórico; sem efeito de animação como confirmação; sem versões de dependência não verificadas. Revisão de compatibilidade documental externa (18/12/2026):

- Next.js App Router, Server/Client Components, Route Handlers e Server Functions: https://nextjs.org/docs/app/getting-started/server-and-client-components ; https://nextjs.org/docs/app/getting-started/route-handlers ; https://nextjs.org/docs/app/getting-started/mutating-data
- Supabase Auth/SSR, sessão, RLS e funções: https://supabase.com/docs/guides/auth ; https://supabase.com/docs/guides/auth/server-side ; https://supabase.com/docs/guides/auth/sessions ; https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/guides/database/functions
- Vercel duração e streaming: https://vercel.com/docs/functions/configuring-functions/duration ; https://vercel.com/docs/functions/streaming-functions ; https://vercel.com/docs/functions/limitations — limites variam por plano/runtime/configuração, não equivalem à capacidade contratada.
- Zod: https://zod.dev/ ; TanStack Query: https://tanstack.com/query/latest/docs/framework/react/overview — funcionalidades compatíveis em princípio, não teste de instalação conjunta.
- OWASP ASVS: https://asvs.owasp.org/downloads/ — release estável 5.0.0 indicada na fonte consultada.

**Parecer:** documento aprovado expressamente em 18/12/2026, com as decisões complementares ADR-11 e preservação das pendências. Não houve execução de aplicação, DDL, instalação conjunta de dependências, testes de carga/segurança, homologação ou auditoria semântica exaustiva de todos os identificadores e fontes históricas. A especificação é suficiente para orientar estrutura e padrões iniciais, não para liberar operações condicionadas. Emissão oficial autorizada pela aprovação expressa de 18/12/2026.


---

# SROD — Registro de emissão e harmonização do DOC-11

**Data:** 18/12/2026. **Aprovação expressa:** “Documento aprovado”.

DOC-11 v1.0 oficial; destino `docs/SROD-DOC-11.md`. Conteúdo normativo preservado; alterações exclusivamente editoriais de situação, aprovação e vigência.

## Decisões arquiteturais

- ADR-11-01–03: preservadas as decisões anteriores de monólito modular, stack, Supabase JS, SQL/RPC, HTTP/SSE, outbox e autorização central.
- ADR-11-04–05: aprovados App Router, organização por domínio, fronteiras server-only, Zod, TanStack Query, npm e SSR Supabase.
- ADR-11-06–08: aprovadas as complementações de contratos serializados sem perda, cursor de distribuição, deduplicação, guarda transacional e processamento durável com claim/lease/fencing. A validação institucional do ADR-11-08 permanece pendente.
- ADR-11-09: preservada a integração derivada de CSS/WAAPI, geometrias, âncoras e Playground isolado.
- ADR-11-10–11: aprovados ASVS 5.0.0 nível 2 como referência e ferramentas recomendadas de qualidade e testes, sem certificação ou compatibilidade instalada comprovada.
- ADR-11-12–13: permanecem pendentes a decisão sobre cardinalidade e a validação institucional de infraestrutura e tratamento de dados.

## Harmonização e dependências

| Documento | Harmonização futura (sem editar fonte) |
|---|---|
| DOC-00 | Referenciar DOC-11 como fonte técnica; manter stack e limites, registrar especificação de validação, organização e processamento. |
| DOC-06 | Incorporar contrato físico complementar de cursor/guarda/log de distribuição e token de lease, sem mudar entidades de negócio; solucionar INC-02 por decisão específica. |
| DOC-07 | Consumir rotas AI existentes; nenhuma mudança de navegação proposta. |
| DOC-08–10 | Referenciar estrutura física, dependências, integração de projeções e movimento; manter tokens, contratos e pendências de teste. |
| DOC-14 | Registrar ADRs complementares aprovados e AT-P01–09, preservar limitações anteriores e registros 07–10. |
| DOC-12/13 | Detalhar procedimentos técnicos/implantação e testes conforme seus escopos oficiais a confirmar; consumir CT-AT, CT-MOT, CT-DC, DS/RNF e pendências de segurança/infraestrutura. |

## Pendências e limitações preservadas

| ID | Pendência / consequência |
|---|---|
| AT-P01 | INC-01: versão oficial DOC-04 (1.0 informada no DOC-06 vs 1.1 no histórico DOC-05); vigência das reestruturações DOC-00–05/14 v2.0 a confirmar. Não presumir emissão. |
| AT-P02 | INC-02: ENT-015 remessa referencia um recebimento, mas processo admite recebimentos múltiplos. Bloquear persistência afetada. Alternativa recomendada para revisão específica: vínculo 1:N remessa → acontecimentos de recebimento, preservando escopo, origem e histórico; avaliar primeiro a relação com entrega física e múltiplas remessas. Não alterar DOC-06 nem declarar decisão aprovada. |
| AT-P03 | Q02A fórmulas e códigos/normalização; Q06A/P-RN-041 retorno distante; Q09A calendário/turno; Q12A retenção; Q17D limites de imagens. Preservar bloqueios. |
| AT-P04 | Q15A: SQL/RLS, viabilidade Auth (nome/e-mail, senha, revogação, cookies), limiares abuso/atraso, janela replay/idempotência, armazenamento temporário e controles ASVS; contratos aqui definidos, parâmetros/ensaios pendentes. |
| AT-P05 | Q15B: planos, recursos, região, custo, capacidade, frequência agendador, SSE, backup/PITR, RPO/RTO; testar antes de homologar, mudança estrutural/investimento requer decisão. |
| AT-P06 | Q16A inventário/migração legado; fontes históricas integrais e código não anexados, não declarar fidelidade/compatibilidade do legado. |
| AT-P07 | AI-P01–03, DS-P01–06, MOT-P01–04, DC-P01–04, LD-01–08, L05-01–06 e DOC-14 §12.2 preservados. Organização técnica e cursores atendem parcela documental DS-P04/MOT-P03/DC-P03, não validação prática ou encerramento integral. |
| AT-P08 | Versões específicas, matriz instalada e evidência de compatibilidade, testes de arquitetura, acessibilidade, concorrência, segurança, capacidade e recuperação não executados. |
| AT-P09 | Autorização institucional, tratamento de dados reais, responsáveis, política de retenção e destinação e implantação continuam pendentes. |

## Encerramento e impactos

Dependências: DOC-00–05 e DOC-14 v2.0 fornecidos, DOC-06–10 v1.0 e registros de emissão 07–10. Nenhuma fonte anterior modificada. As próximas etapas devem consumir os contratos AT e CT-AT-01–16, além dos critérios DS/RNF, CT-MOT e CT-DC, respeitando os bloqueios de implementação e os escopos documentais oficiais a confirmar.

A aprovação encerra a etapa documental DOC-11. Não constitui homologação técnica, certificação semântica integral, validação prática de dependências, segurança, desempenho ou autorização de implantação. Não houve resolução automática de pendências anteriores.
