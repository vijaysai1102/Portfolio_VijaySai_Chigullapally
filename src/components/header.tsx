'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { usePathname } from 'next/navigation';
import { askGuide } from '@/lib/guide-bridge';
import { THEME_STORAGE_KEY, parseTheme, type Theme } from '@/lib/theme';
import { SparkIcon } from './spark-icon';

const NAV_LINKS = [
  { href: '/#experience', label: 'Experience', matchesProjects: false },
  { href: '/#work', label: 'Work', matchesProjects: true },
  { href: '/#about', label: 'About', matchesProjects: false },
  { href: '/#contact', label: 'Contact', matchesProjects: false },
] as const;

/* The <html data-theme> attribute is the single source of truth: the boot script sets it before paint. */
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
const readTheme = (): Theme => parseTheme(document.documentElement.dataset.theme) ?? 'light';
const serverTheme = (): Theme => 'light';

function useTheme() {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, serverTheme);
  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* Storage can be blocked; the toggle still applies for this visit. */ }
  }
  return { theme, toggle };
}

const pill = 'inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-[13.5px] no-underline transition-colors';

/** `resumeHref` is passed in rather than read from content, so the whole portfolio stays out of this client bundle. */
export function Header({ resumeHref }: { resumeHref?: string }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  useEffect(() => {
    const openGuide = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); askGuide(); }
    };
    document.addEventListener('keydown', openGuide);
    return () => document.removeEventListener('keydown', openGuide);
  }, []);
  const links = NAV_LINKS.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
    aria-current={link.matchesProjects && pathname.startsWith('/projects') ? 'page' : undefined}
    className={`${pill} text-muted hover:text-fg aria-[current=page]:bg-surface-2 aria-[current=page]:text-fg`}>{link.label}</Link>);
  // A plain anchor: the route redirects to a PDF, which client-side navigation cannot render.
  const resumeLink = (className: string) => resumeHref && <a href={resumeHref} onClick={() => setOpen(false)} className={`${pill} text-muted hover:text-fg ${className}`}>Résumé</a>;

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav aria-label="Main navigation" className="pointer-events-auto relative flex items-center gap-1 rounded-full border border-border bg-surface/80 p-1.5 shadow-soft backdrop-blur-xl backdrop-saturate-150">
        <Link href="/#home" className={`${pill} font-semibold text-fg`} aria-label="Vijay Sai — home">vijay<span className="-ml-2 text-accent-text">.</span></Link>
        <div className="hidden items-center gap-1 sm:flex">{links}{resumeLink('hidden md:inline-flex')}</div>
        <button ref={menuButton} type="button" className={`${pill} text-muted hover:text-fg sm:hidden`} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <button type="button" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg [&>svg]:max-w-none">
          {theme === 'dark'
            ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            : <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>}
        </button>
        <button type="button" aria-haspopup="dialog" onClick={() => askGuide()} className={`${pill} bg-fg text-bg hover:opacity-90`}>
          <SparkIcon />Ask AI<kbd className="hidden rounded border border-bg/30 px-1.5 font-mono text-[11px] opacity-75 md:inline">⌘K</kbd>
        </button>
        <div id="site-menu" hidden={!open} className="absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl border border-border bg-surface p-2 shadow-soft sm:hidden">
          <div className="flex flex-col">{links}{resumeLink('')}</div>
        </div>
      </nav>
    </header>
  </>;
}
