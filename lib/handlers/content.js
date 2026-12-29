import { applyCors } from '../http.js';
import { MODULES, PRACTICE, MOCK_TESTS, MATERIALS } from '../content.js';

// Public course content. Answers stay server-side for scored practice:
// questions are sent without the answer index; scoring happens in /api/progress.
function stripAnswers(item) {
  if (!item.questions) return item;
  return { ...item, questions: item.questions.map(({ answer, ...q }) => q) };
}

export default async function contentHandler(req, res) {
  applyCors(req, res, 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'method not allowed' });
  const practice = {};
  for (const [mod, items] of Object.entries(PRACTICE)) practice[mod] = items.map(stripAnswers);
  return res.status(200).json({ modules: MODULES, practice, mockTests: MOCK_TESTS, materials: MATERIALS });
}
