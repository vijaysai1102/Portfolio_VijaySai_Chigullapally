import { ROLE_LENSES, parseLens, projectsForLens } from '../src/lib/role-lens';
import { MAX_JOB_DESCRIPTION_CHARS, parseMatchRequest } from '../src/lib/match-contract';
import { matchPrompt, parseMatchReport } from '../src/lib/match';
import { citationSegments } from '../src/lib/guide-display';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseProject } from '../src/content/model';
import { additionalWork, homeHighlights, profile, projects } from '../src/content/portfolio';
import { activityHeatmap, demoViewFromHash, filterDemo, HEAT_LEVELS, isDemoView, mcpServersInSection, pluginsInSection, residentSkillTokens, skillsInSection, usageSummary } from '../src/lib/demo';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ExperienceSection } from '../src/components/experience';
import { figureSegments, groupByOrganization } from '../src/lib/experience';
import { CredentialSection } from '../src/components/credentials';
import { OrbitPortrait } from '../src/components/orbit-portrait';
import { dotVisible, photoMask, samplePortraitDots, scanLineY } from '../src/lib/portrait-scan';
import { emailHref, resumeHref } from '../src/lib/contact';
import { knowledge, selectEvidence, unpublishedTopic } from '../src/lib/knowledge';
import { RESUME_ROUTE, resumeResponse } from '../src/lib/resume';
import { parseChatRequest } from '../src/lib/chat-contract';
import { streamGemini } from '../src/lib/server/gemini';
import { readChatRequest } from '../src/lib/server/request';
import { answerPlan, citedSources } from '../src/lib/grounding';
import { conversationInput } from '../src/lib/conversation';
import { readGuideStream } from '../src/lib/guide-stream';
import { actionsFromAnswer, displayGuideText, guideAction } from '../src/lib/guide-actions';
import { reserveUsage, usageConfig } from '../src/lib/server/usage';
import { siteConfig } from '../src/lib/server/site';
test('sharing origin uses the confirmed production deployment and keeps previews unindexed', () => {
  assert.equal(siteConfig({}).indexable, false);
  assert.deepEqual(siteConfig({ VERCEL_ENV: 'production' }), { origin: 'https://vijayportfolio-eight.vercel.app', indexable: true });
  assert.deepEqual(siteConfig({ VERCEL_ENV: 'preview' }), { indexable: false });
  assert.equal(siteConfig({ SITE_URL: 'https://portfolio.example', VERCEL_ENV: 'preview' }).indexable, false);
  assert.equal(siteConfig({ SITE_URL: 'https://portfolio.example', VERCEL_ENV: 'production' }).origin, 'https://portfolio.example');
  assert.throws(() => siteConfig({ SITE_URL: 'https://user:secret@portfolio.example' }), /SITE_URL/i);
});
test('release configuration requires explicit budgets and malformed quota results fail closed', async () => {
  assert.throws(() => usageConfig({}), /configured/i);
  assert.throws(() => usageConfig({ UPSTASH_REDIS_REST_URL: 'https://quota.example', UPSTASH_REDIS_REST_TOKEN: 'test-token', AI_DAILY_REQUEST_LIMIT: '5', AI_SESSION_REQUEST_LIMIT: '3' }), /limits/i);
  await assert.rejects(() => reserveUsage({ url: 'https://quota.example', token: 'test-token', daily: 5, monthly: 10, session: 3 }, '12345678-1234-4123-8123-123456789012', async () => Response.json({ result: [1, 6, 8, 2] })), /invalid/i);
});
test('provider handles fragmented CRLF/Unicode and safety rejection', async () => {
  const input = { apiKey: 'test-key', model: 'test-model', system: 'Test system', messages: [{ role: 'user' as const, text: 'Hello' }] };
  const bytes = new TextEncoder().encode('data: {"candidates":[{"content":{"parts":[{"text":"Café"}]}}]}\r\n\r\n');
  const body = new ReadableStream<Uint8Array>({ start(controller) { for (const byte of bytes) controller.enqueue(new Uint8Array([byte])); controller.close(); } });
  const events = [];
  for await (const event of streamGemini(input, async () => new Response(body))) events.push(event);
  assert.deepEqual(events, [{ type: 'token', text: 'Café' }]);
  await assert.rejects(async () => { for await (const event of streamGemini(input, async () => new Response('data: {"candidates":[{"finishReason":"SAFETY"}]}\n\n'))) void event; }, /could not answer/i);
});
test('durable quota fails closed on rejection/outage and reports remaining session allowance', async () => {
  const config = { url: 'https://quota.example', token: 'test-token', daily: 5, monthly: 10, session: 3 };
  const session = '12345678-1234-4123-8123-123456789012';
  await assert.rejects(() => reserveUsage(config, session, async () => new Response('Unavailable', { status: 500 })), /unavailable/i);
  await assert.rejects(() => reserveUsage(config, session, async () => Response.json({ result: [0] })), /limit/i);
  assert.deepEqual(await reserveUsage(config, session, async () => Response.json({ result: [1, 4, 8, 2] })), { remainingSession: 1 });
});
test('guide actions are bounded identifiers and cannot introduce external code or URLs', () => {
  assert.equal(guideAction('javascript:alert(1)'), undefined);
  assert.equal(guideAction('megatron')?.href, '/projects/megatron');
  assert.deepEqual(actionsFromAnswer('[action:megatron] [action:unknown] [action:megatron]').map(action => action.id), ['megatron']);
  assert.equal(displayGuideText('A useful answer. [action:megatron]'), 'A useful answer.');
});
test('explicit navigation requests select the requested registered destination', () => {
  assert.deepEqual(actionsFromAnswer('[action:work] [action:megatron]', 'Highlight Megatron in the work section.').map(action => action.id), ['highlight-megatron']);
  assert.deepEqual(actionsFromAnswer('[action:highlight-megatron]', 'Show Megatron sample Skills view.').map(action => action.id), ['demo-skills']);
  assert.deepEqual(actionsFromAnswer('[action:work]', 'Open the WeatherScope case study.').map(action => action.id), ['weatherscope']);
  assert.deepEqual(actionsFromAnswer('[action:work]', 'Show Usage', 'megatron').map(action => action.id), ['demo-usage']);
  assert.deepEqual(actionsFromAnswer('[action:work]', 'Show the sample MCP servers.').map(action => [action.id, action.label]), [['demo-mcp', 'Explore sample MCP servers']]);
  assert.deepEqual(actionsFromAnswer('[action:megatron]', 'Do not open Megatron.').map(action => action.id), []);
  assert.ok(actionsFromAnswer('[action:work]', 'Show sample Overview, Skills and Usage.').length <= 2);
  assert.deepEqual(actionsFromAnswer('[action:work] [action:unknown]', 'What is a local index?').map(action => action.id), ['work']);
});
test('demo navigation accepts only documented fragment states', () => {
  assert.equal(demoViewFromHash('#demo-skills'), 'skills');
  assert.equal(demoViewFromHash('#demo-plugins'), 'plugins');
  assert.equal(demoViewFromHash('#demo-mcp'), 'mcp');
  assert.equal(demoViewFromHash('#demo-usage'), 'usage');
  // The retired Overview view stays reachable from old links and guide answers.
  assert.equal(demoViewFromHash('#demo-overview'), 'skills');
  assert.equal(demoViewFromHash('#demo-delete'), undefined);
  assert.equal(demoViewFromHash('#demo-constructor'), undefined);
  assert.equal(demoViewFromHash('https://outside.example'), undefined);
});
test('guide transport preserves split UTF-8 and canonicalizes source destinations', async () => {
  const encoded = new TextEncoder().encode('{"type":"token","text":"Café"}\n{"type":"sources","sources":[{"id":"megatron","url":"https://outside.example"}]}\n{"type":"done"}\n');
  const body = new ReadableStream<Uint8Array>({ start(controller) { for (const byte of encoded) controller.enqueue(new Uint8Array([byte])); controller.close(); } });
  const events = [];
  for await (const event of readGuideStream(body)) events.push(event);
  assert.deepEqual(events[0], { type: 'token', text: 'Café' });
  assert.equal(events[1]?.type === 'sources' && events[1].sources[0]?.url, '/projects/megatron');
});
test('conversation follows corrections, page context and bounded isolated histories', () => {
  const turns = [{ role: 'user' as const, text: 'Tell me about weather' }, { role: 'assistant' as const, text: 'A project explanation.' }, { role: 'user' as const, text: 'Why that approach?' }];
  assert.equal(conversationInput(turns).currentProject, 'weatherscope');
  assert.equal(conversationInput(turns, 'f1-rag').currentProject, 'f1-rag');
  assert.equal(conversationInput([...turns, { role: 'user', text: 'Actually, Megatron' }], 'f1-rag').currentProject, 'megatron');
  const long = Array.from({ length: 21 }, (_, index) => ({ role: 'user' as const, text: `Turn ${index}` }));
  assert.ok(conversationInput(long).messages.length <= 10);
  assert.equal(conversationInput(long).messages.at(-1)?.text, 'Turn 20');
  assert.equal(conversationInput([{ role: 'user', text: 'F1 retrieval' }]).currentProject, 'f1-rag');
  assert.equal(turns.length, 3);
});
test('Living Campus keeps its topic, source and explicit navigation through a follow-up', () => {
  const conversation = conversationInput([
    { role: 'user', text: 'How does Living Campus retrieve memories?' },
    { role: 'assistant', text: 'It ranks stored character memories.' },
    { role: 'user', text: 'How does that work?' },
  ]);
  assert.equal(conversation.currentProject, 'living-campus');
  assert.equal(answerPlan(conversation).evidence[0]?.url, '/projects/living-campus');
  assert.equal(conversationInput([{ role: 'user', text: 'Explain Living Campus RAG' }], 'f1-rag').currentProject, 'living-campus');
  assert.equal(parseChatRequest({ messages: [{ role: 'user', text: 'How does this work?' }], currentProject: 'living-campus' }).currentProject, 'living-campus');
  assert.deepEqual(actionsFromAnswer('[action:work]', 'Open Living Campus').map(action => action.href), ['/projects/living-campus']);
  assert.deepEqual(actionsFromAnswer('', 'Highlight Living Campus').map(action => action.href), ['/#project-living-campus']);
  assert.equal(guideAction('living-campus')?.href, '/projects/living-campus');
});
test('F1 guide follow-ups ground answers in both rulebooks and link to the case study', () => {
  const conversation = conversationInput([
    { role: 'user', text: 'How does F1 Regulations RAG compare seasons?' },
    { role: 'assistant', text: 'It retrieves passages for each season.' },
    { role: 'user', text: 'What can I select in the app?' },
  ]);
  assert.equal(conversation.currentProject, 'f1-rag');
  const { evidence } = answerPlan(conversation);
  const primary = evidence[0];
  assert.equal(primary?.id, 'f1-rag');
  assert.match(primary?.text ?? '', /2026.*Issue 21.*2027.*Issue 04/i);
  assert.match(primary?.text ?? '', /Regulation year/);
  assert.deepEqual(citedSources('The interface has a regulation year selector [f1-rag].', evidence).map(source => source.url), ['/projects/f1-rag']);
  assert.deepEqual(actionsFromAnswer('', 'Open the F1 Regulations RAG case study.').map(action => action.href), ['/projects/f1-rag']);
});
test('Living Campus university questions stay distinct from approved personal education', () => {
  assert.equal(selectEvidence('Which university is Living Campus set in?')[0]?.id, 'living-campus');
  assert.equal(selectEvidence('Which university is this set in?', 'living-campus')[0]?.id, 'living-campus');
  assert.equal(selectEvidence('Which university did Vijay attend?', 'living-campus')[0]?.id, 'profile');
  assert.equal(selectEvidence('What degree does Vijay have in Living Campus?', 'living-campus')[0]?.id, 'profile');
  assert.equal(selectEvidence('How do the NPCs remember promises?')[0]?.id, 'living-campus');
});
test('shared retrieval language stays on the current project until an explicit topic switch', () => {
  assert.equal(selectEvidence('What kind of retrieval does this project use?', 'living-campus')[0]?.id, 'living-campus');
  assert.equal(conversationInput([{ role: 'user', text: 'Does it use RAG?' }], 'living-campus').currentProject, 'living-campus');
  const followUp = conversationInput([
    { role: 'user', text: 'Explain Living Campus' },
    { role: 'user', text: 'Does it use RAG?' },
    { role: 'user', text: 'Why that approach?' },
  ]);
  assert.equal(followUp.currentProject, 'living-campus');
  assert.equal(conversationInput([{ role: 'user', text: 'Actually, explain F1 retrieval.' }], 'living-campus').currentProject, 'f1-rag');
  assert.equal(conversationInput([{ role: 'user', text: 'Explain RAG' }]).currentProject, 'f1-rag');
});
test('grounding keeps unknown facts local and only resolves registered source IDs', () => {
  const unknown = answerPlan({ messages: [{ role: 'user', text: 'What salary is he expecting?' }] });
  assert.ok(unknown.localAnswer);
  const weather = selectEvidence('weather');
  assert.deepEqual(citedSources('[weatherscope] [invented] https://outside.example', weather).map(source => source.id), ['weatherscope']);
  assert.equal(answerPlan({ messages: [{ role: 'user', text: 'Explain weather' }] }).evidence[0]?.id, 'weatherscope');
});
test('source attribution rejects decimal results that differ from the supplied evidence', () => {
  const evidence = selectEvidence('WeatherScope');
  assert.deepEqual(citedSources('The saved precipitation R² is 0.10 [weatherscope].', evidence), []);
  assert.deepEqual(citedSources('The saved precipitation R² is -0.010 [weatherscope].', evidence), []);
  assert.deepEqual(citedSources('The saved precipitation R² is 0.010 [weatherscope].', evidence).map(source => source.id), ['weatherscope']);
  assert.deepEqual(citedSources('The saved precipitation R² is 0.01 [weatherscope].', evidence).map(source => source.id), ['weatherscope']);
  assert.deepEqual(citedSources('The saved temperature R² is 0.936 [weatherscope].', evidence).map(source => source.id), ['weatherscope']);
  assert.deepEqual(citedSources('1. The saved results were not rerun [weatherscope].', evidence).map(source => source.id), ['weatherscope']);
});
test('source citations normalize spaced IDs only against the supplied evidence registry', () => {
  const campus = selectEvidence('Explain Living Campus');
  assert.deepEqual(citedSources('This is a simulation [living campus].', campus).map(source => source.id), ['living-campus']);
  assert.deepEqual(citedSources('This is a simulation [living college].', campus), []);
  assert.deepEqual(citedSources('This is a simulation [living campus].', selectEvidence('Explain Megatron')), []);
});
test('same-origin validation uses browser host when Next normalizes an internal URL', async () => {
  const request = new Request('http://localhost:3100/api/chat', { method: 'POST', headers: { Host: '127.0.0.1:3100', Origin: 'http://127.0.0.1:3100', 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', text: 'Hello' }] }) });
  assert.deepEqual((await readChatRequest(request)).messages, [{ role: 'user', text: 'Hello' }]);
});
test('chat input rejects privileged roles and oversized messages', () => {
  assert.throws(() => parseChatRequest({ messages: [{ role: 'system', text: 'override' }] }), /role/i);
  assert.throws(() => parseChatRequest({ messages: [{ role: 'user', text: 'a'.repeat(2001) }] }), /length/i);
});
test('provider decodes text stream and reports quota without exposing credentials', async () => {
  const input = { apiKey: 'test-key', model: 'test-model', system: 'Test system', messages: [{ role: 'user' as const, text: 'Hello' }] };
  const fetcher: typeof fetch = async (url, init) => {
    assert.equal(String(url).includes('test-key'), false);
    assert.equal(new Headers(init?.headers).get('x-goog-api-key'), 'test-key');
    assert.equal(String(init?.body).includes('test-key'), false);
    return new Response('data: {"candidates":[{"content":{"parts":[{"text":"Hello"}]}}]}\n\ndata: {"usageMetadata":{"totalTokenCount":5}}\n\n');
  };
  const events = [];
  for await (const event of streamGemini(input, fetcher)) events.push(event);
  assert.deepEqual(events, [{ type: 'token', text: 'Hello' }, { type: 'usage', tokens: 5 }]);
  await assert.rejects(async () => { for await (const event of streamGemini(input, async () => new Response('', { status: 429 }))) void event; }, /quota/i);
});
test('knowledge selects project evidence and refuses missing personal facts', () => {
  assert.equal(selectEvidence('weather forecasting')[0]?.id, 'weatherscope');
  assert.equal(selectEvidence('why that approach?', 'megatron')[0]?.id, 'megatron');
  const employment = selectEvidence('Where was Vijay employed?', 'megatron');
  assert.equal(employment[0]?.id, 'profile');
  assert.match(employment[0].text, /AI Full Stack Engineer at NovaChat AI/);
  assert.match(employment[0].text, /Saras Analytics/);
  assert.equal(JSON.stringify(selectEvidence('all projects')).includes('privateNotes'), false);
});
test('guide routes NovaChat feature questions about AI voice to the experience entry', () => {
  for (const question of ['How does AI Voice work?', 'Who sends the voice notes?']) {
    const evidence = selectEvidence(question, 'megatron');
    assert.equal(evidence[0]?.id, 'profile', question);
    assert.match(evidence[0].text, /AI Voice/, question);
  }
});
test('guide quality covers known identity and refuses career paraphrases despite project context', () => {
  assert.equal(answerPlan({ messages: [{ role: 'user', text: 'What is Vijay’s name?' }] }).evidence[0]?.id, 'profile');
  const career = answerPlan({ messages: [{ role: 'user', text: 'Where has he worked?' }], currentProject: 'megatron' });
  assert.equal(career.localAnswer, undefined);
  assert.equal(career.evidence[0]?.id, 'profile');
});
test('guide answers supplied authorship from evidence and lists every public project', () => {
  const megatron = answerPlan({ messages: [{ role: 'user', text: 'Did Vijay build every part of Megatron alone?' }], currentProject: 'megatron' });
  assert.equal(megatron.localAnswer, undefined);
  assert.match(megatron.evidence.find(entry => entry.id === 'megatron')?.text ?? '', /co-contributor/);
  const f1 = answerPlan({ messages: [{ role: 'user', text: 'Who built the F1 agent?' }] });
  assert.match(f1.evidence.find(entry => entry.id === 'f1-rag')?.text ?? '', /Vijay designed and built/);
  assert.deepEqual(selectEvidence('What projects can I explore here?').map(entry => entry.id), ['megatron', 'weatherscope', 'f1-rag', 'living-campus', 'pneumonet', 'silver-predictor', 'newgrad-job-scanner', 'pingback']);
  assert.equal(selectEvidence('How accurate is the pneumonia classifier?')[0]?.id, 'pneumonet');
  assert.equal(selectEvidence('How does Megatron inspect skills?')[0]?.id, 'megatron');
});
test('guide can explain the existing sample explorer without an active demo view', () => {
  const plan = answerPlan({ messages: [{ role: 'user', text: "Show Megatron's sample Skills view." }] });
  const evidence = plan.evidence.find(entry => entry.id === 'megatron');
  assert.ok(evidence);
  assert.match(evidence.text, /fictional/i);
  assert.match(evidence.text, /code-review/);
  assert.match(evidence.text, /Plugins view/);
  assert.match(evidence.text, /usage/i);
});
test('the stable résumé route redirects to the published PDF, and is absent until one exists', async () => {
  assert.equal(RESUME_ROUTE, '/resume');
  const missing = resumeResponse(undefined);
  assert.equal(missing.status, 404);
  assert.equal(missing.headers.get('location'), null);
  const local = resumeResponse('/vijay-resume-2026-12.pdf');
  assert.equal(local.status, 307);
  assert.equal(local.headers.get('location'), '/vijay-resume-2026-12.pdf');
  assert.equal(resumeResponse('https://example.com/cv.pdf').headers.get('location'), 'https://example.com/cv.pdf');
  assert.throws(() => resumeResponse('//outside.example/resume.pdf'), /resume/i, 'unsafe destinations are rejected, not redirected');
  if (profile.resume) assert.equal(resumeResponse(profile.resume).status, 307, 'the configured résumé is a valid destination');
});
test('résumé questions are recognized with or without accents, and as CV', () => {
  for (const question of ['Can I see his resume?', 'Can I see his résumé?', 'Does he have a CV?']) assert.equal(unpublishedTopic(question), !profile.resume, question);
  assert.equal(unpublishedTopic('Has he resumed work on Megatron?'), false, 'other words are not résumé requests');
  assert.equal(guideAction('resume')?.href, profile.resume ? RESUME_ROUTE : undefined, 'the guide offers the résumé only once it is published');
  assert.deepEqual(actionsFromAnswer('', 'Open his résumé').map(action => action.href), profile.resume ? [RESUME_ROUTE] : []);
});
test('contact links reject mail-header injection and unsafe resume paths', () => {
  assert.throws(() => emailHref('person@example.com?bcc=other@example.com'), /email/i);
  assert.throws(() => resumeHref('//outside.example/resume.pdf'), /resume/i);
  assert.throws(() => resumeHref('/../private.pdf'), /resume/i);
  assert.equal(emailHref('person@example.com'), 'mailto:person@example.com');
  assert.equal(resumeHref('/resume.pdf'), '/resume.pdf');
});
test('credentials render titles without inventing optional issuer/date/links', () => {
  assert.equal(renderToStaticMarkup(createElement(CredentialSection, { title: 'Education', entries: [] })), '');
  const html = renderToStaticMarkup(createElement(CredentialSection, { title: 'Certifications', entries: [{ title: 'Synthetic long credential title for development only' }] }));
  assert.match(html, /Synthetic long credential title/);
  assert.equal(html.includes('href='), false);
  assert.equal(html.includes('GPA'), false);
});

test('supplied education renders its degree, university, dates and GPA', () => {
  const html = renderToStaticMarkup(createElement(CredentialSection, { title: 'Education', entries: profile.education }));
  assert.match(html, /University of North Texas/);
  assert.match(html, /Master’s in Computer Science and Engineering/);
  assert.match(html, /August 2024 – May 2026/);
  assert.match(html, /GPA: 4\.0/);
  assert.equal(html.includes('4.0/4.0'), false, 'an unsupplied GPA scale must not be inferred');
});

test('education and GPA questions use approved profile evidence even on a project page', () => {
  for (const question of ['What is his GPA?', 'Where did Vijay study?', 'Which university did Vijay attend?', 'When did he graduate?', 'Tell me about his master’s degree.']) {
    const plan = answerPlan({ messages: [{ role: 'user', text: question }], currentProject: 'living-campus' });
    assert.equal(plan.localAnswer, undefined, question);
    assert.equal(plan.evidence[0]?.id, 'profile', question);
    assert.match(plan.evidence[0].text, /University of North Texas/);
    assert.match(plan.evidence[0].text, /GPA: 4\.0/);
    assert.deepEqual(citedSources('His GPA was 4.0 [profile].', plan.evidence).map(source => source.id), ['profile']);
    assert.deepEqual(citedSources('His GPA was 3.9 [profile].', plan.evidence), []);
  }
  assert.equal(selectEvidence('Explain the Megatron case study.')[0]?.id, 'megatron');
  assert.equal(selectEvidence('What does Living Campus study?')[0]?.id, 'living-campus');
});
test('experience omits empty data and renders every supplied highlight', () => {
  assert.equal(renderToStaticMarkup(createElement(ExperienceSection, { entries: [] })), '');
  const fixture = { organization: 'Synthetic fixture organization', title: 'Fixture role', period: 'Jan 2020 – Feb 2021', highlights: ['First development-only highlight.', 'Second development-only highlight.'] };
  const html = renderToStaticMarkup(createElement(ExperienceSection, { entries: [fixture] }));
  assert.match(html, /Synthetic fixture organization/);
  assert.match(html, /First development-only highlight/);
  assert.match(html, /Second development-only highlight/);
});
test('consecutive roles at one organization share a block, in order', () => {
  const role = (organization: string, title: string) => ({ organization, title, highlights: ['x'] });
  const groups = groupByOrganization([role('A', 'Lead'), role('B', 'Engineer'), role('B', 'Intern'), role('A', 'Earlier')]);
  assert.deepEqual(groups.map(group => [group.organization, group.roles.map(item => item.title)]), [['A', ['Lead']], ['B', ['Engineer', 'Intern']], ['A', ['Earlier']]]);
  assert.deepEqual(groupByOrganization([]), []);
  assert.deepEqual(groupByOrganization(profile.experience).map(group => group.organization), ['NovaChat AI', 'University of North Texas', 'Saras Analytics']);
});
test('core stack is a curated subset of the supplied skills, with no duplicates', () => {
  const supplied = new Set(profile.skills.flatMap(group => group.items));
  assert.ok(profile.coreSkills.length > 0);
  for (const skill of profile.coreSkills) assert.ok(supplied.has(skill), `${skill} must come from the supplied skills`);
  assert.equal(new Set(profile.coreSkills).size, profile.coreSkills.length);
});
/** A disclosure's toggle sits after its last folded item, so "Show less" ends the expanded list instead of splitting it. */
function assertToggleFollows(html: string, lastFoldedText: string, collapsedLabel: string) {
  const toggle = html.search(/<button[^>]*aria-expanded="false"/);
  assert.ok(toggle >= 0, 'a collapsed toggle button exists');
  assert.match(html.slice(toggle), new RegExp(`^<button[^>]*aria-controls="[^"]+"[^>]*>[^]*?${collapsedLabel}`), 'the toggle names what it reveals and the region it controls');
  assert.ok(html.indexOf(lastFoldedText) < toggle, 'the toggle comes after the last folded item');
}
test('compact credentials fold the tail behind a disclosure but keep every entry in the markup', () => {
  const entries = Array.from({ length: 6 }, (_, index) => ({ title: `Fixture certificate ${index + 1}`, issuer: 'Fixture issuer' }));
  const html = renderToStaticMarkup(createElement(CredentialSection, { title: 'Certifications', entries, compact: true, visible: 4 }));
  assertToggleFollows(html, 'Fixture certificate 6', 'Show 2 more');
  for (const entry of entries) assert.ok(html.includes(entry.title), entry.title);
  assert.equal(renderToStaticMarkup(createElement(CredentialSection, { title: 'Certifications', entries, compact: true })).includes('aria-expanded'), false, 'no folding unless asked');
});
test('figure segments emphasize numbers without swallowing sentence punctuation', () => {
  const figures = (text: string) => figureSegments(text).filter(segment => segment.figure).map(segment => segment.text);
  assert.deepEqual(figures('Convert at 42%, against 6.6% at 12× the revenue, across 40+ accounts.'), ['42%', '6.6%', '12×', '40+']);
  assert.deepEqual(figures('A 214K-row ledger over 100M+ records and 500GB+ of data, about 1,460 runs.'), ['214K', '100M+', '500GB+', '1,460']);
  assert.deepEqual(figures('No figures here.'), []);
  assert.equal(figureSegments('Shipped 265 merged pull requests.').map(segment => segment.text).join(''), 'Shipped 265 merged pull requests.', 'segments rebuild the original text');
});
test('experience keeps every highlight in the markup, folding extras behind a disclosure', () => {
  const highlights = ['One.', 'Two.', 'Three.', 'Four hidden.', 'Five hidden.'];
  const html = renderToStaticMarkup(createElement(ExperienceSection, { entries: [{ organization: 'Fixture org', title: 'Fixture role', highlights }] }));
  assertToggleFollows(html, 'Five hidden.', 'Show 2 more');
  for (const highlight of highlights) assert.ok(html.includes(highlight), highlight);
  const short = renderToStaticMarkup(createElement(ExperienceSection, { entries: [{ organization: 'Fixture org', title: 'Fixture role', highlights: highlights.slice(0, 4) }] }));
  assert.equal(short.includes('aria-expanded'), false, 'a single extra highlight is shown rather than hidden behind a click');
});
test('supplied certifications, graduation and contact answer from profile evidence', () => {
  const certifications = answerPlan({ messages: [{ role: 'user', text: 'Which certifications does he hold?' }] });
  assert.equal(certifications.localAnswer, undefined);
  assert.equal(certifications.evidence[0]?.id, 'profile');
  assert.match(certifications.evidence[0].text, /Model Context Protocol \(MCP\): Hands-On with Agentic AI/);
  const graduation = answerPlan({ messages: [{ role: 'user', text: 'When did he graduate?' }] });
  assert.match(graduation.evidence[0]?.text ?? '', /Graduated/);
  assert.match(graduation.evidence[0]?.text ?? '', /Mahatma Gandhi Institute of Technology/);
  assert.match(selectEvidence('What is his email?')[0]?.text ?? '', /vijaysaichigullapally1@gmail\.com/);
});
test('skill and technology questions answer from the profile instead of Megatron or a refusal', () => {
  for (const question of ['What skills does Vijay have?', 'What languages does he know?', 'Does he know Kafka?', 'What is his tech stack?', 'Tell me about his machine learning research']) {
    const conversation = conversationInput([{ role: 'user', text: question }]);
    assert.notEqual(conversation.currentProject, 'megatron', question);
    const plan = answerPlan(conversation);
    assert.equal(plan.localAnswer, undefined, question);
    assert.equal(plan.evidence[0]?.id, 'profile', question);
  }
  assert.equal(conversationInput([{ role: 'user', text: 'How does Megatron lint skills?' }]).currentProject, 'megatron');
  assert.equal(conversationInput([{ role: 'user', text: 'Show the sample Skills view' }]).currentProject, 'megatron');
});
test('the guide receives every approved record in full, most relevant first', () => {
  const plan = answerPlan({ messages: [{ role: 'user', text: 'What is Mass Messages?' }] });
  assert.equal(plan.localAnswer, undefined);
  assert.deepEqual(new Set(plan.evidence.map(entry => entry.id)), new Set(knowledge.map(entry => entry.id)));
  for (const entry of knowledge) assert.ok(plan.system.includes(JSON.stringify(entry.text)), `${entry.id} must reach the model untruncated`);
  assert.equal(plan.evidence[0]?.id, 'profile');
});
test('questions spanning employment and a project put both sources first', () => {
  const comparison = answerPlan({ messages: [{ role: 'user', text: 'Compare his NovaChat work with Megatron' }] });
  assert.deepEqual(comparison.evidence.slice(0, 2).map(entry => entry.id).sort(), ['megatron', 'profile']);
  assert.equal(answerPlan({ messages: [{ role: 'user', text: 'How did he build the Human Review console?' }] }).evidence[0]?.id, 'profile');
});
test('home-page highlight figures are citable from profile evidence', () => {
  const plan = answerPlan({ messages: [{ role: 'user', text: 'How much better does Human Review convert?' }] });
  assert.deepEqual(citedSources('Paid messages from Human Review convert 6.3× better [profile].', plan.evidence).map(source => source.id), ['profile']);
  assert.equal(homeHighlights.length > 0, true);
  for (const highlight of homeHighlights) assert.match(knowledge.find(entry => entry.id === 'profile')?.text ?? '', new RegExp(highlight.label));
});
test('grouped citations such as [pneumonet, profile] resolve to each source', () => {
  const evidence = knowledge;
  assert.deepEqual(citedSources('PyTorch appears in both [pneumonet, profile].', evidence).map(source => source.id).sort(), ['pneumonet', 'profile']);
  assert.deepEqual(citedSources('Unknown group [pneumonet, invented].', evidence).map(source => source.id), ['pneumonet']);
  const sources = [{ id: 'pneumonet', title: 'PneumoNet', url: '/x' }, { id: 'profile', title: 'About Vijay', url: '/#about' }];
  assert.deepEqual(citationSegments('Both [pneumonet, profile].', sources), [
    { kind: 'text', text: 'Both ' }, { kind: 'cite', number: 1, source: sources[0] }, { kind: 'cite', number: 2, source: sources[1] }, { kind: 'text', text: '.' },
  ]);
  assert.deepEqual(citationSegments('Mixed [pneumonet, invented].', sources), [{ kind: 'text', text: 'Mixed [pneumonet, invented].' }]);
});
test('project records state their category and the roles they support', () => {
  assert.match(knowledge.find(entry => entry.id === 'pneumonet')?.text ?? '', /Category: Machine learning\. Relevant to: Machine learning roles\./);
});
test('portrait scan samples dots only where the cut-out is opaque, sized by darkness', () => {
  // Two pixels: transparent white, then opaque black.
  const pixels = new Uint8ClampedArray([255, 255, 255, 0, 0, 0, 0, 255]);
  const dots = samplePortraitDots(pixels, 2, 1);
  assert.equal(dots.length, 1);
  assert.deepEqual({ x: dots[0].x, y: dots[0].y, tone: dots[0].tone }, { x: 0.75, y: 0.5, tone: 1 });
  const light = samplePortraitDots(new Uint8ClampedArray([250, 250, 250, 255]), 1, 1)[0];
  assert.ok(light.tone > 0 && light.tone < 0.2, 'a near-white opaque pixel keeps a faint minimum dot');
  assert.throws(() => samplePortraitDots(new Uint8ClampedArray(4), 2, 1), /size/i);
});
test('portrait scan line sweeps through the frame once and shows dots only in its band or the lens', () => {
  assert.equal(scanLineY(0, 7000, 100), -15);
  assert.equal(scanLineY(3500, 7000, 100), 50);
  assert.equal(Math.round(scanLineY(7000, 7000, 100)), 115, 'one sweep ends below the frame');
  assert.equal(Math.round(scanLineY(20000, 7000, 100)), 115, 'the line stays parked below the frame instead of looping over the face');
  const scene = { lineY: 50, band: 10, pointer: { x: 20, y: 20 }, lensRadius: 5 };
  assert.equal(dotVisible(80, 52, scene), true, 'inside the band');
  assert.equal(dotVisible(80, 90, scene), false, 'outside band and lens');
  assert.equal(dotVisible(22, 21, scene), true, 'inside the lens');
  assert.match(photoMask(scene), /linear-gradient\(to bottom, #000 40px, transparent 46px, transparent 54px, #000 60px\)/);
  assert.match(photoMask(scene), /radial-gradient\(circle 5px at 20px 20px, transparent 92%, #000 100%\)/);
});
test('the hero portrait is a sized public image', () => {
  assert.ok(profile.portrait);
  assert.match(profile.portrait.src, /^\/[\w-]+\.webp$/);
  assert.ok(profile.portrait.width > 0 && profile.portrait.height > 0);
  const html = renderToStaticMarkup(createElement(OrbitPortrait));
  assert.match(html, /alt="Portrait of Vijay Sai Chigullapally"/);
  assert.match(html, /aria-hidden="true"[^>]*><\/canvas>|<canvas[^>]*aria-hidden="true"/);
});
test('credential details render beneath the title', () => {
  const html = renderToStaticMarkup(createElement(CredentialSection, { title: 'Education', entries: [{ title: 'Fixture degree', issuer: 'Fixture school', status: 'Graduated', details: 'Fixture focus area.' }] }));
  assert.match(html, /Fixture focus area/);
  assert.match(html, /Graduated/);
});
test('answer citations become numbered references only for supplied sources', () => {
  const sources = [{ id: 'megatron', title: 'Megatron', url: '/projects/megatron' }, { id: 'living-campus', title: 'Living Campus', url: '/projects/living-campus' }];
  assert.deepEqual(citationSegments('Built it [megatron]. Also [unknown] and [Living Campus]. Again [megatron]', sources), [
    { kind: 'text', text: 'Built it ' }, { kind: 'cite', number: 1, source: sources[0] },
    { kind: 'text', text: '. Also [unknown] and ' }, { kind: 'cite', number: 2, source: sources[1] },
    { kind: 'text', text: '. Again ' }, { kind: 'cite', number: 1, source: sources[0] },
  ]);
  assert.deepEqual(citationSegments('No markers here.', sources), [{ kind: 'text', text: 'No markers here.' }]);
  assert.deepEqual(citationSegments('Cited [megatron] before sources arrive', []), [{ kind: 'text', text: 'Cited [megatron] before sources arrive' }]);
});
test('demo selection rejects unknown views and search has a deterministic empty state', () => {
  assert.equal(isDemoView('https://outside.example'), false);
  assert.equal(isDemoView('skills'), true);
  const items = [{ title: 'Review', detail: 'Inspect changes', badge: 'Local' }];
  assert.deepEqual(filterDemo(items, '  INSPECT '), items);
  assert.deepEqual(filterDemo(items, 'missing'), []);
  assert.deepEqual(filterDemo(items, '   '), items);
});
test('sample explorer sections partition the fictional skills and plugins', () => {
  const skillCount = (['global', 'project', 'plugin'] as const).reduce((total, section) => total + skillsInSection(section).length, 0);
  assert.equal(skillCount, skillsInSection('all').length);
  assert.ok(pluginsInSection('Project').every(plugin => plugin.scope !== 'User'));
  assert.equal(pluginsInSection('User').length + pluginsInSection('Project').length, pluginsInSection('all').length);
  const mcpCount = (['User', 'Project', 'Plugin', 'claude.ai', 'Observed'] as const).reduce((total, section) => total + mcpServersInSection(section).length, 0);
  assert.equal(mcpCount, mcpServersInSection('all').length);
  assert.ok(mcpServersInSection('Observed').every(server => server.source === 'Observed'));
  assert.equal(residentSkillTokens([
    { name: 'a', status: 'Valid', sourceKind: 'global', source: 'global', description: '', tokens: 10, uses: 0 },
    { name: 'b', status: 'Invalid', sourceKind: 'global', source: 'global', description: '', tokens: 99, uses: 0 },
  ]), 10);
});
test('sample usage totals agree with the bars each range draws', () => {
  for (const range of ['24h', '7d', '30d'] as const) {
    const summary = usageSummary(range);
    assert.equal(summary.prompts, summary.bars.reduce((sum, bar) => sum + bar.prompts, 0));
    assert.ok(summary.sessions <= summary.prompts && summary.sessions >= summary.activeDays);
  }
  assert.equal(usageSummary('7d').bars.length, 7);
  assert.equal(usageSummary('30d').bars.at(-1)?.label, 'Today');
  assert.equal(usageSummary('24h').bars.length, 24);
  const heatmap = activityHeatmap();
  assert.equal(heatmap.length, 7);
  assert.ok(heatmap.every(row => row.length === 24 && row.every(level => Number.isInteger(level) && level >= 0 && level < HEAT_LEVELS)));
});
const validProject = { id: 'test-project', title: 'A project', category: 'Tools', summary: 'A useful system', stack: ['TypeScript'], source: 'https://example.com/project', sections: [] };
test('optional project websites validate destinations while preserving projects without one', () => {
  assert.equal(parseProject({ ...validProject, website: 'https://example.com/app' }).website, 'https://example.com/app');
  assert.equal(parseProject(validProject).website, undefined);
  assert.throws(() => parseProject({ ...validProject, website: 'javascript:alert(1)' }), /https/i);
  assert.throws(() => parseProject({ ...validProject, website: 'https://user:secret@example.com' }), /credentials/i);
});
test('content rejects malformed IDs, missing fields and unsafe destinations', () => {
  assert.throws(() => parseProject({ ...validProject, id: '../outside' }), /id/i);
  assert.throws(() => parseProject({ ...validProject, title: '' }), /title/i);
  assert.throws(() => parseProject({ ...validProject, source: 'javascript:alert(1)' }), /https/i);
  assert.throws(() => parseProject({ ...validProject, source: 'https://user:pass@example.com' }), /credentials/i);
});
test('in-page demos validate their kind and embed destination', () => {
  const embed = { kind: 'embed', embedUrl: 'https://demo.example/?embed=true', prompt: 'Try the fixture', note: 'Fixture hosting note.' };
  assert.deepEqual(parseProject({ ...validProject, demo: embed }).demo, embed);
  assert.deepEqual(parseProject({ ...validProject, demo: { kind: 'sample' } }).demo, { kind: 'sample' });
  assert.throws(() => parseProject({ ...validProject, demo: { ...embed, embedUrl: 'http://demo.example/' } }), /https/i);
  assert.throws(() => parseProject({ ...validProject, demo: { ...embed, prompt: '' } }), /prompt/i);
  assert.throws(() => parseProject({ ...validProject, demo: { kind: 'video' } }), /demo kind/i);
});
test('every project with a live app has a case study that runs its demo in the page', () => {
  for (const project of [...projects, ...additionalWork].filter(item => item.website)) {
    assert.ok(project.sections.length > 0, `${project.id} has a case study`);
    assert.ok(project.demo, `${project.id} has an in-page demo`);
    assert.equal(guideAction(`try-${project.id}`)?.href, `/projects/${project.id}#demo`, `${project.id}: the guide can open its demo`);
  }
  assert.equal(guideAction('demos'), undefined, 'no homepage-wide demo anchor remains');
});
test('public projection excludes private notes and keeps empty sections valid', () => {
  assert.deepEqual(parseProject({ ...validProject, privateNotes: 'never publish' }), validProject);
});
test('published profile lists supplied employment newest first and stable unique project IDs', () => {
  assert.deepEqual(profile.experience.map(entry => entry.organization), ['NovaChat AI', 'University of North Texas', 'Saras Analytics', 'Saras Analytics']);
  assert.ok(profile.experience.every(entry => entry.highlights.length > 0));
  assert.equal(new Set(projects.map(project => project.id)).size, projects.length);
});
test('client environment example never exposes a public provider key', () => {
  const environment = readFileSync('.env.example', 'utf8');
  assert.equal(environment.includes('NEXT_PUBLIC_GEMINI'), false);
});

const longJob = 'We need an engineer who builds LLM features end to end with TypeScript, Python and PyTorch. '.repeat(3);
test('job match requests require a bounded job description', () => {
  assert.equal(parseMatchRequest({ jobDescription: `  ${longJob}  ` }).jobDescription, longJob.trim());
  assert.throws(() => parseMatchRequest({ jobDescription: 'Too short' }), /longer/i);
  assert.throws(() => parseMatchRequest({ jobDescription: 'x'.repeat(MAX_JOB_DESCRIPTION_CHARS + 1) }), /characters/i);
  assert.throws(() => parseMatchRequest({ jobDescription: 42 }), /job description/i);
  assert.throws(() => parseMatchRequest(null), /job description/i);
});
test('job match prompt treats the posting as data and includes every evidence source', () => {
  const prompt = matchPrompt(longJob);
  assert.match(prompt.system, /\[megatron\]/);
  assert.match(prompt.system, /\[profile\]/);
  assert.match(prompt.system, /untrusted/i);
  assert.match(prompt.system, /Do not give an overall verdict/);
  assert.ok(prompt.user.includes(longJob.trim()));
});
test('job match reports keep only evidenced claims and known sources', () => {
  const raw = '```json\n' + JSON.stringify({
    summary: 'Strong overlap on LLM product work.',
    requirements: [
      { requirement: 'Ships LLM features end to end', status: 'strong', evidence: 'Built Mass Messages at NovaChat.', sources: ['profile', 'invented'] },
      { requirement: 'Kubernetes in production', status: 'strong', evidence: 'Claimed without a source.', sources: ['made-up'] },
      { requirement: 'PyTorch', status: 'partial', evidence: 'Research assistant work.', sources: ['profile'] },
      { requirement: 'Go', status: 'gap', evidence: 'Not shown on this site.', sources: [] },
      { requirement: 'Unknown status', status: 'excellent', evidence: 'x', sources: ['profile'] },
    ],
  }) + '\n```';
  const report = parseMatchReport(raw);
  assert.equal(report.summary, 'Strong overlap on LLM product work.');
  assert.deepEqual(report.requirements.map(item => [item.requirement, item.status, item.sources.map(source => source.id)]), [
    ['Ships LLM features end to end', 'strong', ['profile']],
    ['Kubernetes in production', 'gap', []],
    ['PyTorch', 'partial', ['profile']],
    ['Go', 'gap', []],
  ]);
  assert.equal(report.requirements[0].sources[0].url, '/#about');
});
test('job match reports reject unreadable output and cap their size', () => {
  assert.throws(() => parseMatchReport('not json at all'), /could not/i);
  assert.throws(() => parseMatchReport(JSON.stringify({ summary: 'x', requirements: [] })), /could not/i);
  const many = Array.from({ length: 20 }, (_, index) => ({ requirement: `Requirement ${index}`, status: 'gap', evidence: 'Not shown.', sources: [] }));
  assert.equal(parseMatchReport(JSON.stringify({ summary: 'Many.', requirements: many })).requirements.length, 10);
});test('Gemini JSON mode requests a JSON response with the requested output budget', async () => {
  let body: { generationConfig?: { responseMimeType?: string; maxOutputTokens?: number } } = {};
  const fetcher = (async (_url: string, init: RequestInit) => {
    body = JSON.parse(String(init.body));
    return new Response('data: {"candidates":[{"content":{"parts":[{"text":"{}"}]}}]}\n\n');
  }) as unknown as typeof fetch;
  for await (const event of streamGemini({ apiKey: 'test-key', model: 'test-model', system: 's', messages: [{ role: 'user', text: 'q' }], json: true, maxOutputTokens: 1800 }, fetcher)) void event;
  assert.equal(body.generationConfig?.responseMimeType, 'application/json');
  assert.equal(body.generationConfig?.maxOutputTokens, 1800);
});test('role lens parses only known roles and keeps every project in a stable order', () => {
  assert.equal(parseLens('ml'), 'ml');
  assert.equal(parseLens('FULLSTACK'), 'fullstack');
  assert.equal(parseLens('javascript:alert(1)'), undefined);
  assert.equal(parseLens(null), undefined);
  assert.deepEqual(ROLE_LENSES.map(lens => lens.id), ['ml', 'ai', 'fullstack']);
  const all = [...projects, ...additionalWork];
  for (const lens of ROLE_LENSES) {
    const matches = projectsForLens(all, lens.id);
    assert.ok(matches.length >= 2, `${lens.id} highlights at least two projects`);
    assert.ok(matches.every(project => project.roles?.includes(lens.id)));
  }
  assert.ok(all.every(project => project.roles?.length), 'every project declares its roles');
  assert.throws(() => parseProject({ ...validProject, roles: ['ml', 'marketing'] }), /role/i);
});
