import { profile } from '@/content/portfolio';
import { emailHref, resumeHref } from '@/lib/contact';
import { AskGuideButton, JobMatchButton } from './ask-guide-button';

const button = 'inline-flex h-11 items-center gap-2 rounded-xl border px-[18px] text-[14px] font-medium no-underline transition hover:-translate-y-px';

export function Contact() {
  return <section id="contact" className="relative mb-10 mt-28 grid scroll-mt-24 grid-cols-1 items-end gap-8 overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-soft md:p-14 lg:grid-cols-[minmax(0,1fr)_auto]">
    <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(90deg,transparent_35%,#000)]" />
    <div className="relative">
      <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">05 / Contact</p>
      <h2 className="m-0 mt-4 text-[clamp(34px,4.4vw,56px)] font-semibold leading-none tracking-[-0.04em] text-fg">Hiring for ML, AI,<br />or full-stack? <em className="font-serif font-normal text-accent-text">Let’s talk.</em></h2>
      <p className="m-0 mt-4 max-w-[460px] text-[15px] leading-relaxed text-muted">{profile.availability}. Email is the fastest way to reach me. You can also ask the guide anything first.</p>
    </div>
    <div className="relative flex flex-wrap gap-2.5">
      {profile.email && <a className={`${button} border-fg bg-fg text-bg`} href={emailHref(profile.email)}>Email me</a>}
      <a className={`${button} ${profile.email ? 'border-border-strong text-fg' : 'border-fg bg-fg text-bg'}`} href={profile.linkedin}>LinkedIn ↗</a>
      <a className={`${button} border-border-strong text-fg`} href={profile.github}>GitHub ↗</a>
      {profile.resume && <a className={`${button} border-border-strong text-fg`} href={resumeHref(profile.resume)}>Résumé</a>}
      <AskGuideButton className={`${button} border-accent-text/40 bg-accent-soft text-accent-text`} />
      <JobMatchButton className={`${button} border-border-strong text-fg`} />
    </div>
  </section>;
}
