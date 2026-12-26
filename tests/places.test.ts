import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { PLACES, placeFor } from '../src/constant/places';

test('each page has its place', () => {
  assert.equal(placeFor('/'), 'valley');
  assert.equal(placeFor('/work/adda'), 'falls');
  assert.equal(placeFor('/contact'), 'shore');
  assert.equal(placeFor('/nope'), 'valley');
});

test('every place has its video and still image', () => {
  for (const { video, still } of Object.values(PLACES)) {
    assert.ok(existsSync(`public${video}`), video);
    assert.ok(existsSync(`public${still}`), still);
  }
});
