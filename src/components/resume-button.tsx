import { RESUME_ROUTE } from '@/lib/resume';
import { BUTTON_SECONDARY } from './button-styles';

/** Links the stable /resume route rather than the file, so every button survives a résumé replacement. */
export function ResumeButton() {
  return <a className={BUTTON_SECONDARY} href={RESUME_ROUTE}>Résumé <span className="rounded border border-border px-1 font-mono text-[10.5px] font-normal text-faint">PDF</span></a>;
}
