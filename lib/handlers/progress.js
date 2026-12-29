import { kv } from '@vercel/kv';
import { applyCors, clientIp, makeRateLimiter } from '../http.js';
import { userFromToken, extractBearerToken } from '../users.js';
import { PRACTICE } from '../content.js';

// Attempts + progress. Server-side scoring for listening/reading practice:
// client sends chosen option indexes, server compares with stored answers.
const rateLimited = makeRateLimiter(60, 60 * 1000);
const keyFor = (email) => `ig2:attempts:${email}`;

let testStore = null;
export function setProgressStore(store) { testStore = store; }

async function loadAttempts(email) {
  if (testStore) return testStore.get(email) || [];
  try { return (await kv.get(keyFor(email))) || []; } catch { return []; }
}
async function saveAttempts(email, attempts) {
  if (testStore) { testStore.set(email, attempts); return; }
  await kv.set(keyFor(email), attempts.slice(-200));
}

export function scorePractice(module, itemId, answers) {
  const item = (PRACTICE[module] || []).find((i) => i.id === itemId);
  if (!item || !item.questions) return null;
  let correct = 0;
  const detail = item.questions.map((q, i) => {
    const ok = answers[i] === q.answer;
    if (ok) correct += 1;
    return { correct: ok, answer: q.answer };
  });
  const band = Math.round((3 + (correct / item.questions.length) * 6) * 2) / 2;
  return { correct, total: item.questions.length, band, detail };
}

export default async function progressHandler(req, res) {
  applyCors(req, res, 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (rateLimited(clientIp(req))) return res.status(429).json({ error: 'too many requests' });
  const user = await userFromToken(extractBearerToken(req));
  if (!user) return res.status(401).json({ error: 'login required' });

  if (req.method === 'GET') {
    const attempts = await loadAttempts(user.email);
    const byModule = {};
    for (const a of attempts) {
      if (!byModule[a.module]) byModule[a.module] = [];
      byModule[a.module].push(a);
    }
    const summary = {};
    for (const [mod, list] of Object.entries(byModule)) {
      const bands = list.map((a) => a.band).filter((b) => typeof b === 'number');
      summary[mod] = {
        attempts: list.length,
        latestBand: bands.length ? bands[bands.length - 1] : null,
        bestBand: bands.length ? Math.max(...bands) : null,
      };
    }
    return res.status(200).json({ attempts: attempts.slice(-50).reverse(), summary });
  }

  if (req.method === 'POST') {
    const { module, itemId, answers, band, kind } = req.body || {};
    if (!module || !itemId) return res.status(400).json({ error: 'module and itemId required' });
    let result = null;
    let finalBand = typeof band === 'number' ? band : null;
    if (Array.isArray(answers)) {
      result = scorePractice(module, itemId, answers);
      if (result) finalBand = result.band;
    }
    const attempt = {
      id: Date.now().toString(36),
      module, itemId, kind: kind || 'practice',
      band: finalBand,
      correct: result ? result.correct : null,
      total: result ? result.total : null,
      at: new Date().toISOString(),
    };
    const attempts = await loadAttempts(user.email);
    attempts.push(attempt);
    await saveAttempts(user.email, attempts);
    return res.status(200).json({ ok: true, attempt, result });
  }

  return res.status(405).json({ error: 'method not allowed' });
}
