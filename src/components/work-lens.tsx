'use client';
import { useSyncExternalStore } from 'react';
import type { ProjectRole } from '@/content/model';
import { askGuide } from '@/lib/guide-bridge';
import { LENS_PARAM, ROLE_LENSES, parseLens } from '@/lib/role-lens';

const LENS_CHANGE_EVENT = 'portfolio:lens-change';

/* The URL is the source of truth so a recruiter can share /?lens=ml; replaceState avoids a navigation or scroll jump. */
function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  window.addEventListener(LENS_CHANGE_EVENT, onChange);
  return () => { window.removeEventListener('popstate', onChange); window.removeEventListener(LENS_CHANGE_EVENT, onChange); };
}
const readLens = () => parseLens(new URLSearchParams(window.location.search).get(LENS_PARAM)) ?? null;
const serverLens = () => null;

function setLens(lens: ProjectRole | null) {
  const url = new URL(window.location.href);
  if (lens) url.searchParams.set(LENS_PARAM, lens); else url.searchParams.delete(LENS_PARAM);
  window.history.replaceState(window.history.state, '', url);
  window.dispatchEvent(new Event(LENS_CHANGE_EVENT));
}

export function WorkLens({ counts, total, children }: { counts: Record<ProjectRole, number>; total: number; children: React.ReactNode }) {
  const lens = useSyncExternalStore(subscribe, readLens, serverLens);
  const active = ROLE_LENSES.find(item => item.id === lens);
  const option = 'inline-flex h-9 items-center rounded-full border px-3.5 text-[13px] transition aria-pressed:border-fg aria-pressed:bg-fg aria-pressed:text-bg';
  return <div data-lens={lens ?? undefined}>
    <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-border bg-surface p-3 shadow-soft md:flex-row md:items-center md:justify-between">
      <div role="group" aria-label="Highlight work for a role" className="flex flex-wrap items-center gap-1.5">
        <span className="px-2 font-mono text-[11px] uppercase tracking-[0.1em] text-faint">Hiring for</span>
        <button type="button" aria-pressed={!lens} onClick={() => setLens(null)} className={`${option} border-border text-muted hover:text-fg`}>All work</button>
        {ROLE_LENSES.map(item => <button key={item.id} type="button" aria-pressed={lens === item.id} onClick={() => setLens(item.id)} className={`${option} border-border text-muted hover:text-fg`}>{item.label}</button>)}
      </div>
      <p aria-live="polite" className="m-0 px-2 font-mono text-[11.5px] text-faint">{active ? `${counts[active.id]} of ${total} projects highlighted` : `${total} projects`}</p>
    </div>
    {active && <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-accent-text/30 bg-accent-soft p-4 md:flex-row md:items-center md:justify-between">
      <p className="m-0 max-w-[720px] text-[14.5px] leading-relaxed text-fg">{active.blurb}</p>
      <button type="button" aria-haspopup="dialog" onClick={() => askGuide(active.question)} className="inline-flex h-9 shrink-0 items-center rounded-full border border-accent-text/40 bg-surface px-3.5 text-[13px] font-medium text-accent-text">✦ Ask about {active.label.toLowerCase()}</button>
    </div>}
    {children}
  </div>;
}
