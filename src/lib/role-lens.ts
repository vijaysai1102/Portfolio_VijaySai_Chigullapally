import { PROJECT_ROLES, type Project, type ProjectRole } from '@/content/model';

export const LENS_PARAM = 'lens';

export const ROLE_LENSES: readonly { id: ProjectRole; label: string; blurb: string; question: string }[] = [
  { id: 'ml', label: 'Machine learning', blurb: 'Models, evaluation and research: PyTorch work at UNT, a fine-tuned ResNet50 and forecasting experiments with honest metrics.', question: 'What is Vijay’s machine learning experience?' },
  { id: 'ai', label: 'AI engineering', blurb: 'LLM products in production: AI features at NovaChat, retrieval agents, stateful conversational systems and multi-agent pipelines.', question: 'What has Vijay built with LLMs and agents?' },
  { id: 'fullstack', label: 'Full stack', blurb: 'Production systems end to end: TypeScript and Python services, React interfaces, desktop apps and the data plumbing between them.', question: 'What full-stack systems has Vijay built?' },
];

export function parseLens(value: string | null | undefined): ProjectRole | undefined {
  const normalized = value?.trim().toLowerCase();
  return PROJECT_ROLES.find(role => role === normalized);
}

export function projectsForLens<P extends Pick<Project, 'roles'>>(items: readonly P[], lens: ProjectRole): P[] {
  return items.filter(item => item.roles?.includes(lens));
}
