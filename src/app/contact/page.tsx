import Chapter from '@/components/story/Chapter';
import Lines, { profileLines } from '@/components/story/Lines';
import Page from '@/components/story/Page';
import Reach from '@/components/story/Reach';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
  title: 'Contact and resume',
  description:
    'Have an idea to take to production? Contact Shahadath Hossen Sajib, full stack engineer in Dhaka, by email, LinkedIn or GitHub.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <Page>
      <Chapter
        as="h1"
        scene
        place="shore"
        command="ping sajib"
        aside={<Lines items={profileLines} />}
        title="Have an idea? Let’s take it to production."
      >
        <Reach />
      </Chapter>
    </Page>
  );
}
