export const PROJECT_ROLES = ['ml', 'ai', 'fullstack'] as const;
export type ProjectRole = (typeof PROJECT_ROLES)[number];
/**
 * How a case study runs its project in the page: `embed` loads the deployed app in a frame on request,
 * `sample` is a built-in interactive replica (Megatron, a desktop app that cannot be embedded).
 */
export type ProjectDemo = { kind: 'embed'; embedUrl: string; prompt: string; note: string } | { kind: 'sample' };
export type Project = {
  id: string; title: string; category: string; summary: string;
  stack: string[]; source: string; website?: string; sections: { heading: string; body: string }[];
  metric?: { value: string; label: string }; role?: string; roles?: ProjectRole[]; demo?: ProjectDemo;
};
export type Experience = { organization: string; title: string; period?: string; location?: string; highlights: string[]; url?: string };
export type Credential = { title: string; issuer?: string; date?: string; gpa?: string; status?: string; details?: string; url?: string };
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Content must be an object');
  return value as Record<string, unknown>;
}
function text(value: unknown, field: string): string {
  if (typeof value !== 'string' || !value.trim()) throw new Error(`${field} is required`);
  return value.trim();
}
export function publicUrl(value: unknown): string {
  const source = text(value, 'HTTPS URL');
  let url: URL;
  try { url = new URL(source); } catch { throw new Error('A valid HTTPS URL is required'); }
  if (url.protocol !== 'https:') throw new Error('Only HTTPS URLs are allowed');
  if (url.username || url.password) throw new Error('URL credentials are not allowed');
  return url.href;
}
function parseRoles(value: unknown): ProjectRole[] {
  if (!Array.isArray(value) || !value.length) throw new Error('roles must be a non-empty array');
  return value.map(role => {
    if (!PROJECT_ROLES.includes(role)) throw new Error(`Unknown project role: ${String(role)}`);
    return role as ProjectRole;
  });
}
function parseDemo(value: unknown): ProjectDemo {
  const input = record(value);
  if (input.kind === 'sample') return { kind: 'sample' };
  if (input.kind !== 'embed') throw new Error(`Unknown demo kind: ${String(input.kind)}`);
  return { kind: 'embed', embedUrl: publicUrl(input.embedUrl), prompt: text(input.prompt, 'demo prompt'), note: text(input.note, 'demo note') };
}
export function parseProject(value: unknown): Project {
  const input = record(value);
  const id = text(input.id, 'id');
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(id)) throw new Error('Invalid project id');
  if (!Array.isArray(input.stack)) throw new Error('stack must be an array');
  if (!Array.isArray(input.sections)) throw new Error('sections must be an array');
  return {
    id, title: text(input.title, 'title'), category: text(input.category, 'category'),
    summary: text(input.summary, 'summary'), source: publicUrl(input.source),
    ...(input.website === undefined ? {} : { website: publicUrl(input.website) }),
    ...(input.role === undefined ? {} : { role: text(input.role, 'role') }),
    ...(input.roles === undefined ? {} : { roles: parseRoles(input.roles) }),
    ...(input.demo === undefined ? {} : { demo: parseDemo(input.demo) }),
    ...(input.metric === undefined ? {} : { metric: { value: text(record(input.metric).value, 'metric value'), label: text(record(input.metric).label, 'metric label') } }),
    stack: input.stack.map(item => text(item, 'stack item')),
    sections: input.sections.map(item => {
      const section = record(item);
      return { heading: text(section.heading, 'heading'), body: text(section.body, 'body') };
    }),
  };
}
