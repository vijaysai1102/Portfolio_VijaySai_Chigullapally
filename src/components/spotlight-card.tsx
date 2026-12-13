'use client';
import Link from 'next/link';

/**
 * Card with a pointer-following accent glow (magic-card pattern); the glow is decorative only.
 * The primary link is a full-card overlay rather than a wrapper, so a card can also hold its own
 * secondary links (raise them with `relative z-[2]`) without nesting anchors.
 */
export function SpotlightCard({ href, label, id, roles, className = '', children }: { href: string; label: string; id?: string; roles?: readonly string[]; className?: string; children: React.ReactNode }) {
  return <div id={id} data-roles={roles?.join(' ')}
    onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
      event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
    }}
    className={`group relative flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-soft transition-[border-color,transform] duration-300 hover:border-border-strong focus-within:border-border-strong target:ring-2 target:ring-accent-text before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(420px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),var(--accent-soft),transparent_45%)] before:opacity-0 before:transition-opacity hover:before:opacity-100 ${className}`}>
    <Link href={href} aria-label={label} className="absolute inset-0 z-[1] rounded-2xl focus-visible:outline-offset-[-3px]" />
    {children}
  </div>;
}
