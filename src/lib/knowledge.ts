import { additionalWork, profile, projects } from '@/content/portfolio';
import { demoItems } from './demo';
export type Evidence = { id: string; title: string; url: string; text: string; reviewedAt: string };
const REVIEWED_AT = '2026-11-14';
const LIVING_CAMPUS_REVIEWED_AT = '2026-11-15';
const PROFILE_REVIEWED_AT = '2026-12-06';
const EMPLOYMENT_QUERY = /\b(experience|employ\w*|salary|hired|work history|career|companies|employers?|job titles?|novachat|fanvue|saras|research assistant|internships?)\b|\bwhere\b.*\b(worked|working|works)\b/i;
const EDUCATION_QUERY = /\b(education|degrees?|university|college|gpa|master[’']?s?|graduat\w*)\b|\b(where|what|which)\b.*\b(vijay|he|his)\b.*\b(study|studied|attend\w*)\b/i;
const aliases: Record<string, string[]> = {
  megatron: ['megatron', 'skill', 'skills', 'plugin', 'plugins', 'usage', 'desktop'],
  weatherscope: ['weatherscope', 'weather', 'forecast', 'forecasting', 'temperature', 'precipitation'],
  'f1-rag': ['f1', 'formula', 'regulation', 'regulations', 'rag', 'retrieval'],
  'living-campus': ['living-campus', 'living', 'campus', 'npc', 'npcs', 'gossip', 'memories', 'emotions'],
  pneumonet: ['pneumonet', 'pneumonia', 'x-ray', 'xray', 'x-rays', 'chest', 'resnet', 'resnet50', 'classifier', 'medical', 'grad-cam'],
  'silver-predictor': ['silver', 'xgboost', 'price', 'prices', 'groq', 'agents'],
  'newgrad-job-scanner': ['job', 'jobs', 'scanner', 'ats', 'postings', 'new-grad', 'newgrad', 'early-career'],
  pingback: ['pingback', 'notification', 'notifications'],
};
export const knowledge: Evidence[] = [...projects, ...additionalWork].map(project => ({
  id: project.id, title: project.title,
  url: project.sections.length ? `/projects/${project.id}` : project.source,
  text: [project.summary, ...(project.role ? [project.role] : []),
    ...(project.metric ? [`Headline figure: ${project.metric.value} ${project.metric.label}.`] : []),
    `Technologies: ${project.stack.join(', ')}.`, ...(project.website ? [`Live link: ${project.website}`] : []), ...project.sections.map(section => `${section.heading}: ${section.body}`),
    ...(project.id === 'megatron' ? [`Portfolio sample explorer: This website includes an independent fictional Megatron illustration. It has Overview, Skills and Usage views and accesses no local files or real usage records. Its displayed sample items are ${JSON.stringify(demoItems)}.`] : []),
  ].join('\n'),
  reviewedAt: project.id === 'living-campus' ? LIVING_CAMPUS_REVIEWED_AT : REVIEWED_AT,
})).concat([{
  id: 'profile', title: 'About Vijay', url: '/#about', reviewedAt: PROFILE_REVIEWED_AT,
  text: [
    `Name: ${profile.name}. Role: ${profile.role}. ${profile.availability}; location and work arrangements: ${profile.location}. Public GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}.`,
    `In his own words: ${profile.bio}`,
    `Skills: ${profile.skills.map(skill => `${skill.group}: ${skill.items.join(', ')}`).join('. ')}.`,
    ...profile.experience.map(entry => `Experience: ${entry.title} at ${entry.organization}${entry.period ? ` (${entry.period})` : ''}${entry.location ? `, ${entry.location}` : ''}. ${entry.highlights.join(' ')}`),
    ...profile.education.map(entry => `Education: ${entry.title}${entry.issuer ? `, ${entry.issuer}` : ''}${entry.date ? `; recorded study dates: ${entry.date}` : ''}${entry.gpa ? `; GPA: ${entry.gpa}` : ''}${entry.status ? `; status: ${entry.status}` : '. Current enrollment status is not supplied by this dated record'}.${entry.details ? ` ${entry.details}` : ''}`),
    ...profile.certifications.map(entry => `Certification: ${entry.title}${entry.issuer ? `, ${entry.issuer}` : ''}${entry.date ? `, ${entry.date}` : ''}.`),
    ...(profile.email ? [`Public email: ${profile.email}.`] : []),
    ...(profile.resume ? [`Public resume: ${profile.resume}.`] : []),
  ].join('\n'),
}]);
export function selectEvidence(query: string, currentProject?: string): Evidence[] {
  const fictionalCampusContext = (currentProject === 'living-campus' || /\b(living[- ]campus|campus|npcs?)\b/i.test(query))
    && !/\b(vijay|his|he|attend\w*|graduat\w*|education|degree)\b/i.test(query);
  const missingTopics: [RegExp, boolean][] = [
    [/\bsalary\b/i, true],
    [EMPLOYMENT_QUERY, profile.experience.length === 0],
    [EDUCATION_QUERY, profile.education.length === 0 && !fictionalCampusContext],
    [/\b(certifications?|credentials?|certified)\b/i, profile.certifications.length === 0],
    [/\bemail\b/i, !profile.email],
    [/\bresume\b/i, !profile.resume],
    [/\bportrait\b/i, !profile.portrait],
  ];
  if (missingTopics.some(([pattern, missing]) => missing && pattern.test(query))) return [];
  if (EDUCATION_QUERY.test(query) && !fictionalCampusContext) return knowledge.filter(entry => entry.id === 'profile');
  if (EMPLOYMENT_QUERY.test(query) && !/\bjob[- ]?scanner\b/i.test(query)) return knowledge.filter(entry => entry.id === 'profile');
  const words = new Set(query.toLowerCase().split(/[^a-z0-9-]+/));
  const namedProjects = knowledge.filter(entry => entry.id !== 'profile'
    && (words.has(entry.id) || words.has(entry.id.split('-')[0]) || query.toLowerCase().includes(entry.title.toLowerCase())));
  if (namedProjects.length) return namedProjects.slice(0, 3);
  if (/\b(name|github|linkedin|contact|email|resume|education|degree|certifications?|experience|employment|role|background)\b/i.test(query)) return knowledge.filter(entry => entry.id === 'profile');
  const current = knowledge.find(entry => entry.id === currentProject);
  if (current) return [current];
  const scores = knowledge.map(entry => ({ entry, score: (aliases[entry.id] ?? []).filter(word => words.has(word)).length }));
  const matched = scores.filter(item => item.score > 0).sort((a, b) => b.score - a.score).map(item => item.entry);
  if (matched.length) return matched.slice(0, 3);
  if (/\b(projects?|work|portfolio|build|built)\b/i.test(query)) return knowledge.filter(entry => entry.id !== 'profile');
  if (/\bvijay\b/i.test(query)) return knowledge.filter(entry => entry.id === 'profile');
  return [];
}
