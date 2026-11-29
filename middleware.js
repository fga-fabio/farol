// Senha geral do Farol: sem cookie de sessao valido, qualquer pagina redireciona para o login.
// O codigo guarda apenas o hash SHA-256 da senha. Para trocar sem mexer no codigo,
// cadastre FAROL_SENHA nas Environment Variables da Vercel (tem prioridade).
//
// Liberados sem senha: tela de login, logos e /rede/ (PDFs enviados ao cliente pelo WhatsApp).

export const config = {
  matcher: ['/((?!login\\.html|api/login|img/|rede/|favicon).*)'],
};

const HASH_PADRAO = 'f9505a739a8fb8e851942c3f973d4bbb2d4c4743a6b633090abf2f2be035d572';

async function sha256(texto) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto));
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default async function middleware(request) {
  const hashSenha = process.env.FAROL_SENHA ? await sha256(process.env.FAROL_SENHA) : HASH_PADRAO;
  const esperado = await sha256(hashSenha + '|farol-v2');
  const m = (request.headers.get('cookie') || '').match(/(?:^|;\s*)farol_auth=([a-f0-9]{64})/);

  if (m && m[1] === esperado) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/')) {
    return new Response(JSON.stringify({ ok: false }), { status: 401, headers: { 'content-type': 'application/json' } });
  }
  const login = new URL('/login.html', url);
  if (url.pathname !== '/' && url.pathname !== '/index.html') login.searchParams.set('voltar', url.pathname);
  return Response.redirect(login, 302);
}
