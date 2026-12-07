'use client';
import { useEffect, useId, useState } from 'react';
import { MAX_MESSAGE_CHARS } from '@/lib/chat-contract';
import { askGuide, openJobMatch } from '@/lib/guide-bridge';

const ROTATING_PLACEHOLDERS = [
  'Ask what Vijay built at NovaChat…',
  'What is his strongest ML project?',
  'How does Megatron inspect skills?',
  'Where has Vijay worked?',
];
const PLACEHOLDER_INTERVAL_MS = 3200;
const SUGGESTIONS = [
  { label: 'NovaChat impact', question: 'What did Vijay build at NovaChat AI?' },
  { label: 'Strongest ML project', question: 'What is the strongest machine learning project in this portfolio?' },
  { label: 'How Megatron works', question: 'How does Megatron work?' },
  { label: 'Research at UNT', question: 'What did Vijay do as a research assistant at UNT?' },
] as const;

function SparkIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m12 3 1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" /></svg>;
}

/** Hero entry point to the grounded guide: questions open the guide dialog, which owns the conversation. */
export function AskPanel() {
  const inputId = useId();
  const [draft, setDraft] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setPlaceholderIndex(index => (index + 1) % ROTATING_PLACEHOLDERS.length), PLACEHOLDER_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);
  function submit(question: string) {
    if (!question.trim()) return;
    askGuide(question);
    setDraft('');
  }
  return <div className="mt-9 w-full max-w-[600px] rounded-2xl border border-border-strong bg-surface shadow-soft transition focus-within:border-accent-text focus-within:shadow-[0_0_0_4px_var(--accent-soft)]">
    <form className="relative flex items-center gap-2.5 py-2 pl-4 pr-2" onSubmit={event => { event.preventDefault(); submit(draft); }}>
      <span className="text-accent-text"><SparkIcon /></span>
      <label htmlFor={inputId} className="sr-only">Ask the AI guide about Vijay’s work</label>
      <input id={inputId} value={draft} maxLength={MAX_MESSAGE_CHARS} autoComplete="off" onChange={event => setDraft(event.target.value)}
        className="h-11 min-w-0 flex-1 border-0 bg-transparent text-[15.5px] text-fg outline-none" />
      {!draft && <span key={placeholderIndex} aria-hidden="true" className="pointer-events-none absolute left-11 right-16 truncate text-[15.5px] text-faint motion-safe:animate-[placeholder-in_.35s_ease-out]">{ROTATING_PLACEHOLDERS[placeholderIndex]}</span>}
      <button type="submit" aria-label="Ask the guide" disabled={!draft.trim()} className="grid size-10 place-items-center rounded-xl bg-fg text-bg transition hover:opacity-90 disabled:cursor-default disabled:opacity-30">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
      </button>
    </form>
    <div className="flex flex-wrap gap-2 px-3 pb-3">
      <button type="button" aria-haspopup="dialog" onClick={openJobMatch}
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-accent-text/40 bg-accent-soft px-3 text-[13px] text-accent-text transition hover:border-accent-text">
        <span aria-hidden="true">✦</span>Match a job description
      </button>
      {SUGGESTIONS.map(suggestion => <button key={suggestion.label} type="button" onClick={() => submit(suggestion.question)}
        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-bg-2 px-3 text-[13px] text-muted transition hover:border-border-strong hover:text-fg">
        {suggestion.label}
      </button>)}
    </div>
    <p className="m-0 border-t border-border px-4 py-2.5 font-mono text-[11.5px] leading-normal text-faint">Grounded in this site’s evidence · answers cite their sources · powered by Gemini</p>
  </div>;
}
