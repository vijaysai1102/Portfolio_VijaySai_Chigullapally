import type { Experience } from '@/content/model';

export type OrganizationGroup = { organization: string; location?: string; url?: string; roles: Experience[] };
export type TextSegment = { text: string; figure: boolean };

/** Merges consecutive roles at the same organization, so a promotion reads as one career block. */
export function groupByOrganization(entries: readonly Experience[]): OrganizationGroup[] {
  const groups: OrganizationGroup[] = [];
  for (const entry of entries) {
    const previous = groups.at(-1);
    if (previous?.organization === entry.organization) { previous.roles.push(entry); continue; }
    groups.push({ organization: entry.organization, location: entry.location, url: entry.url, roles: [entry] });
  }
  return groups;
}

// A figure starts and ends on a digit (so sentence commas and periods stay outside), then takes a unit and a trailing plus.
const FIGURE_PATTERN = /\d(?:[\d,.]*\d)?(?:%|×|GB|[KMB](?![a-z]))?\+?/g;

/** Splits text into plain and figure segments, so metrics can be emphasized for skimming without changing the wording. */
export function figureSegments(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let cursor = 0;
  for (const match of text.matchAll(FIGURE_PATTERN)) {
    const start = match.index ?? 0;
    if (start > cursor) segments.push({ text: text.slice(cursor, start), figure: false });
    segments.push({ text: match[0], figure: true });
    cursor = start + match[0].length;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor), figure: false });
  return segments;
}
