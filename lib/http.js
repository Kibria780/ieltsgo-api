// Shared HTTP helpers: CORS + per-IP rate limiting.
const ALLOWED_ORIGINS = [
  'https://kibria780.github.io',
  'http://localhost',
  'http://127.0.0.1',
];

export function isAllowedCaller(req) {
  const origin = req.headers.origin || '';
  const host = req.headers.host || '';
  if (host && origin.startsWith('https://' + host)) return true;
  return ALLOWED_ORIGINS.some((o) => origin.startsWith(o));
}

export function applyCors(req, res, methods = 'POST, OPTIONS') {
  const origin = req.headers.origin || '';
  res.setHeader(
    'Access-Control-Allow-Origin',
    isAllowedCaller(req) ? origin : ALLOWED_ORIGINS[0]
  );
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', methods);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

export function clientIp(req) {
  return (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
}

export function makeRateLimiter(limit, windowMs) {
  const hits = new Map();
  return (ip) => {
    const now = Date.now();
    const e = hits.get(ip);
    if (!e || now > e.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return false;
    }
    e.count += 1;
    return e.count > limit;
  };
}

export function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return { ok: true, body: req.body };
  if (typeof req.body === 'string') {
    try {
      return { ok: true, body: JSON.parse(req.body) };
    } catch {
      return { ok: false };
    }
  }
  return { ok: true, body: {} };
}
