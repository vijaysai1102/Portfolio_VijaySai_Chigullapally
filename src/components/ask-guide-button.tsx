'use client';
import { askGuide, openJobMatch } from '@/lib/guide-bridge';

/** Opens the guide, optionally sending a question; usable from server-rendered sections. */
export function AskGuideButton({ className, question, children = '✦ Ask the guide' }: { className: string; question?: string; children?: React.ReactNode }) {
  return <button type="button" aria-haspopup="dialog" className={className} onClick={() => askGuide(question)}>{children}</button>;
}

export function JobMatchButton({ className, children = 'Check fit against a role' }: { className: string; children?: React.ReactNode }) {
  return <button type="button" aria-haspopup="dialog" className={className} onClick={openJobMatch}>{children}</button>;
}
