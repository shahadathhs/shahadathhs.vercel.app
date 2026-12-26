import test from 'node:test';
import assert from 'node:assert/strict';
import { getMediumPosts } from '../src/services/medium-service';

const reply = (body: string, status = 200) =>
  (async () => new Response(body, { status })) as unknown as typeof fetch;
const item = (n: number) =>
  `<item><title><![CDATA[Post ${n}]]></title><link>https://medium.com/p/${n}?source=rss</link><pubDate>Tue, 01 Dec 2026 10:00:00 GMT</pubDate></item>`;

test('reads posts, newest ten, tracking removed', async () => {
  const posts = await getMediumPosts(
    reply(Array.from({ length: 12 }, (_, i) => item(i + 1)).join('')),
  );
  assert.equal(posts.length, 10);
  assert.equal(posts[0].link, 'https://medium.com/p/1');
});

test('every failure gives an empty list', async () => {
  assert.deepEqual(await getMediumPosts(reply('nope', 500)), []);
  assert.deepEqual(await getMediumPosts(reply('<html>blocked</html>')), []);
  const down = (async () => {
    throw new Error('offline');
  }) as unknown as typeof fetch;
  assert.deepEqual(await getMediumPosts(down), []);
});

test('posts that are not https links are dropped', async () => {
  const bad = item(1).replace('https://medium.com/p/1', 'javascript:alert(1)');
  assert.deepEqual(await getMediumPosts(reply(bad)), []);
});

test('excerpts read as plain text and end on a whole word', async () => {
  const body = `<p>Tom &amp; <b>Jerry</b>, he&#8217;s ${'servers '.repeat(60)}</p>`;
  const post = item(1).replace(
    '</item>',
    `<content:encoded><![CDATA[${body}]]></content:encoded></item>`,
  );
  const [{ contentSnippet }] = await getMediumPosts(reply(post));
  assert.match(contentSnippet, /^Tom & Jerry, he’s servers/);
  assert.match(contentSnippet, /servers…$/);
  assert.ok(contentSnippet.length <= 351);
});
