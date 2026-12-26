import test from 'node:test';
import assert from 'node:assert/strict';
import { legacyPath } from '../src/lib/legacy-hash';

test('old section links', () => {
  const map = {
    '#about': '/about',
    '#skills': '/about',
    '#github': '/about',
    '#experience': '/experience',
    '#projects': '/work',
    '#blogs': '/writing',
    '#contact': '/contact',
  };
  for (const [hash, path] of Object.entries(map))
    assert.equal(legacyPath(hash), path);
  for (const other of ['', '#', '#hero', '#nope', '#constructor'])
    assert.equal(legacyPath(other), null);
});
