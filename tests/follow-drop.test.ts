import assert from 'node:assert/strict';
import { test } from 'node:test';
import { rowAtDrop } from '../src/components/story/follow-drop';

test('no row is lit before the first one reaches the drop', () => {
  assert.equal(rowAtDrop([500, 700, 900], 400), -1);
});

test('the lit row is the last one that has reached the drop', () => {
  assert.equal(rowAtDrop([400, 600, 800], 400), 0);
  assert.equal(rowAtDrop([100, 300, 500], 400), 1);
});

test('the last row stays lit once all have passed', () => {
  assert.equal(rowAtDrop([-500, -300, -100], 400), 2);
  assert.equal(rowAtDrop([], 400), -1);
});
