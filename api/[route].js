// Public API router — one serverless function for all endpoints.
import authHandler from '../lib/handlers/auth.js';
import { applyCors } from '../lib/http.js';

async function healthHandler(req, res) {
  applyCors(req, res, 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  return res.status(200).json({
    ok: true,
    service: 'ieltsgo-api',
    googleConfigured: Boolean(process.env.GOOGLE_CLIENT_ID),
    time: new Date().toISOString(),
  });
}

const ROUTES = { auth: authHandler, health: healthHandler };

function routeFromReq(req) {
  if (typeof req.url === 'string') {
    try {
      const segments = new URL(req.url, 'http://localhost').pathname
        .split('/').filter(Boolean);
      if (segments.length === 2 && segments[0] === 'api') return segments[1];
    } catch { /* fall through */ }
  }
  return typeof req.query?.route === 'string' ? req.query.route : '';
}

export const maxDuration = 30;

export default async function handler(req, res) {
  const routeHandler = ROUTES[routeFromReq(req)];
  if (!routeHandler) return res.status(404).json({ error: 'not found' });
  return routeHandler(req, res);
}
