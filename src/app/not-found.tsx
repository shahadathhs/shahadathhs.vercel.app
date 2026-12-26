import Link from 'next/link';
import Chapter from '@/components/story/Chapter';
import { Penguin } from '@/components/story/Neofetch';
import Page from '@/components/story/Page';

export default function NotFound() {
  return (
    <Page>
      <Chapter
        as="h1"
        scene
        aside={<Penguin />}
        command="cd ./this-page"
        title="No such file or directory."
      >
        <p className="text">This page does not exist, or it has moved.</p>
        <p>
          <Link href="/" className="button">
            Go home
          </Link>
        </p>
      </Chapter>
    </Page>
  );
}
