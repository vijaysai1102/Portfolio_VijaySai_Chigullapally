import { publicUrl, type Credential } from '@/content/model';
import { ShowMore } from './show-more';

function CredentialTitle({ entry }: { entry: Credential }) {
  return entry.url ? <a className="no-underline hover:underline" href={publicUrl(entry.url)}>{entry.title} ↗</a> : <>{entry.title}</>;
}

const compactRow = 'flex flex-col gap-0.5 border-t border-border py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4';

function CompactRow({ entry }: { entry: Credential }) {
  return <li className={compactRow}>
    <h4 className="m-0 text-[14px] font-medium leading-snug text-fg"><CredentialTitle entry={entry} /></h4>
    <p className="m-0 shrink-0 font-mono text-[11.5px] leading-normal text-faint">{[entry.issuer, entry.date].filter(Boolean).join(' · ')}</p>
  </li>;
}

function DetailedRow({ entry }: { entry: Credential }) {
  return <li className="border-t border-border py-4 first:border-t-0">
    <h4 className="m-0 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-fg"><CredentialTitle entry={entry} /></h4>
    {entry.issuer && <p className="m-0 mt-1 text-[13.5px] leading-snug text-muted">{entry.issuer}</p>}
    {(entry.date || entry.gpa || entry.status) && <p className="m-0 mt-1.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11.5px] leading-normal text-faint">
      {entry.date && <span>{entry.date}</span>}{entry.status && <span>{entry.status}</span>}{entry.gpa && <span className="text-accent-text">GPA: {entry.gpa}</span>}
    </p>}
    {entry.details && <p className="m-0 mt-2 text-[13.5px] leading-relaxed text-muted">{entry.details}</p>}
  </li>;
}

/**
 * Detailed rows suit a few degrees; the compact variant keeps long certification lists to one line each.
 * `visible` folds compact rows past that count behind a disclosure, keeping them in the markup.
 */
export function CredentialSection({ title, entries, compact = false, visible }: { title: string; entries: Credential[]; compact?: boolean; visible?: number }) {
  if (!entries.length) return null;
  const key = (entry: Credential, index: number) => `${entry.title}-${index}`;
  if (!compact) return <section>
    <h3 className="m-0 mb-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] text-faint">{title}</h3>
    <ul className="m-0 list-none p-0">{entries.map((entry, index) => <DetailedRow key={key(entry, index)} entry={entry} />)}</ul>
  </section>;
  const shown = visible && visible < entries.length ? visible : entries.length;
  const folded = entries.slice(shown);
  return <section>
    <h3 className="m-0 mb-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] text-faint">{title}</h3>
    <ul className="m-0 list-none p-0 [&>li:first-child]:border-t-0">{entries.slice(0, shown).map((entry, index) => <CompactRow key={key(entry, index)} entry={entry} />)}</ul>
    {folded.length > 0 && <ShowMore count={folded.length} className="mt-1">
      <ul className="m-0 list-none p-0">{folded.map((entry, index) => <CompactRow key={key(entry, shown + index)} entry={entry} />)}</ul>
    </ShowMore>}
  </section>;
}
