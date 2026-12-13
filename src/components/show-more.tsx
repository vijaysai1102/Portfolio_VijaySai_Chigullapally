'use client';
import { useId, useRef, useState } from 'react';

/**
 * Folds extra list items behind a toggle that sits after them, so "Show less" ends the expanded list rather
 * than splitting it (a native <details> always puts its summary first). The folded content stays in the
 * server-rendered markup for search engines, and the guide reads the same content from data.
 */
export function ShowMore({ count, label, className = '', children }: { count: number; label?: string; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const regionId = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  function flip() {
    setOpen(!open);
    // Collapsing from the bottom of a long list would otherwise leave the reader scrolled past it.
    if (open) requestAnimationFrame(() => toggle.current?.scrollIntoView({ block: 'nearest' }));
  }
  return <div className={className}>
    <div id={regionId} hidden={!open}>{children}</div>
    <button ref={toggle} type="button" aria-expanded={open} aria-controls={regionId} onClick={flip}
      className="mt-1 inline-flex cursor-pointer items-center gap-1.5 rounded-md py-1 text-[13px] font-medium text-accent-text hover:underline">
      {open ? 'Show less' : label ?? `Show ${count} more`}
      <span aria-hidden="true" className={`transition ${open ? 'rotate-180' : ''}`}>↓</span>
    </button>
  </div>;
}
