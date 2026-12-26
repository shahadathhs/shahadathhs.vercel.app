import OldHome from '@/components/home/OldHome';
import { SITE_NAME } from '@/constant/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = {
  ...pageMetadata({
    title: `${SITE_NAME} | Full Stack Engineer`,
    description:
      'Full stack engineer in Dhaka, Bangladesh. I build products, the backends behind them, and the servers they run on.',
    path: '/',
  }),
  title: { absolute: `${SITE_NAME} | Full Stack Engineer` },
};

export default function Home() {
  return <OldHome />;
}
