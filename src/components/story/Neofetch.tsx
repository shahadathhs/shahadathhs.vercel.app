import { NEOFETCH_ART, neofetchStats } from '@/lib/portfolio-shell';

export function Penguin() {
  return (
    <pre
      aria-hidden
      className="text-lg leading-tight font-bold text-white md:text-2xl md:leading-tight"
    >
      {NEOFETCH_ART}
    </pre>
  );
}

/** What the terminal prints about Sajib, shown beside the introduction. */
export default function Neofetch() {
  return (
    <div className="flex flex-col gap-8">
      <Penguin />
      <dl className="flex flex-col gap-2">
        {neofetchStats().map(({ key, value }) => (
          <div key={key} className="grid grid-cols-[6.5rem_1fr] gap-4">
            <dt className="font-bold text-white">{key}</dt>
            <dd className="min-w-0 text-white/85">
              {value.startsWith('https://') ? (
                <a
                  href={value}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  {value.replace('https://github.com/', '')}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
