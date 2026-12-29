import { applyCors, clientIp, makeRateLimiter } from '../http.js';
import { userFromToken, extractBearerToken, bumpFreeUsage, isPaid, FREE_LIMITS } from '../users.js';

// AI feedback for Writing + Speaking chat with Maria.
// Uses GROQ_API_KEY from Vercel env (added by Hasan himself — never in chat).
const rateLimited = makeRateLimiter(30, 60 * 1000);

async function groqChat(messages, maxTokens = 900) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: 'openai/gpt-oss-120b', messages, max_tokens: maxTokens, temperature: 0.6, reasoning_effort: 'low' }),
  });
  if (!r.ok) throw new Error('ai upstream ' + r.status);
  const data = await r.json();
  return data.choices?.[0]?.message?.content || '';
}

export default async function aiHandler(req, res) {
  applyCors(req, res, 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'method not allowed' });
  if (rateLimited(clientIp(req))) return res.status(429).json({ error: 'too many requests' });
  const user = await userFromToken(extractBearerToken(req));
  if (!user) return res.status(401).json({ error: 'login required' });
  if (!process.env.GROQ_API_KEY) {
    return res.status(503).json({ error: 'AI এখনো চালু হয়নি — admin GROQ_API_KEY যোগ করলে চালু হবে।' });
  }

  const { action, task, essay, history, message } = req.body || {};
  try {
    if (action === 'writing') {
      if (!isPaid(user) && (user.freeUsage?.writingCheck || 0) >= FREE_LIMITS.writingCheck) {
        return res.status(403).json({ error: 'Free Writing check শেষ — আরো check-এর জন্য প্ল্যান কিনুন।', upgrade: true });
      }
      if (!essay || essay.trim().length < 80) return res.status(400).json({ error: 'আরেকটু লম্বা করে লেখো (কমপক্ষে ৮০ অক্ষর)।' });
      const text = await groqChat([
        { role: 'system', content: 'You are an IELTS Writing examiner. Assess the essay honestly. Reply in this exact format:\nBand: X.X\nTask Response: ...\nCoherence: ...\nVocabulary: ...\nGrammar: ...\nTop 3 fixes (Bangla explanation): 1... 2... 3...\nNever invent a higher band than deserved.' },
        { role: 'user', content: `Task: ${task || 'IELTS Writing Task 2'}\n\nEssay:\n${String(essay).slice(0, 6000)}` },
      ]);
      if (!isPaid(user)) await bumpFreeUsage(user.email, 'writingCheck');
      const m = /Band:\s*([0-9](?:\.[05])?)/.exec(text || '');
      return res.status(200).json({ ok: true, feedback: text, band: m ? Number(m[1]) : null });
    }
    if (action === 'speaking') {
      if (!isPaid(user) && (user.freeUsage?.speakingCheck || 0) >= FREE_LIMITS.speakingCheck) {
        return res.status(403).json({ error: 'Free speaking practice শেষ — Maria-র সাথে আরো কথা বলতে প্ল্যান কিনুন।', upgrade: true });
      }
      const msgs = [
        { role: 'system', content: `You are Maria, a friendly IELTS Speaking examiner and tutor for Bangladeshi students. This is a LIVE spoken conversation: the student speaks, you reply like a real examiner.
For EVERY student answer, reply in exactly this format:
✅ Good: (one short praise for what was correct)
✏️ Correction: (list each grammar/vocabulary mistake as: "wrong part" → "correct part" with a 3-5 word Bangla reason; if no mistake write "No mistakes — great!")
💬 Better: (rewrite the student's answer in natural band 7 English, 1-2 sentences)
❓ Next: (ask the next IELTS question, moving Part 1 → Part 2 → Part 3 gradually)
Keep the whole reply short enough to speak aloud in ~20 seconds. Never give a generic/default reply — always react to the student's exact words. If the transcript looks garbled, guess the intended meaning and respond to that.` },
        ...(Array.isArray(history) ? history.slice(-12) : []),
        { role: 'user', content: String(message || 'Hello, let us start.').slice(0, 1500) },
      ];
      let text = await groqChat(msgs, 1500);
      if (!text || !text.trim()) text = await groqChat(msgs, 2000);
      if (!isPaid(user)) await bumpFreeUsage(user.email, 'speakingCheck');
      return res.status(200).json({ ok: true, reply: text });
    }
    return res.status(400).json({ error: 'unknown action' });
  } catch (e) {
    return res.status(502).json({ error: 'AI service সমস্যা করছে, একটু পরে আবার চেষ্টা করো।' });
  }
}
