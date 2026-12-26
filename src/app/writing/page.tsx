import PageHeader from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { pageMetadata } from '@/lib/metadata';
import { getMediumPosts } from '@/services/medium-service';

const MEDIUM_URL = 'https://medium.com/@shahadathhs';

const intro =
  'Articles on backend engineering, deployment and AI, published on Medium.';

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: 'Writing',
  description: intro,
  path: '/writing',
});

const formatDate = (pubDate: string) => {
  const date = new Date(pubDate);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
};

export default async function WritingPage() {
  const posts = await getMediumPosts();
  return (
    <div className="page pb-28">
      <PageHeader title="Writing" intro={intro} />
      <ul>
        {posts.map(({ title, link, pubDate, contentSnippet }) => (
          <li
            key={link}
            className="group relative grid gap-3 border-t py-10 md:grid-cols-[1fr_4fr] md:gap-12"
          >
            <p className="font-mono text-sm text-muted-foreground md:pt-2">
              {formatDate(pubDate)}
            </p>
            <div className="max-w-[65ch]">
              <h2 className="text-2xl leading-snug sm:text-3xl sm:leading-snug">
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="decoration-primary decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
                >
                  {title}
                </a>
              </h2>
              <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
                {contentSnippet}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className={posts.length ? 'border-t pt-12' : ''}>
        <Button asChild size="lg" variant="outline">
          <a href={MEDIUM_URL} target="_blank" rel="noreferrer">
            {posts.length
              ? 'All articles on Medium'
              : 'Read my articles on Medium'}
          </a>
        </Button>
      </div>
    </div>
  );
}
