import Link from 'next/link';
import { profile } from '@/content/portfolio';

export function Footer() {
  return <footer className="mx-auto flex w-[min(1180px,calc(100%-40px))] flex-col gap-4 border-t border-border py-8 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-3">
      <Link className="text-[15px] font-semibold text-fg no-underline" href="/#home" aria-label="Vijay — return home">vijay<span className="text-accent-text">.</span></Link>
      <span>© {new Date().getFullYear()} {profile.name}</span>
    </div>
    <div className="flex items-center gap-5">
      <a className="text-muted no-underline hover:text-fg" href={profile.linkedin}>LinkedIn ↗</a>
      <a className="text-muted no-underline hover:text-fg" href={profile.github}>GitHub ↗</a>
      <span className="font-mono text-[11.5px]">Next.js · grounded AI guide</span>
    </div>
  </footer>;
}
