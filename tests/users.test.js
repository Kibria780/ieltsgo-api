// NEW platform account tests: email auth + Google login (mocked verify).
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  setUserStore,
  memoryUserStore,
  registerUser,
  loginUser,
  googleLogin,
  userFromToken,
  logoutToken,
} from '../lib/users.js';

beforeEach(() => setUserStore(memoryUserStore()));

test('register + login + session + logout', async () => {
  const r = await registerUser({ name: 'Rahim', email: 'r@x.com', password: 'pass1234' });
  assert.equal(r.ok, true);
  assert.equal(r.user.plan, 'free');
  assert.equal((await userFromToken(r.token)).email, 'r@x.com');
  await logoutToken(r.token);
  assert.equal(await userFromToken(r.token), null);
  assert.equal((await loginUser({ email: 'r@x.com', password: 'pass1234' })).ok, true);
  assert.equal((await loginUser({ email: 'r@x.com', password: 'wrong123' })).reason, 'bad_credentials');
});

test('duplicate / weak / invalid rejected', async () => {
  await registerUser({ email: 'a@b.com', password: 'pass1234' });
  assert.equal((await registerUser({ email: 'a@b.com', password: 'pass1234' })).reason, 'email_taken');
  assert.equal((await registerUser({ email: 'bad', password: 'pass1234' })).reason, 'invalid_email');
  assert.equal((await registerUser({ email: 'c@d.com', password: '123' })).reason, 'weak_password');
});

test('google login creates account, then reuses it', async () => {
  const verify = async () => ({ email: 'g@gmail.com', name: 'G User', picture: 'p.jpg', sub: 'sub-1' });
  const r1 = await googleLogin('token', verify);
  assert.equal(r1.ok, true);
  assert.equal(r1.user.provider, 'google');
  assert.equal(r1.user.picture, 'p.jpg');
  const r2 = await googleLogin('token', verify);
  assert.equal(r2.user.id, r1.user.id);
  assert.equal((await userFromToken(r2.token)).email, 'g@gmail.com');
});

test('google login links to existing email account', async () => {
  await registerUser({ name: 'Mix', email: 'mix@gmail.com', password: 'pass1234' });
  const verify = async () => ({ email: 'mix@gmail.com', name: 'Mix', picture: null, sub: 'sub-9' });
  const r = await googleLogin('token', verify);
  assert.equal(r.ok, true);
  // password login still works after linking
  assert.equal((await loginUser({ email: 'mix@gmail.com', password: 'pass1234' })).ok, true);
});

test('google login rejects invalid token', async () => {
  const verify = async () => null;
  assert.equal((await googleLogin('bad', verify)).reason, 'invalid_google_token');
  assert.equal((await googleLogin('', verify)).reason, 'missing_token');
});
