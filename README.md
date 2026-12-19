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
O esqueleto está produzido, mas **não é aplicação validada**. Não há `package-lock.json` porque o registry npm esteve inacessível; `npm ci`, build, lint, typecheck e Vitest não puderam ser executados. CI está configurada, não validada remotamente; dependências são **candidatas**, não versões instaladas. Consultar `docs/implementacao/`.

## Segurança e fronteiras
`src/app` apresenta apenas conteúdo técnico inicial. Regras em `src/modules/<proprietario>`; `src/shared` só contratos transversais; `src/server` somente servidor; `src/design-system` tokens e apresentação. Comandos de negócio, banco e acesso exigem unidades posteriores e regras específicas. Sem implantação de produção.
