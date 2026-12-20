# SROD — UI-12-01 Fundação técnica

Reconstrução independente; novo repositório; sem dados reais e sem migração legada.

## Ambiente
- Node.js 22 e npm; Docker e Supabase CLI para ensaios locais de unidades posteriores.
- A configuração pública de fundação **não habilita autenticação, consultas operacionais nem acesso ao banco**.
- Copiar `.env.example` para `.env.local` se necessário, **sem incluir segredos até haver ambiente autorizado**.

## Instalação e execução
```bash
npm install --package-lock-only
npm ci
npm run dev
npm run verify
```
`npm install --package-lock-only` é excepcionalmente necessário apenas na primeira instalação deste pacote, porque o ambiente de geração não acessou o npm. Revisar versões e compatibilidade antes de aprovar o lockfile; em seguida sempre usar `npm ci`. Não executar `npm audit fix --force`.

## Estado da entrega
A UI-12-01 está tecnicamente encerrada em ambiente local. A UI-12-02 implementa persistência, auditoria, outbox e idempotência aprovados. A UI-12-03 implementa identidade, perfis, sessões, autorização e RLS localmente, sem homologação institucional ou implantação. Remessas/recebimentos permanecem bloqueados por P02. Consultar `docs/implementacao/`.

## Segurança e fronteiras
`src/app` apresenta apenas conteúdo técnico inicial. Regras em `src/modules/<proprietario>`; `src/shared` só contratos transversais; `src/server` somente servidor; `src/design-system` tokens e apresentação. Comandos de negócio, banco e acesso exigem unidades posteriores e regras específicas. Sem implantação de produção.

## Conferência visual do Playground
No GitHub Codespaces:

```bash
npm ci
npm run dev
```

Abra a porta 3000 encaminhada pelo Codespaces e acesse:

```text
/dev/playground
```

O Playground contém o inventário dos 45 componentes fundamentais DS-B01–B21 e DS-C01–C24, temas, densidades, 100–150% de texto e modos padrão/reduzido/desativado. A rota é disponível somente em desenvolvimento; builds de produção não incluem seus arquivos nem strings operacionais.
