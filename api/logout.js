export default function handler(req, res) {
  res.setHeader('Set-Cookie', [
    'farol_auth=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0',
    'farol_gestao=; Path=/api/gestao; HttpOnly; Secure; SameSite=Strict; Max-Age=0',
  ]);
  res.setHeader('Location', '/login.html');
  return res.status(303).end();
}
