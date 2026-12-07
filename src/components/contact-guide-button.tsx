'use client';
import { askGuide } from '@/lib/guide-bridge';

export function ContactGuideButton({ className }: { className: string }) {
  return <button type="button" aria-haspopup="dialog" className={className} onClick={() => askGuide()}>✦ Ask the guide</button>;
}
