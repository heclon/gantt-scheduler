import test from 'node:test';
import assert from 'node:assert/strict';
import { earliestFinish } from '../src/schedule.ts';

test('finish follows the longest chain', () => {
  const plan = earliestFinish([
    { id: 'c', duration: 1, after: ['a', 'b'] },
    { id: 'a', duration: 3 },
    { id: 'b', duration: 5 },
  ]);
  assert.equal(plan.get('c'), 6);
});

test('cycles are rejected', () => {
  assert.throws(() => earliestFinish([{ id: 'a', duration: 1, after: ['a'] }]), /cycle/);
});
