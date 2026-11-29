import crypto from 'node:crypto';

const DOZE_HORAS = 60 * 60 * 12;

function sha256(texto) {
  return crypto.createHash('sha256').update(texto).digest('hex');
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  const senhaCorreta = process.env.FAROL_SENHA;
  if (!senhaCorreta) {
    res.setHeader('Location', '/login.html?erro=config');
    return res.status(303).end();
  }

  const informada = String((req.body && req.body.senha) || '');
  const a = Buffer.from(sha256(informada));
  const b = Buffer.from(sha256(senhaCorreta));

  if (!crypto.timingSafeEqual(a, b)) {
    res.setHeader('Location', '/login.html?erro=senha');
    return res.status(303).end();
  }

  const token = sha256(senhaCorreta + '|farol-v1');
  res.setHeader(
    'Set-Cookie',
    `farol_auth=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DOZE_HORAS}`
  );
  res.setHeader('Location', '/');
  return res.status(303).end();
}
