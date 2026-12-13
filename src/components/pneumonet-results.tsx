const ROWS = [
  { label: 'CNN baseline', width: '74.5%', value: '74–75%', win: false },
  { label: 'ResNet50', width: '92.5%', value: '92–93%', win: true },
  { label: 'Recall', width: '98.2%', value: '98.2%', win: true },
] as const;

/** PneumoNet's published test results as bars: the project's visual on its card and its case study. */
export function PneumoNetResults({ className = '' }: { className?: string }) {
  return <div className={`relative grid gap-2.5 rounded-xl border border-border bg-bg-2 p-4 ${className}`} role="img" aria-label="Test accuracy: CNN baseline 74 to 75 percent, ResNet50 92 to 93 percent, recall 98.2 percent">
    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint">Test results</span>
    {ROWS.map(row => <div key={row.label} aria-hidden="true" className="grid grid-cols-[88px_1fr_52px] items-center gap-2.5 text-[12.5px] text-muted">
      <span>{row.label}</span><span className="h-2 rounded-full bg-border"><span className={`block h-full rounded-full ${row.win ? 'bg-accent-text' : 'bg-faint'}`} style={{ width: row.width }} /></span><b className="text-right font-mono font-medium text-fg">{row.value}</b>
    </div>)}
  </div>;
}
