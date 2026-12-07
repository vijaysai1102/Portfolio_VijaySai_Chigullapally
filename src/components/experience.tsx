import { publicUrl, type Experience } from '@/content/model';
import { TimelineRail } from './timeline-rail';

export function ExperienceSection({ entries }: { entries: Experience[] }) {
  if (!entries.length) return null;
  return <TimelineRail>
    {entries.map((entry, index) => <article key={`${entry.organization}-${entry.title}-${index}`}
      className="relative grid grid-cols-1 gap-2 border-t border-border py-7 first:border-t-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
      <span aria-hidden="true" className={`absolute -left-[39px] top-9 size-3 rounded-full border-2 ${index === 0 ? 'border-accent-text bg-accent shadow-[0_0_0_4px_var(--accent-soft)]' : 'border-border-strong bg-bg'}`} />
      <div>
        {entry.period && <p className="m-0 font-mono text-[12.5px] leading-normal text-faint">{entry.period}</p>}
        <p className="m-0 mt-1.5 font-semibold leading-snug text-fg">{entry.url ? <a href={publicUrl(entry.url)}>{entry.organization} ↗</a> : entry.organization}</p>
        {entry.location && <p className="m-0 text-[13px] leading-normal text-muted">{entry.location}</p>}
      </div>
      <div>
        <h3 className="m-0 mb-2.5 text-[19px] font-semibold tracking-[-0.015em] text-fg">{entry.title}</h3>
        <ul className="m-0 grid list-none gap-2 p-0">
          {entry.highlights.map(highlight => <li key={highlight} className="relative pl-4 text-[14.5px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-border-strong">{highlight}</li>)}
        </ul>
      </div>
    </article>)}
  </TimelineRail>;
}
