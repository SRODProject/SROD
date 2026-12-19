# Impedimentos e limitações UI-12-01
- **BL-01 (bloqueante):** DNS/registry npm indisponível (`EAI_AGAIN`); sem instalação, lockfile, prova de resolução de peers/licenças/CVEs, build, tipos, lint e suíte Vitest. Solução: executar em ambiente com acesso aprovado ao registry, fixar dependências verificadas e reexecutar gates.
- **BL-02 (bloqueante para ensaios locais):** Docker não instalado; sem Supabase/PostgreSQL local e protótipo compatível da pilha completa. Solução: Docker/CLI em estação de desenvolvimento autorizada, ambiente isolado, sem dados reais.
- **BL-03 (bloqueante para integração remota):** sem repositório GitHub ou conta Vercel/Supabase acessível; CI só configurada em YAML, não executada remotamente. Solução: criação/vinculação por responsável de contas/serviços gratuitos autorizados e ambiente isolado.
- **BL-04:** versões do manifesto apenas candidatas; matriz instalada e teste integral pendentes P08. Nenhuma promessa de homologação.
- **P01:** resolvida quanto à vigência em DOC-14 v3.0 §21; histórico preservado; não bloquear esta fundação por divergência editorial histórica.
