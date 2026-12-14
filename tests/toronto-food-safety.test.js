import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const slug = 'toronto-food-safety-inspection-analytics';
const commit = '18658331171dce10a3d58c02786584eee5cff1c4';
const source = `https://github.com/AbidsTent/${slug}/blob/${commit}/`;
const root = new URL('../', import.meta.url);
const images = [
  ['inspection-activity-overview.png', 2062, 1154, '749d97ebd1d5906ebee22c7e87c696bdc9565f6b499d10884d470e7241fcb647'],
  ['food-safety-findings.png', 2059, 1159, '743486eada11e48da4703628c24ac35f56d7faa00a69d76c100a434dd58130a6'],
  ['establishment-patterns-data-quality.png', 2062, 1110, '1fe5f8f833f876fac846457fc2ad196bcc29fd806b9a6b5393c400880cbe93b6'],
];
let vite, projects, featuredProjects, resolvePage, App, project, html;

before(async () => {
  vite = await createServer({ root: fileURLToPath(root), base: '/Portfolio-Website/', appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false, watch: null } });
  ({ projects, featuredProjects } = await vite.ssrLoadModule('/src/content/projects.js'));
  ({ default: App, resolvePage } = await vite.ssrLoadModule('/src/App.jsx'));
  const resolved = resolvePage(`#/projects/${slug}`);
  project = resolved.project;
  html = renderToStaticMarkup(resolved.content);
});
after(async () => { await vite?.close(); });

test('Toronto is one completed featured BI record with unique catalog identity and existing routes', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, projects.length);
  assert.equal(new Set(projects.map(p => p.slug)).size, projects.length);
  assert.equal(projects.filter(p => p.slug === slug).length, 1);
  assert.equal(project.id, 9);
  assert.equal(project.category, 'Business intelligence');
  assert.equal(project.status, 'Completed');
  assert.equal(featuredProjects.at(-1), project);
  assert.deepEqual(project.stack, ['Power BI', 'Power Query', 'DAX', 'Python', 'Dimensional Modeling', 'Data Quality']);
  assert.equal(project.githubUrl, `https://github.com/AbidsTent/${slug}`);
  assert.equal(project.demoUrl, null);
  assert.equal(resolvePage(`#/project/${slug}`).project, project);
});

test('Toronto evidence resolves uniquely to the pinned published revision', () => {
  const { resources, sections, metrics } = project.caseStudy;
  const ids = new Set(resources.map(r => r.id));
  assert.equal(ids.size, resources.length);
  assert.equal(new Set(resources.map(r => r.url)).size, resources.length);
  assert.equal(new Set(sections.map(s => s.id)).size, sections.length);
  for (const resource of resources) {
    const url = new URL(resource.url);
    assert.ok(resource.label.trim());
    assert.ok(resource.url.startsWith(source));
    assert.equal(url.username + url.password, '');
    assert.ok(html.includes(resource.url));
  }
  for (const entry of [...sections, ...metrics]) {
    assert.ok(entry.evidenceIds.length > 0);
    assert.ok(entry.evidenceIds.every(id => ids.has(id)));
  }
  assert.ok(sections.every(s => ['VERIFIED', 'DOCUMENTED'].includes(s.evidenceStatus)));
  assert.equal(sections.find(s => s.id === 'validation').evidenceStatus, 'DOCUMENTED');
  assert.match(html, /owner-executed Desktop checks/i);
  assert.match(html, /No recorded finding does not establish regulatory compliance/);
  assert.match(html, /historical population completeness.*unverified/i);
  assert.match(html, /Open Government Licence/);
  assert.doesNotMatch(JSON.stringify(project), /[A-Z]:\\|\/Users\/|\/home\/|\.codex|independently authored|saved \$|commissioned by/i);
});

test('three Toronto figures preserve original published PNG bytes, dimensions and attribution', async () => {
  const figures = project.caseStudy.sections.flatMap(s => s.media ? [s.media] : []);
  assert.equal(figures.length, 3);
  assert.equal(project.cover, figures[0]);
  assert.equal((html.match(/<figure\b/g) ?? []).length, 3);
  assert.equal((html.match(/Open full-size screenshot/g) ?? []).length, 3);
  for (const [index, [file, width, height, hash]] of images.entries()) {
    const figure = figures[index];
    const data = await readFile(new URL(`src/assets/projects/${slug}/${file}`, root));
    assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], [width, height]);
    assert.equal(createHash('sha256').update(data).digest('hex'), hash);
    assert.deepEqual([figure.width, figure.height], [width, height]);
    assert.ok(figure.alt.length > 30 && figure.caption.length > 30);
    assert.equal(figure.sourceUrl, `${source}images/${file}`);
    assert.ok(figure.src.endsWith(`/src/assets/projects/${slug}/${file}`));
    assert.ok(html.includes(`alt="${figure.alt}"`));
    assert.ok(html.includes(`width="${width}" height="${height}"`));
    assert.ok(html.includes(`href="${figure.sourceUrl}"`));
  }
});

test('Toronto case study renders grain distinctions, scope and validated observations', () => {
  for (const value of ['395,626', '258,371', '18,401', '244,470', '107,215', '41.50%', '94.62%', '9,192', '1,542', '96 contexts']) {
    assert.ok(html.includes(value), value);
  }
  for (const text of ['Why Python preprocessing was justified', 'Power Query integration', 'Inspection header and finding detail', 'DAX and filter context', 'Inspection Activity Overview', 'Food Safety Findings', 'Establishment Patterns &amp; Data Quality', 'Validation and reproducibility', 'Known limitations and attribution']) {
    assert.ok(html.includes(`<h2>${text}</h2>`), text);
  }
  assert.match(html, /Sixteen explicit measures/);
  assert.match(html, /Five active, single-direction relationships/);
  assert.match(html, /six Import tables/);
  assert.match(html, /Counts return zero; ratios with no denominator return BLANK/);
  assert.match(html, /cached-source|Cached-source/);
  assert.match(html, /not a fresh archive download/);
  assert.match(html, /href="https:\/\/github.com\/AbidsTent\/toronto-food-safety-inspection-analytics"[^>]*target="_blank"/);
});

test('Toronto homepage card and hero shortcut render through existing components', () => {
  const home = renderToStaticMarkup(createElement(App));
  const start = home.indexOf('>Selected work</h2>');
  const end = home.indexOf('>Additional work</h2>');
  const selected = home.slice(start, end);
  assert.ok(selected.includes('<h3><a'));
  assert.ok(selected.includes(project.title));
  assert.ok(selected.includes(project.cardSummary));
  assert.ok(selected.includes('inspection-activity-overview.png'));
  assert.match(home, /aria-label="Featured project shortcuts"/);
  assert.ok(home.slice(0, start).includes(`href="#/projects/${slug}"`));
  assert.ok(selected.includes(`href="#/projects/${slug}"`));
  assert.match(home.slice(end), /Finmate/);
});
