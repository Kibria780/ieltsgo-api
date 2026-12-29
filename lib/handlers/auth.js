// Auth endpoint — NEW IELTS Go platform.
//   POST /api/auth {action:'register', name, email, password}
//   POST /api/auth {action:'login', email, password}
//   POST /api/auth {action:'google', idToken}
//   POST /api/auth {action:'me'}     + Authorization: Bearer <token>
//   POST /api/auth {action:'logout'} + Authorization: Bearer <token>
import {
  registerUser,
  loginUser,
  googleLogin,
  userFromToken,
  logoutToken,
  extractBearerToken,
} from '../users.js';
import { applyCors, clientIp, makeRateLimiter, readJsonBody } from '../http.js';

const rateLimited = makeRateLimiter(20, 60 * 1000);

export default async function handler(req, res) {
  applyCors(req, res, 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (rateLimited(clientIp(req)))
    return res.status(429).json({ ok: false, reason: 'rate_limited' });
  const parsed = readJsonBody(req);
  if (!parsed.ok) return res.status(400).json({ ok: false, reason: 'invalid_json' });
  const body = parsed.body || {};

  if (body.action === 'register') {
    const r = await registerUser(body);
    if (!r.ok)
      return res.status(r.reason === 'email_taken' ? 409 : 400)
        .json({ ok: false, reason: r.reason });
    return res.status(200).json({ ok: true, user: r.user, token: r.token });
  }
  if (body.action === 'login') {
    const r = await loginUser(body);
    if (!r.ok) return res.status(401).json({ ok: false, reason: r.reason });
    return res.status(200).json({ ok: true, user: r.user, token: r.token });
  }
  if (body.action === 'google') {
    const r = await googleLogin(body.idToken);
    if (!r.ok) return res.status(401).json({ ok: false, reason: r.reason });
    return res.status(200).json({ ok: true, user: r.user, token: r.token });
  }
  if (body.action === 'me') {
    const user = await userFromToken(extractBearerToken(req));
    if (!user) return res.status(401).json({ ok: false, reason: 'not_logged_in' });
    return res.status(200).json({ ok: true, user });
  }
  if (body.action === 'logout') {
    await logoutToken(extractBearerToken(req));
    return res.status(200).json({ ok: true });
  }
  return res.status(400).json({ ok: false, reason: 'unknown_action' });
}
