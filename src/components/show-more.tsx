/**
 * Native disclosure for folded list items: keyboard accessible without script, and the folded
 * content stays in the markup for search, print and the guide.
 */
export function ShowMore({ count, label, className = '', children }: { count: number; label?: string; className?: string; children: React.ReactNode }) {
  return <details className={`group ${className}`}>
    <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md py-1 text-[13px] font-medium text-accent-text hover:underline [&::-webkit-details-marker]:hidden">
      <span className="group-open:hidden">{label ?? `Show ${count} more`}</span><span className="hidden group-open:inline">Show less</span>
      <span aria-hidden="true" className="transition group-open:rotate-180">↓</span>
    </summary>
    {children}
  </details>;
}
