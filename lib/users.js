// Student accounts for the NEW IELTS Go platform (2026-12-29).
// Completely separate from the legacy ieltsgo-proxy / access-key system.
//
// Login methods:
//   1. Email + password (scrypt hash, never stored plain)
//   2. Google Sign-In: frontend sends Google ID token, backend verifies
//      it with Google (tokeninfo) and checks audience == GOOGLE_CLIENT_ID.
//
// Storage (Vercel KV):
//   user:<email>            -> user record
//   session:<sha256(token)> -> {userEmail, createdAt, expiresAt}
import { kv } from '@vercel/kv';
import { randomBytes, scryptSync, timingSafeEqual, createHash } from 'node:crypto';

const USER_PREFIX = 'ig2:user:';
const SESSION_PREFIX = 'ig2:session:';
export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

let kvUp = null;
async function kvReady() {
  if (kvUp !== null) return kvUp;
  try {
    await kv.ping();
    kvUp = true;
  } catch {
    kvUp = false;
  }
  return kvUp;
}

// Test seam: unit tests inject an in-memory store.
let testStore = null;
export function setUserStore(store) {
  testStore = store;
}
export function memoryUserStore() {
  return { users: new Map(), sessions: new Map() };
}

export function normalizeEmail(s) {
  return typeof s === 'string' ? s.trim().toLowerCase() : '';
}
export function isValidEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) && s.length <= 254;
}

export function hashPassword(password) {
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, 64);
  return `scrypt:${salt.toString('hex')}:${hash.toString('hex')}`;
}
export function verifyPassword(password, stored) {
  if (typeof stored !== 'string') return false;
  const parts = stored.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  try {
    const salt = Buffer.from(parts[1], 'hex');
    const expected = Buffer.from(parts[2], 'hex');
    return timingSafeEqual(scryptSync(password, salt, expected.length), expected);
  } catch {
    return false;
  }
}

const tokenHash = (t) => createHash('sha256').update(t).digest('hex');

async function storeGet(kind, key) {
  if (testStore) return testStore[kind].get(key) ?? null;
  if (!(await kvReady())) return null;
  try {
    return (await kv.get((kind === 'users' ? USER_PREFIX : SESSION_PREFIX) + key)) ?? null;
  } catch {
    return null;
  }
}
async function storeSet(kind, key, value) {
  if (testStore) {
    testStore[kind].set(key, value);
    return true;
  }
  if (!(await kvReady())) return false;
  try {
    await kv.set((kind === 'users' ? USER_PREFIX : SESSION_PREFIX) + key, value);
    return true;
  } catch {
    return false;
  }
}
async function storeDel(kind, key) {
  if (testStore) return testStore[kind].delete(key);
  if (!(await kvReady())) return;
  try {
    await kv.del((kind === 'users' ? USER_PREFIX : SESSION_PREFIX) + key);
  } catch {
    /* best effort */
  }
}

export function publicUser(u) {
  if (!u) return null;
  const planActive = u.plan !== 'free' && (!u.planExpiresAt || u.planExpiresAt > Date.now());
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    picture: u.picture ?? null,
    provider: u.provider ?? 'email',
    plan: planActive ? u.plan : 'free',
    planExpiresAt: u.planExpiresAt ?? null,
    freeUsage: u.freeUsage ?? { fullMock: 0, writingCheck: 0, speakingCheck: 0 },
    createdAt: u.createdAt,
  };
}

export const getUserByEmail = (email) => storeGet('users', normalizeEmail(email));

function newUser({ name, email, passHash = null, provider = 'email', picture = null, googleSub = null }) {
  return {
    id: 'u' + Date.now().toString(36) + randomBytes(4).toString('hex'),
    name: typeof name === 'string' ? name.trim().slice(0, 80) : '',
    email: normalizeEmail(email),
    passHash,
    provider,
    picture,
    googleSub,
    plan: 'free',
    planExpiresAt: null,
    freeUsage: { fullMock: 0, writingCheck: 0, speakingCheck: 0 },
    createdAt: Date.now(),
  };
}

