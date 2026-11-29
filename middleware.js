// Protege todo o portal: sem cookie de sessao valido, redireciona para o login.
// A senha fica somente na variavel de ambiente FAROL_SENHA (painel da Vercel).

export const config = {
  matcher: ['/((?!login\\.html|api/login|img/|favicon).*)'],
};

async function sha256(texto) {
  const dados = new TextEncoder().encode(texto);
  const hash = await crypto.subtle.digest('SHA-256', dados);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export default async function middleware(request) {
  const senha = process.env.FAROL_SENHA;
  const url = new URL(request.url);
  const loginUrl = new URL('/login.html', url);

  if (!senha) {
    loginUrl.searchParams.set('erro', 'config');
    return Response.redirect(loginUrl, 302);
  }

  const cookies = request.headers.get('cookie') || '';
  const match = cookies.match(/(?:^|;\s*)farol_auth=([a-f0-9]{64})/);
  const esperado = await sha256(senha + '|farol-v1');

  if (match && match[1] === esperado) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  return Response.redirect(loginUrl, 302);
}
