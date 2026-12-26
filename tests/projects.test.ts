import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { projects, getProject, nextProject } from '../src/constant/projects';

test('seven projects in the agreed order', () => {
  assert.deepEqual(
    projects.map((p) => p.slug),
    [
      'khelar-jhuli',
      'adda',
      'systemix',
      'voice-studio',
      'algomind',
      'dropgrid',
      'gulibatto',
    ],
  );
});

test('every image exists and is described', () => {
  for (const p of projects)
    for (const s of [p.cover, ...p.shots]) {
      assert.ok(existsSync(`public${s.src}`), s.src);
      assert.ok(s.alt.length > 10, `${s.src} needs alt text`);
    }
});

test('khelar jhuli makes no claim we cannot back', () => {
  const k = getProject('khelar-jhuli')!;
  const text = JSON.stringify(k);
  assert.equal(k.repo, undefined);
  assert.doesNotMatch(text, /github\.com/);
  assert.doesNotMatch(text, /\d+ (levels|players|users)/i);
  assert.match(k.status, /Not on Google Play yet/);
  assert.equal(k.decisions!.length, 4);
});

test('lookup and next', () => {
  assert.equal(getProject('nope'), undefined);
  assert.equal(nextProject('gulibatto').slug, 'khelar-jhuli');
});
