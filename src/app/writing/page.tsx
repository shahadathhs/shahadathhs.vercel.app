import Chapter from '@/components/story/Chapter';
import Lines, { profileLines } from '@/components/story/Lines';
import Onward from '@/components/story/Onward';
import Page from '@/components/story/Page';
import Rows from '@/components/story/Rows';
import { pageMetadata } from '@/lib/metadata';
import { getMediumPosts } from '@/services/medium-service';

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: 'Articles on backend engineering',
  description:
    'Articles by Shahadath Hossen Sajib on backend architecture, API design, servers and AI in real products. Published on Medium.',
  path: '/writing',
});

const date = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

export default async function WritingPage() {
  const posts = await getMediumPosts();
  return (
    <Page>
      <Rows
        intro={
          <Chapter
            as="h1"
            command="tail -f thoughts.log"
            title="Notes from past midnight."
          >
            <p className="text">
              {posts.length
                ? 'Long-form notes on backend architecture and API design.'
                : 'Medium is not answering right now, so the articles could not be loaded.'}
            </p>
            <p>
              <a
                href="https://medium.com/@shahadathhs"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Everything on Medium
              </a>
            </p>
          </Chapter>
        }
        as="h2"
        items={posts.map((post) => ({
          id: post.link.split('/').pop()?.split('?')[0] ?? post.link,
          href: post.link,
          title: post.title,
          text: post.contentSnippet,
          image: post.thumbnail || undefined,
          meta: date(post.pubDate),
        }))}
      />
      <Onward
        href="/contact"
        title="Have an idea? Let’s take it to production."
        label="Contact me"
        aside={<Lines items={profileLines} />}
      />
    </Page>
  );
}
