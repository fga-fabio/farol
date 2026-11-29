# Farol

Portal de acesso rápido do time de vendas.

## Acesso
- Senha geral do Farol: validada no servidor (`middleware.js` + `api/login.js`). Sessão de 12 horas.
  Para trocar sem mexer no código, cadastre `FAROL_SENHA` em Vercel > Settings > Environment Variables.
- A pasta `public/rede/` fica liberada sem senha, para o cliente abrir os PDFs enviados pelo WhatsApp.

## Seções
- Sistemas, Rede, Base do Conhecimento e Vídeos: acesso livre.
- Gestão: protegida por senha validada no servidor (os links não ficam no código público).
- Treinamento: página com os 96 slides do treinamento comercial 11/2026, por capítulo, com busca e download do PDF.

## Como atualizar
- Links públicos e vídeos: edite `public/links.js`.
- Links da Gestão: edite a lista no topo de `api/gestao.js`.
- Senha da Gestão: para trocar sem mexer no código, cadastre `GESTAO_SENHA` em
  Vercel > Project > Settings > Environment Variables e publique de novo.
  Trocar a senha encerra as sessões abertas. A sessão da Gestão dura 8 horas.
- Novo treinamento: substitua os arquivos em `public/treinamento/`.
