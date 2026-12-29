import test from 'node:test';
import assert from 'node:assert';
import { scorePractice } from '../lib/handlers/progress.js';

test('server-side scoring: all correct = band 9', () => {
  const r = scorePractice('reading', 'read-1', [1, 0, 0, 2, 0]);
  assert.equal(r.correct, 5);
  assert.equal(r.band, 9);
});
test('server-side scoring: all wrong = band 3', () => {
  const r = scorePractice('reading', 'read-1', [0, 1, 1, 0, 1]);
  assert.equal(r.correct, 0);
  assert.equal(r.band, 3);
});
test('unknown item returns null', () => {
  assert.equal(scorePractice('reading', 'nope', []), null);
});
