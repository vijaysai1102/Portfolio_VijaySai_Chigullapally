'use client';
import Link from 'next/link';

/** Card link with a pointer-following accent glow (magic-card pattern); the glow is decorative only. */
export function SpotlightCard({ href, id, roles, className = '', children }: { href: string; id?: string; roles?: readonly string[]; className?: string; children: React.ReactNode }) {
  return <Link id={id} href={href} data-roles={roles?.join(' ')}
    onPointerMove={event => {
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
      event.currentTarget.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
    }}
    className={`group relative flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 no-underline shadow-soft transition-[border-color,transform] duration-300 hover:border-border-strong target:ring-2 target:ring-accent-text before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(420px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),var(--accent-soft),transparent_45%)] before:opacity-0 before:transition-opacity hover:before:opacity-100 ${className}`}>
    {children}
  </Link>;
}
