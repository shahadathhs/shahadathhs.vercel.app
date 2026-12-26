import type { ReactNode } from 'react';
import Image from 'next/image';

/** One picture filling its space, at the size the largest plate needs. */
const Picture = ({ src }: { src: string }) => (
  <Image
    src={src}
    alt=""
    fill
    loading="eager"
    sizes="340px"
    className="object-cover object-top"
  />
);

const ADDRESSES = [
  ['khelarjhuli.com', 'game'],
  ['web.khelarjhuli.com', 'website'],
];

/** What is saved for a player, and how long its line is drawn. */
const SAVED = [
  ['account', '55%'],
  ['progress', '90%'],
  ['wallet', '40%'],
  ['streak', '70%'],
];

const DEPLOYED = ['api', 'website', 'admin', 'database'];

const FACES: Record<string, ReactNode> = {
  Caddy: (
    <ul className="flex flex-col gap-[0.8em] pt-[0.4em]">
      {ADDRESSES.map(([address, goesTo]) => (
        <li key={address} className="trace-line">
          <span>{address}</span>
          <span>{goesTo}</span>
        </li>
      ))}
    </ul>
  ),
  'API, website, admin': (
    <div className="relative h-full overflow-hidden rounded-[0.3em]">
      <Picture src="/work/khelar-jhuli/website.jpg" />
    </div>
  ),
  'PostgreSQL, Redis': (
    <ul className="flex flex-col gap-[0.4em] text-[1.35em]">
      {SAVED.map(([what, width]) => (
        <li key={what} className="grid grid-cols-[6em_1fr] items-center">
          {what}
          <span
            className="h-[0.7em] rounded-[0.2em] bg-current opacity-70"
            style={{ width }}
          />
        </li>
      ))}
    </ul>
  ),
  'Ubuntu server': (
    <div className="flex flex-col gap-[0.5em] text-[1.35em]">
      <span>$ deploy</span>
      <ul className="grid grid-cols-2 gap-[0.35em]">
        {DEPLOYED.map((part) => (
          <li key={part}>✓ {part}</li>
        ))}
      </ul>
    </div>
  ),
};

/** What is drawn on one layer: the game itself, or what that layer does. */
export default function TracePlate({
  name,
  cover,
}: {
  name: string;
  cover: string;
}) {
  if (!FACES[name]) return <Picture src={cover} />;
  return (
    <>
      <div className="trace-face">{FACES[name]}</div>
      <span className="text-[1.15em]">{name}</span>
    </>
  );
}