export async function registerUser({ name, email, password }) {
  const em = normalizeEmail(email);
  if (!isValidEmail(em)) return { ok: false, reason: 'invalid_email' };
  if (typeof password !== 'string' || password.length < 6)
    return { ok: false, reason: 'weak_password' };
  if (await getUserByEmail(em)) return { ok: false, reason: 'email_taken' };
  const user = newUser({ name, email: em, passHash: hashPassword(password) });
  if (!(await storeSet('users', em, user))) return { ok: false, reason: 'store_unavailable' };
  const token = await createSession(em);
  if (!token) return { ok: false, reason: 'store_unavailable' };
  return { ok: true, user: publicUser(user), token };
}

export async function loginUser({ email, password }) {
  const user = await getUserByEmail(email);
  if (!user || !user.passHash || typeof password !== 'string' ||
      !verifyPassword(password, user.passHash))
    return { ok: false, reason: 'bad_credentials' };
  const token = await createSession(user.email);
  if (!token) return { ok: false, reason: 'store_unavailable' };
  return { ok: true, user: publicUser(user), token };
}

// Google Sign-In: verify the ID token with Google, then find-or-create
// the account. `verifyFn` is injectable for tests; production uses
// Google's tokeninfo endpoint and checks the audience.
export async function googleLogin(idToken, verifyFn = verifyGoogleIdToken) {
  if (typeof idToken !== 'string' || !idToken)
    return { ok: false, reason: 'missing_token' };
  const profile = await verifyFn(idToken);
  if (!profile) return { ok: false, reason: 'invalid_google_token' };
  const em = normalizeEmail(profile.email);
  let user = await getUserByEmail(em);
  if (!user) {
    user = newUser({
      name: profile.name || '',
      email: em,
      provider: 'google',
      picture: profile.picture || null,
      googleSub: profile.sub || null,
    });
    if (!(await storeSet('users', em, user)))
      return { ok: false, reason: 'store_unavailable' };
  } else if (!user.googleSub && profile.sub) {
    // Link Google to an existing email account (same verified email).
    user = { ...user, googleSub: profile.sub, picture: user.picture || profile.picture || null };
    await storeSet('users', em, user);
  }
  const token = await createSession(em);
  if (!token) return { ok: false, reason: 'store_unavailable' };
  return { ok: true, user: publicUser(user), token };
}

export async function verifyGoogleIdToken(idToken) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return null;
  try {
    const r = await fetch(
      'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken)
    );
    if (!r.ok) return null;
    const p = await r.json();
    if (p.aud !== clientId) return null;
    if (p.email_verified !== 'true' && p.email_verified !== true) return null;
    if (!isValidEmail(normalizeEmail(p.email))) return null;
    return { email: p.email, name: p.name, picture: p.picture, sub: p.sub };
  } catch {
    return null;
  }
}

export async function createSession(email) {
  const token = randomBytes(32).toString('base64url');
  const ok = await storeSet('sessions', tokenHash(token), {
    userEmail: normalizeEmail(email),
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_TTL_MS,
  });
  return ok ? token : null;
}

export async function userFromToken(token) {
  if (typeof token !== 'string' || !token) return null;
  const session = await storeGet('sessions', tokenHash(token));
  if (!session || session.expiresAt < Date.now()) return null;
  const user = await getUserByEmail(session.userEmail);
  return user ? publicUser(user) : null;
}

export async function logoutToken(token) {
  if (typeof token === 'string' && token) await storeDel('sessions', tokenHash(token));
}

export function extractBearerToken(req) {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7).trim() : '';
}

// Free tier (matches/beats competitor free offers): unlimited L/R practice,
// 1 AI Writing check, 30 Maria speaking messages, 1 full mock, free materials.
export const FREE_LIMITS = { writingCheck: 1, speakingCheck: 30, fullMock: 1 };

export async function bumpFreeUsage(email, field) {
  const user = await getUserByEmail(email);
  if (!user) return null;
  user.freeUsage = user.freeUsage ?? { fullMock: 0, writingCheck: 0, speakingCheck: 0 };
  user.freeUsage[field] = (user.freeUsage[field] || 0) + 1;
  await storeSet('users', normalizeEmail(email), user);
  return user.freeUsage;
}

export function isPaid(user) {
  return user && user.plan !== 'free' && (!user.planExpiresAt || user.planExpiresAt > Date.now());
}
