import test from 'node:test';
import assert from 'node:assert/strict';
import { NAV_ITEMS, isActive } from '../src/constant/navigationLinks';

test('navbar items', () => {
  assert.deepEqual(
    NAV_ITEMS.map((i) => i.href),
    ['/work', '/experience', '/writing', '/about', '/contact'],
  );
});

test('a project page marks Work, and similar names do not', () => {
  assert.equal(isActive('/work/adda', '/work'), true);
  assert.equal(isActive('/work', '/work'), true);
  assert.equal(isActive('/workshop', '/work'), false);
  assert.equal(isActive('/', '/work'), false);
});
