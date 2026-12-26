import { getHealth, healthText } from '@/services/health-service';
import { cn } from '@/lib/utils';

/** A real check of the deployed project, made by this site's server. */
export default async function LiveStatus({ url }: { url: string }) {
  const health = await getHealth(url);
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          health.ok ? 'bg-emerald-400' : 'bg-amber-400',
        )}
      />
      {healthText(health)}
    </span>
  );
}
