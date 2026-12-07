import { homeHighlights } from '@/content/portfolio';
import { StatTicker } from './stat-ticker';

export function Stats() {
  return <section aria-label="Highlights" className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-soft sm:grid-cols-2 lg:grid-cols-4">
    {homeHighlights.map(stat => <div key={stat.label} className="border-border p-6 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0">
      <p className="m-0 text-[34px] font-semibold leading-none tracking-[-0.03em] text-fg"><StatTicker value={stat.value} decimals={stat.decimals} suffix={stat.suffix ?? ''} /></p>
      <p className="m-0 mt-2.5 text-[14px] leading-snug text-fg">{stat.label}</p>
      <p className="m-0 mt-1 font-mono text-[11.5px] leading-snug text-faint">{stat.source}</p>
    </div>)}
  </section>;
}
