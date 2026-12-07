import Link from 'next/link';
import { useState } from 'react';
import { publicSources } from '@/content/portfolio';
import { citationSegments } from '@/lib/guide-display';
import type { GuideAction } from '@/lib/guide-actions';
import type { GuideTurn } from './use-guide';

const COPY_FEEDBACK_MS = 1600;

function ThinkingDots() {
  return <span className="inline-flex items-center gap-1 py-1" aria-label="Thinking">
    {[0, 1, 2].map(dot => <span key={dot} aria-hidden="true" className="size-1.5 rounded-full bg-faint motion-safe:animate-[guide-dot_1.2s_ease-in-out_infinite]" style={{ animationDelay: `${dot * 0.15}s` }} />)}
  </span>;
}

/* Sources arrive after the text streams, so known markers are hidden until they can render as numbered references. */
const KNOWN_SOURCE_MARKER = new RegExp(`\\s?\\[(?:${publicSources.map(source => source.id).join('|')})\\]`, 'gi');

function AnswerText({ turn, onNavigate }: { turn: GuideTurn; onNavigate: () => void }) {
  const text = turn.complete || turn.sources.length ? turn.text : turn.text.replace(KNOWN_SOURCE_MARKER, '');
  return <p className="m-0 whitespace-pre-wrap text-[14.5px] leading-relaxed text-fg">
    {citationSegments(text, turn.sources).map((segment, index) => segment.kind === 'text'
      ? <span key={index}>{segment.text}</span>
      : <Link key={index} href={segment.source.url} onClick={onNavigate} aria-label={`Source ${segment.number}: ${segment.source.title}`}
        className="mx-0.5 inline-grid size-[18px] -translate-y-px place-items-center rounded-[5px] border border-accent-text/30 bg-accent-soft align-middle font-mono text-[10.5px] font-medium text-accent-text no-underline hover:border-accent-text">{segment.number}</Link>)}
    {!turn.complete && <span aria-hidden="true" className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-accent-text motion-safe:animate-[guide-caret_1s_steps(2)_infinite]" />}
  </p>;
}

function MessageActions({ text, canRegenerate, onRegenerate }: { text: string; canRegenerate: boolean; onRegenerate: () => void }) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopyState('copied'); }
    catch { setCopyState('failed'); }
    setTimeout(() => setCopyState('idle'), COPY_FEEDBACK_MS);
  }
  const action = 'inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] text-faint transition hover:bg-surface-2 hover:text-fg disabled:opacity-40';
  return <div className="mt-2 flex gap-1">
    <button type="button" className={action} onClick={() => void copy()}>{copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy'}</button>
    {canRegenerate && <button type="button" className={action} onClick={onRegenerate}>Regenerate</button>}
  </div>;
}

export function GuideMessage({ turn, isLatestAnswer, canRegenerate, onRegenerate, onNavigate, onAction }: {
  turn: GuideTurn; isLatestAnswer: boolean; canRegenerate: boolean;
  onRegenerate: () => void; onNavigate: () => void; onAction: (action: GuideAction, event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  if (turn.role === 'user') return <article className="ml-10 self-end rounded-2xl rounded-br-md bg-surface-2 px-4 py-2.5">
    <h3 className="sr-only">You</h3>
    <p className="m-0 whitespace-pre-wrap text-[14.5px] leading-relaxed text-fg">{turn.text}</p>
  </article>;
  return <article className="flex gap-3">
    <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-accent-soft text-[12px] text-accent-text">✦</span>
    <div className="min-w-0 flex-1">
      <h3 className="sr-only">Guide</h3>
      {turn.text ? <AnswerText turn={turn} onNavigate={onNavigate} /> : <ThinkingDots />}
      {turn.sources.length > 0 && <nav aria-label="Answer sources" className="mt-3 flex flex-wrap gap-1.5">
        {turn.sources.map((source, index) => <Link key={source.id} href={source.url} onClick={onNavigate}
          className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-bg-2 px-2 text-[12px] text-muted no-underline transition hover:border-border-strong hover:text-fg">
          <b className="font-mono font-medium text-accent-text">{index + 1}</b>{source.title}</Link>)}
      </nav>}
      {turn.complete && turn.actions.length > 0 && <nav aria-label="Suggested navigation" className="mt-3 flex flex-wrap gap-2">
        {turn.actions.map(action => <Link key={action.id} href={action.href} onClick={event => onAction(action, event)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-accent-text/35 bg-accent-soft px-3.5 text-[13px] font-medium text-accent-text no-underline transition hover:border-accent-text">{action.label} →</Link>)}
      </nav>}
      {turn.complete && turn.text && <MessageActions text={turn.text} canRegenerate={isLatestAnswer && canRegenerate} onRegenerate={onRegenerate} />}
    </div>
  </article>;
}
