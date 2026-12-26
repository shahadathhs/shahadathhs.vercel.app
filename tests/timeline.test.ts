import test from 'node:test';
import assert from 'node:assert/strict';
import { scrollProgress, stackPose } from '../src/components/scene/timeline';

test('start, open and end poses', () => {
  assert.deepEqual(stackPose(0), {
    open: 0,
    turn: 0,
    leave: 0,
    labels: 0,
    heroOut: 0,
    workIn: 0,
  });
  const mid = stackPose(0.5);
  assert.equal(mid.open, 1);
  assert.equal(mid.labels, 1);
  assert.equal(mid.turn, 0);
  assert.deepEqual(stackPose(1), {
    open: 1,
    turn: 1,
    leave: 1,
    labels: 0,
    heroOut: 1,
    workIn: 1,
  });
});

test('the two texts are never both readable', () => {
  for (let p = 0; p <= 1; p += 0.01) {
    const { heroOut, workIn } = stackPose(p);
    assert.ok(Math.min(1 - heroOut, workIn) < 0.25, `overlap at ${p}`);
  }
});

test('progress is clamped and safe', () => {
  assert.equal(scrollProgress(100, 2160, 800), 0);
  assert.equal(scrollProgress(-680, 2160, 800), 0.5);
  assert.equal(scrollProgress(-9999, 2160, 800), 1);
  assert.equal(scrollProgress(0, 800, 800), 0);
});
