// Area de Gestao: senha validada no servidor. Os links abaixo NUNCA vao para o
// navegador sem login valido.
// Senha: o codigo guarda apenas o hash SHA-256. Para trocar sem mexer no codigo,
// cadastre GESTAO_SENHA nas Environment Variables da Vercel (tem prioridade).
import crypto from 'node:crypto';

const LINKS_GESTAO = [
  { titulo: 'Valorize - Painel', url: 'https://account.trindadetecnologia.com.br/login?signin=7fbff4037ae57fd3f3e83e613740a070' },
  { titulo: 'Vendas V60', url: 'https://1drv.ms/x/c/DE91D351988EE672/Ad6Cf2VBNNhBmBZ9ghOXSLI?e=Gzce98', nota: 'Planilha Excel (OneDrive)' },
  { titulo: 'Extrato Comissão', url: 'https://apuracao-comissao.vercel.app' },
  { titulo: 'Livro Contábil', url: 'https://1drv.ms/u/c/de91d351988ee672/IQDDqdncwaNPR75EZrwZLyFJAZIaiz0u9_Ep7NsSspuyGII?e=N01AvJ', nota: 'Arquivo no OneDrive' },
  { titulo: 'Mapa de tarefas', url: 'https://claude.ai/artifact/SfPAqyojXvUP8fsbWbMLma', nota: 'Atualizado nos dias úteis (login do Claude)' },
];

const HASH_PADRAO = '1a0fe4a3950dd2c448259254bfa7dae7da1c28c0865978bd4bbc9a21e0c6a99f';
const OITO_HORAS = 60 * 60 * 8;

const sha256 = (t) => crypto.createHash('sha256').update(t).digest('hex');
const hashSenha = () => (process.env.GESTAO_SENHA ? sha256(process.env.GESTAO_SENHA) : HASH_PADRAO);
const tokenValido = () => sha256(hashSenha() + '|farol-gestao-v1');

function igual(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function lerCookie(req) {
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)farol_gestao=([a-f0-9]{64})/);
  return m ? m[1] : '';
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');

  if (req.method === 'GET') {
    if (igual(lerCookie(req), tokenValido())) return res.status(200).json({ ok: true, links: LINKS_GESTAO });
    return res.status(401).json({ ok: false });
  }

  if (req.method === 'POST') {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const informada = String(body.senha || '');
    if (!igual(sha256(informada), hashSenha())) {
      await new Promise((r) => setTimeout(r, 600)); // freia tentativas em sequencia
      return res.status(401).json({ ok: false });
    }
    res.setHeader('Set-Cookie', `farol_gestao=${tokenValido()}; Path=/api/gestao; HttpOnly; Secure; SameSite=Strict; Max-Age=${OITO_HORAS}`);
    return res.status(200).json({ ok: true, links: LINKS_GESTAO });
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', 'farol_gestao=; Path=/api/gestao; HttpOnly; Secure; SameSite=Strict; Max-Age=0');
    return res.status(200).json({ ok: true });
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).end();
}
