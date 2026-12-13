import { profile } from '@/content/portfolio';
import { CredentialSection } from './credentials';
import { SectionHeading } from './section-heading';
import { ShowMore } from './show-more';

const card = 'rounded-2xl border border-border bg-surface p-6 shadow-soft md:p-7';
const eyebrow = 'm-0 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] text-faint';
/** Certifications are listed newest first; the first few carry the signal, the rest fold away. */
const VISIBLE_CERTIFICATIONS = 4;

function Chip({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return <span className={`rounded-md border px-2 py-1 text-[12.5px] ${strong ? 'border-border-strong bg-surface-2 text-fg' : 'border-border bg-bg-2 text-muted'}`}>{children}</span>;
}

function Skills() {
  const total = profile.skills.reduce((count, group) => count + group.items.length, 0);
  return <div>
    <h3 className={eyebrow}>Core stack</h3>
    <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">{profile.coreSkills.map(skill => <li key={skill}><Chip strong>{skill}</Chip></li>)}</ul>
    <ShowMore count={total} label={`All ${total} skills by area`} className="mt-4">
      <dl className="m-0 mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {profile.skills.map(skill => <div key={skill.group}>
          <dt className={eyebrow}>{skill.group}</dt>
          <dd className="m-0 mt-2 flex flex-wrap gap-1.5">{skill.items.map(item => <Chip key={item}>{item}</Chip>)}</dd>
        </div>)}
      </dl>
    </ShowMore>
  </div>;
}

export function About() {
  return <section id="about" className="scroll-mt-24 pt-28">
    <SectionHeading eyebrow="03 / About" title={<>Curiosity, with <em className="font-serif font-normal text-accent-text">a practical side.</em></>} aside={profile.location} />
    <div className="grid gap-4">
      <div className={`${card} grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]`}>
        <p className="m-0 text-[17px] leading-relaxed text-fg">{profile.bio}</p>
        <Skills />
      </div>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <div className={card}><CredentialSection title="Education" entries={profile.education} /></div>
        <div className={card}><CredentialSection title="Certifications" entries={profile.certifications} compact visible={VISIBLE_CERTIFICATIONS} /></div>
      </div>
    </div>
  </section>;
}
