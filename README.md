# Farol

Portal de acesso rápido aos sistemas do time de vendas.

## Como atualizar os links
Edite somente `public/links.js`. Cada seção tem uma lista de `{ titulo, url, nota }`.

## Senha de acesso
A senha NÃO fica no código. Ela é definida na Vercel:
Project > Settings > Environment Variables > `FAROL_SENHA`.
Ao trocar a senha e fazer novo deploy, todas as sessões abertas expiram automaticamente.
A sessão dura 12 horas.

## Estrutura
- `public/` páginas (portal, login, logos)
- `middleware.js` bloqueia qualquer página sem login válido
- `api/login.js` / `api/logout.js` validação da senha no servidor
