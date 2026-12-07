import { profile } from '@/content/portfolio';
import { ExperienceSection } from './experience';
import { CredentialSection } from './credentials';
import { SectionHeading } from './section-heading';

const APPROACH = [
  ['01', 'Understand the problem.', 'Make room for the context, the constraints, and the people using the result.'],
  ['02', 'Build a useful version.', 'Connect the pieces with clear boundaries and a reason for each decision.'],
  ['03', 'Check what actually works.', 'Look at the evidence. Keep the limitations visible. Refine from there.'],
] as const;

export function About() {
  return <>
    <section id="experience" className="scroll-mt-24 pt-28">
      <SectionHeading eyebrow="02 / Experience" title="Where the work happened." aside="Production AI systems, machine learning research, and the data plumbing in between." />
      <ExperienceSection entries={profile.experience} />
    </section>
    <section id="about" className="scroll-mt-24 pt-28">
      <SectionHeading eyebrow="03 / The approach" title={<>Curiosity, with <em className="font-serif font-normal text-accent-text">a practical side.</em></>} />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <ol className="m-0 grid list-none gap-0 rounded-2xl border border-border bg-surface p-0 shadow-soft">
          {APPROACH.map(([number, title, body]) => <li key={number} className="grid grid-cols-[44px_1fr] gap-2 border-t border-border p-6 first:border-t-0">
            <span className="font-mono text-[12px] text-accent-text">{number}</span>
            <div><h3 className="m-0 text-[18px] font-semibold tracking-[-0.015em] text-fg">{title}</h3><p className="m-0 mt-1.5 text-[14.5px] leading-relaxed text-muted">{body}</p></div>
          </li>)}
        </ol>
        <div className="credentials-card rounded-2xl border border-border bg-surface p-6 shadow-soft"><CredentialSection title="Education" entries={profile.education} /><CredentialSection title="Certifications" entries={profile.certifications} /></div>
      </div>
    </section>
  </>;
}
