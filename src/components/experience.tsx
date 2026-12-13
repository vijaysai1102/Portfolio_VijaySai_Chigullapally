import { profile } from '@/content/portfolio';
import { publicUrl, type Experience } from '@/content/model';
import { figureSegments, groupByOrganization } from '@/lib/experience';
import { SectionHeading } from './section-heading';
import { TimelineRail } from './timeline-rail';

/** Highlights shown before the disclosure; the rest stay in the markup for search, print and the guide. */
const VISIBLE_HIGHLIGHTS = 3;

function Highlight({ text }: { text: string }) {
  return <li className="relative pl-4 text-[14.5px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-border-strong">
    {figureSegments(text).map((segment, index) => segment.figure ? <strong key={index} className="font-semibold text-fg">{segment.text}</strong> : segment.text)}
  </li>;
}

const listClass = 'm-0 grid list-none gap-2 p-0';

/** Folding a single highlight saves a line but costs a click, so a role folds only when two or more would hide. */
function visibleCount(total: number) {
  return total - VISIBLE_HIGHLIGHTS >= 2 ? VISIBLE_HIGHLIGHTS : total;
}

function Role({ role }: { role: Experience }) {
  const shown = visibleCount(role.highlights.length);
  const visible = role.highlights.slice(0, shown), folded = role.highlights.slice(shown);
  return <div className="border-t border-border pt-5 first:border-t-0 first:pt-0">
    <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="m-0 text-[19px] font-semibold tracking-[-0.015em] text-fg">{role.title}</h3>
      {role.period && <p className="m-0 font-mono text-[12.5px] leading-normal text-faint">{role.period}</p>}
    </div>
    <ul className={listClass}>{visible.map(highlight => <Highlight key={highlight} text={highlight} />)}</ul>
    {folded.length > 0 && <details className="group mt-2">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md py-1 text-[13px] font-medium text-accent-text hover:underline [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Show {folded.length} more</span><span className="hidden group-open:inline">Show less</span>
        <span aria-hidden="true" className="transition group-open:rotate-180">↓</span>
      </summary>
      <ul className={`${listClass} mt-2`}>{folded.map(highlight => <Highlight key={highlight} text={highlight} />)}</ul>
    </details>}
  </div>;
}

export function ExperienceSection({ entries }: { entries: Experience[] }) {
  if (!entries.length) return null;
  return <TimelineRail>
    {groupByOrganization(entries).map((group, index) => <article key={`${group.organization}-${index}`}
      className="relative grid grid-cols-1 gap-3 border-t border-border py-7 first:border-t-0 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
      <span aria-hidden="true" className={`absolute -left-[39px] top-9 size-3 rounded-full border-2 ${index === 0 ? 'border-accent-text bg-accent shadow-[0_0_0_4px_var(--accent-soft)]' : 'border-border-strong bg-bg'}`} />
      <div>
        <p className="m-0 font-semibold leading-snug text-fg">{group.url ? <a href={publicUrl(group.url)}>{group.organization} ↗</a> : group.organization}</p>
        {group.location && <p className="m-0 mt-0.5 text-[13px] leading-normal text-muted">{group.location}</p>}
      </div>
      <div className="grid gap-5">{group.roles.map(role => <Role key={`${role.title}-${role.period}`} role={role} />)}</div>
    </article>)}
  </TimelineRail>;
}

export function Experience() {
  return <section id="experience" className="scroll-mt-24 pt-24">
    <SectionHeading eyebrow="01 / Experience" title="Where the work happened." aside="Production AI systems, machine learning research, and the data plumbing in between." />
    <ExperienceSection entries={profile.experience} />
  </section>;
}
