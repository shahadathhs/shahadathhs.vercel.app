import type { ReactNode } from 'react';

/** Names and what they mean, one per line. */
export default function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="lines">
      {items.map(([name, value]) => (
        <div
          key={name}
          className="grid gap-1 md:grid-cols-[14rem_1fr] md:gap-8 lg:grid-cols-[9rem_1fr] lg:gap-6"
        >
          <dt className="font-bold text-white">{name}</dt>
          <dd className="text-white/85">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
