import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import nextConfig from '../next.config';
import { SITE_URL, absoluteUrl } from '../src/constant/site';

test('site address', () => {
  assert.equal(SITE_URL, 'https://shahadathhs.bd');
  assert.equal(absoluteUrl('/work'), 'https://shahadathhs.bd/work');
  assert.equal(absoluteUrl('/'), 'https://shahadathhs.bd');
});

test('the old address redirects permanently, path kept', async () => {
  const [rule] = await nextConfig.redirects!();
  assert.deepEqual(rule.has, [
    { type: 'host', value: 'shahadathhs.vercel.app' },
  ]);
  assert.equal(rule.source, '/:path*');
  assert.equal(rule.destination, 'https://shahadathhs.bd/:path*');
  assert.equal('permanent' in rule && rule.permanent, true);
});

test('the old address is not hardcoded anywhere in src', () => {
  const hits = execSync('grep -rl "shahadathhs.vercel.app" src || true');
  assert.equal(hits.toString(), '');
});
