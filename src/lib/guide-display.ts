export function displayGuideText(answer: string): string { return answer.replace(/\[action:[^\]]*(?:\]|$)/g, '').trim(); }

type CitableSource = { id: string; title: string; url: string };
export type CitationSegment<Source extends CitableSource = CitableSource> =
  | { kind: 'text'; text: string }
  | { kind: 'cite'; number: number; source: Source };

const CITATION_MARKER = /\[([^\]\n]{1,60})\]/g;
const canonicalId = (marker: string) => marker.trim().toLowerCase().replace(/\s+/g, '-');

/** Splits an answer so `[source-id]` markers render as numbered references; markers without a validated source stay text. */
export function citationSegments<Source extends CitableSource>(text: string, sources: readonly Source[]): CitationSegment<Source>[] {
  const segments: CitationSegment<Source>[] = [];
  let pending = '';
  let lastIndex = 0;
  for (const match of text.matchAll(CITATION_MARKER)) {
    const position = sources.findIndex(source => source.id === canonicalId(match[1]));
    pending += text.slice(lastIndex, match.index);
    lastIndex = match.index + match[0].length;
    if (position === -1) { pending += match[0]; continue; }
    if (pending) segments.push({ kind: 'text', text: pending });
    pending = '';
    segments.push({ kind: 'cite', number: position + 1, source: sources[position] });
  }
  pending += text.slice(lastIndex);
  if (pending) segments.push({ kind: 'text', text: pending });
  return segments;
}
