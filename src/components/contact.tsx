import { profile } from '@/content/portfolio';
import { emailHref, resumeHref } from '@/lib/contact';
import { AskGuideButton, JobMatchButton } from './ask-guide-button';
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from './button-styles';

const quietAction = 'inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3.5 text-[13px] text-muted transition hover:border-border-strong hover:text-fg';

/** Contact routes come first; the AI tools sit below as optional extras rather than competing with them. */
export function Contact() {
  return <section id="contact" className="relative mb-10 mt-28 scroll-mt-24 overflow-hidden rounded-3xl border border-border bg-surface p-8 shadow-soft md:p-14">
    <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(90deg,transparent_45%,#000)]" />
    <div className="relative max-w-[760px]">
      <p className="m-0 flex items-center gap-3 font-mono text-[11.5px] font-medium uppercase leading-none tracking-[0.1em] text-accent-text before:h-px before:w-6 before:bg-current">04 / Contact</p>
      <h2 className="m-0 mt-4 text-[clamp(34px,4.4vw,56px)] font-semibold leading-[1.02] tracking-[-0.04em] text-fg">Hiring for ML, AI or full-stack? <em className="font-serif font-normal text-accent-text">Let’s talk.</em></h2>
      <p className="m-0 mt-4 max-w-[520px] text-[15px] leading-relaxed text-muted">{profile.availability}. Email is the fastest way to reach me.</p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        {profile.email && <a className={BUTTON_PRIMARY} href={emailHref(profile.email)}>Email me</a>}
        <a className={profile.email ? BUTTON_SECONDARY : BUTTON_PRIMARY} href={profile.linkedin}>LinkedIn ↗</a>
        <a className={BUTTON_SECONDARY} href={profile.github}>GitHub ↗</a>
        {profile.resume && <a className={BUTTON_SECONDARY} href={resumeHref(profile.resume)}>Résumé</a>}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
        <span className="mr-1 text-[13px] text-faint">Prefer to check first?</span>
        <AskGuideButton className={quietAction} />
        <JobMatchButton className={quietAction}>✦ Check fit against a role</JobMatchButton>
      </div>
    </div>
  </section>;
}
