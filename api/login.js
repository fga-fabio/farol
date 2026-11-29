import crypto from 'node:crypto';

const HASH_PADRAO = 'f9505a739a8fb8e851942c3f973d4bbb2d4c4743a6b633090abf2f2be035d572';
const DOZE_HORAS = 60 * 60 * 12;
const sha256 = (t) => crypto.createHash('sha256').update(t).digest('hex');

function destinoSeguro(v) {
  // Aceita apenas caminhos internos do proprio Farol
  return typeof v === 'string' && /^\/[A-Za-z0-9/_.-]*$/.test(v) && !v.startsWith('//') ? v : '/';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  const body = req.body || {};
  const hashSenha = process.env.FAROL_SENHA ? sha256(process.env.FAROL_SENHA) : HASH_PADRAO;
  const a = Buffer.from(sha256(String(body.senha || '')));
  const b = Buffer.from(hashSenha);
  const voltar = destinoSeguro(body.voltar);

  if (!crypto.timingSafeEqual(a, b)) {
    await new Promise((r) => setTimeout(r, 800)); // freia tentativas em sequencia
    res.setHeader('Location', '/login.html?erro=senha' + (voltar !== '/' ? '&voltar=' + encodeURIComponent(voltar) : ''));
    return res.status(303).end();
  }

  res.setHeader('Set-Cookie', `farol_auth=${sha256(hashSenha + '|farol-v2')}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DOZE_HORAS}`);
  res.setHeader('Location', voltar);
  return res.status(303).end();
}
