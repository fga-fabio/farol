# Farol - instruções do projeto

## Rotina de publicação (definida pelo responsável do projeto)

- Toda melhoria é feita e salva na branch `desenvolvimento` (commit + push para `origin/desenvolvimento`).
  Isso guarda o trabalho no GitHub, mas NÃO publica no site.
- A branch `main` é a produção: a Vercel publica automaticamente tudo o que entra nela.
- Só publicar quando o responsável disser **"atualizar"**. Nesse momento:
  0. Atualizar o selo de versão das páginas alteradas (ex.: `VERSAO` em `public/vencimento.html`:
     número da versão + data e hora de Brasília da publicação) e commitar na `desenvolvimento`.
  1. `git checkout main && git merge --ff-only desenvolvimento` (ou merge normal se necessário)
  2. `git push origin main`
  3. Voltar para `desenvolvimento` e confirmar o deploy (status do commit no GitHub e teste no site).
- Nunca fazer push direto na `main` fora desse comando.
- Ao final de cada melhoria, informar que ela está salva e aguardando o "atualizar".

## Estrutura
- `public/` páginas estáticas (portal, carências, calculadora, treinamento, login)
- `public/links.js` cadastro de links do portal
- `public/carencias.js` prazos de carência
- `api/` funções da Vercel (login geral e área de Gestão)
- `middleware.js` senha geral do portal
