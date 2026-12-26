import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { healthText, probe } from '../src/services/health-service';

test('reports what the project really answered', async () => {
  const server = createServer((req, res) => {
    res.statusCode = req.url === '/broken' ? 500 : 200;
    res.end();
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const up = await probe(`${base}/`);
  const broken = await probe(`${base}/broken`);
  await new Promise((done) => {
    server.closeAllConnections();
    server.close(done);
  });
  const gone = await probe(`${base}/`);
  assert.equal(up.ok, true);
  assert.equal(up.status, 200);
  assert.equal(broken.ok, false);
  assert.deepEqual([gone.ok, gone.status], [false, null]);
});

test('says it in words', () => {
  assert.equal(
    healthText({ ok: true, status: 200, ms: 143 }),
    'up, 200 in 143 ms',
  );
  assert.equal(healthText({ ok: false, status: 502, ms: 9 }), 'no answer, 502');
  assert.equal(healthText({ ok: false, status: null, ms: 9 }), 'no answer');
});
