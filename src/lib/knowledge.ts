import { additionalWork, homeHighlights, profile, projects } from '@/content/portfolio';
import type { ProjectRole } from '@/content/model';
import { ROLE_LENSES } from './role-lens';
import { demoGuideSummary } from './demo';
import { RESUME_QUERY, RESUME_ROUTE } from './resume';
export type Evidence = { id: string; title: string; url: string; text: string; reviewedAt: string };
const REVIEWED_AT = '2026-11-14';
const PROJECT_REVIEW_DATES: Readonly<Record<string, string>> = {
  'f1-rag': '2026-12-08',
  'living-campus': '2026-11-15',
};
const PROFILE_REVIEWED_AT = '2026-12-06';
const PROFILE_ID = 'profile';
const MAX_PRIMARY_SOURCES = 4;
const EMPLOYMENT_QUERY = /\b(experience|employ\w*|salary|hired|work history|career|companies|employers?|job titles?|novachat|fanvue|saras|research assistant|internships?|human review|mass messages|ai voice|voice notes?|account analytics|fans page|telegram)\b|\bwhere\b.*\b(worked|working|works)\b/i;
const EDUCATION_QUERY = /\b(education|degrees?|university|college|gpa|master[’']?s?|graduat\w*)\b|\b(where|what|which)\b.*\b(vijay|he|his)\b.*\b(study|studied|attend\w*)\b/i;
/** Skills, tools and background questions are about Vijay; "skills" alone must not route to Megatron's Claude Code skills. */
const PROFILE_QUERY = /\b(name|github|linkedin|contact|email|resume|certifications?|role|background|bio|skills?|tech(?:nical|nologies|nology)?|stack|languages?|frameworks?|tools?|know|knows|proficien\w*|familiar|expertise|strengths?|research|location|based|remote|relocat\w*)\b/i;
const SAMPLE_EXPLORER_QUERY = /\bsample\b.*\b(skills|plugins|mcp|usage|overview)\b|\b(skills|plugins|mcp|usage|overview) view\b/i;
const PERSON_QUERY = /\b(vijay|he|his|him)\b/i;
const aliases: Record<string, string[]> = {
  megatron: ['megatron', 'plugin', 'plugins', 'usage', 'desktop', 'claude'],
  weatherscope: ['weatherscope', 'weather', 'forecast', 'forecasting', 'temperature', 'precipitation'],
  'f1-rag': ['f1', 'formula', 'regulation', 'regulations', 'rag', 'retrieval'],
  'living-campus': ['living-campus', 'living', 'campus', 'npc', 'npcs', 'gossip', 'memories', 'emotions'],
  pneumonet: ['pneumonet', 'pneumonia', 'x-ray', 'xray', 'x-rays', 'chest', 'resnet', 'resnet50', 'classifier', 'medical', 'grad-cam'],
  'silver-predictor': ['silver', 'xgboost', 'price', 'prices', 'groq', 'agents'],
  'newgrad-job-scanner': ['job', 'jobs', 'scanner', 'ats', 'postings', 'new-grad', 'newgrad', 'early-career'],
  pingback: ['pingback', 'notification', 'notifications'],
};
const roleLabels = (roles: readonly ProjectRole[] = []) => roles.map(role => `${ROLE_LENSES.find(lens => lens.id === role)?.label ?? role} roles`).join(', ');
const featuredIds = new Set(projects.map(project => project.id));
export const knowledge: Evidence[] = [...projects, ...additionalWork].map(project => ({
  id: project.id, title: project.title,
  url: project.sections.length ? `/projects/${project.id}` : project.source,
  text: [project.summary,
    `Category: ${project.category}.${project.roles?.length ? ` Relevant to: ${roleLabels(project.roles)}.` : ''} ${featuredIds.has(project.id) ? 'Featured project with a case study on this site.' : 'Additional project, linked to its repository.'}`,
    ...(project.role ? [project.role] : []),
    ...(project.metric ? [`Headline figure: ${project.metric.value} ${project.metric.label}.`] : []),
    `Technologies: ${project.stack.join(', ')}.`, `Source code: ${project.source}`, ...(project.website ? [`Live link: ${project.website}`] : []),
    ...(project.demo ? [`Runs live on this site: /projects/${project.id}#demo, on its case-study page.`] : []), ...project.sections.map(section => `${section.heading}: ${section.body}`),
    ...(project.id === 'megatron' ? [`Portfolio sample explorer: This website includes an independent fictional Megatron illustration. It recreates the desktop app's layout with Skills, Plugins, MCP servers and Usage views, but every row and number is fictional and it accesses no local files or real usage records. ${Object.values(demoGuideSummary).join(' ')}`] : []),
  ].join('\n'),
  reviewedAt: PROJECT_REVIEW_DATES[project.id] ?? REVIEWED_AT,
})).concat([{
  id: PROFILE_ID, title: 'About Vijay', url: '/#about', reviewedAt: PROFILE_REVIEWED_AT,
  text: [
    `Name: ${profile.name}. Current role: ${profile.role}. ${profile.availability}; location and work arrangements: ${profile.location}. Public GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}.`,
    `In his own words: ${profile.bio}`,
    `Technical skills: ${profile.skills.map(skill => `${skill.group}: ${skill.items.join(', ')}`).join('. ')}.`,
    ...profile.experience.map(entry => `Experience: ${entry.title} at ${entry.organization}${entry.period ? ` (${entry.period})` : ''}${entry.location ? `, ${entry.location}` : ''}. ${entry.highlights.join(' ')}`),
    `Home-page highlights: ${homeHighlights.map(highlight => `${highlight.value.toFixed(highlight.decimals)}${highlight.suffix ?? ''} ${highlight.label} (${highlight.source})`).join('; ')}.`,
    ...profile.education.map(entry => `Education: ${entry.title}${entry.issuer ? `, ${entry.issuer}` : ''}${entry.date ? `; recorded study dates: ${entry.date}` : ''}${entry.gpa ? `; GPA: ${entry.gpa}` : ''}${entry.status ? `; status: ${entry.status}` : '. Current enrollment status is not supplied by this dated record'}.${entry.details ? ` ${entry.details}` : ''}`),
    ...profile.certifications.map(entry => `Certification: ${entry.title}${entry.issuer ? `, ${entry.issuer}` : ''}${entry.date ? `, ${entry.date}` : ''}.`),
    ...(profile.email ? [`Public email: ${profile.email}.`] : []),
    ...(profile.resume ? [`Public résumé (PDF): ${RESUME_ROUTE}.`] : []),
  ].join('\n'),
}]);
const profileEvidence = () => knowledge.filter(entry => entry.id === PROFILE_ID);
const projectEvidence = () => knowledge.filter(entry => entry.id !== PROFILE_ID);
const fictionalCampusContext = (query: string, currentProject?: string) => (currentProject === 'living-campus' || /\b(living[- ]campus|campus|npcs?)\b/i.test(query))
  && !/\b(vijay|his|he|attend\w*|graduat\w*|education|degree)\b/i.test(query);
/** Topics with no published fact get a fixed local reply, so the model is never asked to fill the gap. */
export function unpublishedTopic(query: string, currentProject?: string): boolean {
  const missingTopics: [RegExp, boolean][] = [
    [/\bsalary\b/i, true],
    [EMPLOYMENT_QUERY, profile.experience.length === 0],
    [EDUCATION_QUERY, profile.education.length === 0 && !fictionalCampusContext(query, currentProject)],
    [/\b(certifications?|credentials?|certified)\b/i, profile.certifications.length === 0],
    [/\bemail\b/i, !profile.email],
    [RESUME_QUERY, !profile.resume],
    [/\bportrait\b/i, !profile.portrait],
  ];
  return missingTopics.some(([pattern, missing]) => missing && pattern.test(query));
}
function namedProjects(query: string): Evidence[] {
  const lower = query.toLowerCase();
  const words = new Set(lower.split(/[^a-z0-9-]+/));
  const named = projectEvidence().filter(entry => words.has(entry.id) || words.has(entry.id.split('-')[0]) || lower.includes(entry.title.toLowerCase()));
  const sampleExplorer = SAMPLE_EXPLORER_QUERY.test(query) ? projectEvidence().filter(entry => entry.id === 'megatron') : [];
  return [...new Map([...named, ...sampleExplorer].map(entry => [entry.id, entry])).values()];
}
/** The records most relevant to a question, best first; empty when nothing stands out or the topic is unpublished. */
export function selectEvidence(query: string, currentProject?: string): Evidence[] {
  if (unpublishedTopic(query, currentProject)) return [];
  if (EDUCATION_QUERY.test(query) && !fictionalCampusContext(query, currentProject)) return profileEvidence();
  const named = namedProjects(query);
  const current = knowledge.find(entry => entry.id === currentProject);
  // On a project page, "what stack does this use?" is about the page; it is about Vijay only when he is named or implied.
  const aboutVijay = EMPLOYMENT_QUERY.test(query) || ((PROFILE_QUERY.test(query) || RESUME_QUERY.test(query)) && (!current || PERSON_QUERY.test(query)));
  if (named.length) return [...named.slice(0, MAX_PRIMARY_SOURCES - 1), ...(aboutVijay ? profileEvidence() : [])];
  if (aboutVijay) return [...profileEvidence(), ...(current ? [current] : [])];
  if (current) return [current];
  const words = new Set(query.toLowerCase().split(/[^a-z0-9-]+/));
  const scores = knowledge.map(entry => ({ entry, score: (aliases[entry.id] ?? []).filter(word => words.has(word)).length }));
  const matched = scores.filter(item => item.score > 0).sort((a, b) => b.score - a.score).map(item => item.entry);
  if (matched.length) return matched.slice(0, 3);
  if (/\b(projects?|work|portfolio|build|built)\b/i.test(query)) return projectEvidence();
  if (PERSON_QUERY.test(query)) return profileEvidence();
  return [];
}
/** Every approved record, with the most relevant first. The corpus is small, so the model always sees all of it and never answers from a fragment. */
export function rankedEvidence(query: string, currentProject?: string): Evidence[] {
  const primary = selectEvidence(query, currentProject);
  const primaryIds = new Set(primary.map(entry => entry.id));
  return [...primary, ...knowledge.filter(entry => !primaryIds.has(entry.id))];
}
