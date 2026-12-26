import RiseHeading from '@/components/motion/RiseHeading';

type PageHeaderProps = { title: string; intro?: string };

/** Opening of every inner page. Renders the page's only h1. */
export default function PageHeader({ title, intro }: PageHeaderProps) {
  return (
    <header className="max-w-3xl pt-16 pb-12 sm:pt-24 sm:pb-16">
      <RiseHeading
        as="h1"
        text={title}
        className="text-4xl leading-[1.08] sm:text-6xl"
      />
      {intro && (
        <p className="mt-6 text-lg leading-relaxed text-pretty text-muted-foreground sm:text-xl">
          {intro}
        </p>
      )}
    </header>
  );
}
