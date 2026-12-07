import { StatTicker } from './stat-ticker';

const STATS = [
  { value: 6.3, decimals: 1, suffix: '×', label: 'higher paid-message conversion', source: 'NovaChat · Human Review vs AI-only' },
  { value: 2.9, decimals: 1, suffix: 'M', label: 'AI-written messages delivered', source: 'NovaChat · Mass Messages' },
  { value: 98.2, decimals: 1, suffix: '%', label: 'recall on chest X-rays', source: 'PneumoNet · ResNet50' },
  { value: 4.0, decimals: 1, label: 'GPA, MS Computer Science', source: 'University of North Texas' },
] as const;

export function Stats() {
  return <section aria-label="Highlights" className="grid grid-cols-1 overflow-hidden rounded-2xl border border-border bg-surface shadow-soft sm:grid-cols-2 lg:grid-cols-4">
    {STATS.map(stat => <div key={stat.label} className="border-border p-6 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-l lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0">
      <p className="m-0 text-[34px] font-semibold leading-none tracking-[-0.03em] text-fg"><StatTicker value={stat.value} decimals={'decimals' in stat ? stat.decimals : 0} suffix={'suffix' in stat ? stat.suffix : ''} /></p>
      <p className="m-0 mt-2.5 text-[14px] leading-snug text-fg">{stat.label}</p>
      <p className="m-0 mt-1 font-mono text-[11.5px] leading-snug text-faint">{stat.source}</p>
    </div>)}
  </section>;
}
