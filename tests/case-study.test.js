import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

// Synthetic renderer data only. No fixture is added to the production catalog.
const source = { id: 'input-evidence', label: 'Input evidence', url: 'https://example.com/evidence/inputs' };
const media = {
  src: '/Portfolio-Website/branding/social-preview.png', width: 1200, height: 630,
  alt: 'Synthetic figure using the existing AS branding image.',
  caption: 'Synthetic figure caption, not a project result.',
  sourceUrl: 'https://example.com/evidence/figure', sourceLabel: 'Figure provenance',
};

function fixture(caseStudy) {
  return {
    id: 999, slug: 'renderer-fixture', title: 'Renderer fixture', category: 'Test fixture',
    summary: 'Existing synthetic project summary.', status: 'In Progress', stack: [],
    githubUrl: null, demoUrl: null, caseStudy,
  };
}

let vite;
let ProjectPage;

before(async () => {
  vite = await createServer({
    base: '/Portfolio-Website/', appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  });
  ({ default: ProjectPage } = await vite.ssrLoadModule('/src/pages/ProjectPage.jsx'));
});

after(async () => { await vite?.close(); });

function render(caseStudy) {
  return renderToStaticMarkup(createElement(ProjectPage, { project: fixture(caseStudy) }));
}

function headings(html) {
  return [...html.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(match => match[1]);
}

test('legacy paragraph and figure sections retain their content and accessible media', () => {
  const html = render({ sections: [{ title: 'Legacy section', body: 'Existing paragraph.', media }] });
  assert.deepEqual(headings(html), ['Legacy section']);
  assert.match(html, /<p>Existing paragraph\.<\/p>/);
  assert.match(html, /<figure\b/);
  assert.ok(html.includes(`alt="${media.alt}"`));
  assert.match(html, /width="1200" height="630"/);
  assert.match(html, /loading="lazy" decoding="async"/);
  assert.ok(html.includes(media.caption));
  assert.ok(html.includes(`href="${media.sourceUrl}"`));
  assert.doesNotMatch(html, /Executive summary|Project metrics|Resources|Related projects/);
});

test('optional structured content renders semantic sections, scoped metrics and source citations', () => {
  const html = render({
    executiveSummary: 'An additional synthetic executive statement.', scope: 'A renderer-only test.',
    metrics: [{ id: 'input-count', value: '6', label: 'Synthetic input files', qualifier: 'Fixture scope, not an outcome.', evidenceIds: [source.id] }],
    sections: [{
      id: 'implementation', kind: 'technicalImplementation', title: 'Implementation',
      body: 'A synthetic implementation explanation.', bullets: ['First design decision.', 'Second design decision.'],
      evidenceIds: [source.id, source.id, 'missing-source'],
    }],
    resources: [source],
  });
  assert.deepEqual(headings(html), ['Executive summary', 'Scope', 'Project metrics', 'Implementation', 'Resources']);
  assert.match(html, /<dl\b/);
  assert.match(html, /<dt>Synthetic input files<\/dt>/);
  assert.match(html, /<dd[^>]*>6<\/dd>/);
  assert.match(html, /Fixture scope, not an outcome\./);
  assert.match(html, /<li>First design decision\.<\/li>/);
  assert.match(html, /<li>Second design decision\.<\/li>/);
  const section = html.slice(html.indexOf('id="case-study-renderer-fixture-implementation"'), html.indexOf('<h2>Resources'));
  assert.equal((section.match(/href="https:\/\/example.com\/evidence\/inputs"/g) ?? []).length, 1);
  assert.match(section, /aria-label="Evidence sources"/);
  for (const tag of html.match(/<a\b[^>]*href="https:[^>]*>/g) ?? []) {
    assert.match(tag, /target="_blank"/);
    assert.match(tag, /rel="noopener noreferrer"/);
  }
  assert.doesNotMatch(html, /missing-source|>VERIFIED</);
});

test('absent, blank and malformed optional content creates no empty sections or duplicate summary', () => {
  for (const value of [undefined, null, {}, { sections: null }, {
    executiveSummary: '  Existing   synthetic project summary.  ', scope: '  ',
    sections: [null, {}, { title: 'Empty section', body: ' ', bullets: [' ', null] }, { body: 'No heading' }],
    metrics: [{ id: 'no-evidence', value: '10', label: 'Unsupported fixture', evidenceIds: ['unknown'] }],
    resources: [], relatedProjects: null,
  }]) {
    const html = render(value);
    assert.deepEqual(headings(html), []);
    assert.doesNotMatch(html, /<section\b|<p><\/p>|<ul[^>]*><\/ul>|<dl/);
    assert.equal((html.match(/Existing synthetic project summary\./g) ?? []).length, 1);
  }
  assert.doesNotThrow(() => render({ sections: {}, resources: {}, metrics: {}, relatedProjects: {} }));
});

test('bullet-only and figure-only sections render without empty paragraphs', () => {
  const html = render({ sections: [
    { title: 'Decisions', bullets: ['  Kept decision. ', '', false, null] },
    { title: 'Illustration', media },
  ] });
  assert.deepEqual(headings(html), ['Decisions', 'Illustration']);
  assert.match(html, /<li>Kept decision\.<\/li>/);
  assert.equal((html.match(/<figure\b/g) ?? []).length, 1);
  assert.doesNotMatch(html, /<p><\/p>|>false</);
});

test('invalid sources and unresolved evidence never produce unsafe or broken links', () => {
  const html = render({
    sections: [{ title: 'Evidence handling', body: 'Keeps the explanation.', evidenceIds: ['missing', 'script', source.id] }],
    resources: [null, {}, source, { ...source, label: 'Duplicate resource' },
      { id: 'script', label: 'Unsafe script', url: 'javascript:alert(1)' },
      { id: 'data', label: 'Unsafe data', url: 'data:text/html,bad' },
      { id: 'relative', label: 'Invalid relative', url: '/missing-resource' },
      { id: 'account', label: 'Credential URL', url: 'https://user:secret@example.com/private' },
      { id: 'bad id', label: 'Invalid identifier', url: 'https://example.com/invalid' },
      { id: 'blank', label: '  ', url: 'https://example.com/blank' }],
  });
  assert.deepEqual(headings(html), ['Evidence handling', 'Resources']);
  assert.equal((html.match(/href="https:\/\/example.com\/evidence\/inputs"/g) ?? []).length, 2);
  assert.doesNotMatch(html, /Duplicate resource|javascript:|data:text|missing-resource|user:secret|Unsafe|Invalid identifier|Credential URL/);
});

test('metrics require usable labels, values, unique IDs and resolved citations, while retaining zero', () => {
  const metric = { id: 'zero-count', value: 0, label: 'Synthetic zero', qualifier: 'A fixture value.', evidenceIds: [source.id] };
  const html = render({ resources: [source], metrics: [
    null, {}, metric, { ...metric, label: 'Duplicate metric' },
    { ...metric, id: 'missing-value', value: ' ' },
    { ...metric, id: 'nonfinite', value: Infinity },
    { ...metric, id: 'missing-label', label: '' },
    { ...metric, id: 'uncited', evidenceIds: ['unknown'] },
    { ...metric, id: 'bad id' },
  ] });
  assert.equal((html.match(/<dt>/g) ?? []).length, 1);
  assert.match(html, /<dt>Synthetic zero<\/dt>/);
  assert.match(html, /<dd[^>]*>0<\/dd>/);
  assert.doesNotMatch(html, /Duplicate metric|Infinity|unknown/);
  assert.doesNotMatch(render({ metrics: [metric] }), /Project metrics|<dl/);
});

test('section IDs remain unique and namespaced, and plain text is escaped rather than executed', () => {
  const html = render({ sections: [
    { id: 'hero', title: 'First section', body: '<script>alert("fixture")</script>', bullets: ['<img src=x onerror=alert(1)>'] },
    { id: 'hero', title: 'Second section', body: 'Duplicate input ID.' },
    { id: 'bad id', title: 'Third section', body: 'Invalid input ID.' },
    { title: 'Legacy without ID', body: 'Still readable.' },
  ] });
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.includes('case-study-renderer-fixture-hero'));
  assert.ok(!ids.includes('hero') && !ids.includes('bad id'));
  assert.equal(headings(html).length, 4);
  assert.match(html, /&lt;script&gt;/);
  assert.match(html, /&lt;img/);
  assert.doesNotMatch(html, /<script|<img|href="#hero"|#\/projects\/renderer-fixture#/);
});

test('related projects resolve only listed, confirmed catalog records and exclude self and duplicates', () => {
  const project = fixture({ relatedProjects: [
    'finmate', 'finmate', 'sql-server-data-warehouse', 'portfolio-website',
    'sales-inventory-analysis', 'does-not-exist', 'renderer-fixture',
  ] });
  const html = renderToStaticMarkup(createElement(ProjectPage, { project }));
  const related = html.slice(html.indexOf('<h2>Related projects'));
  const hrefs = [...related.matchAll(/href="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(hrefs, ['#/projects/sql-server-data-warehouse', '#/projects/finmate']);
  assert.doesNotMatch(related, /does-not-exist|portfolio-website|sales-inventory-analysis|renderer-fixture/);
  const self = { ...project, slug: 'finmate', caseStudy: { relatedProjects: ['finmate', 'unknown'] } };
  assert.doesNotMatch(renderToStaticMarkup(createElement(ProjectPage, { project: self })), /Related projects/);
});

test('rendering is pure and related-link activation uses one existing navigation event', async () => {
  const { analytics } = await vite.ssrLoadModule('/src/analytics/index.js');
  const original = analytics.track;
  const calls = [];
  analytics.track = (event, parameters) => calls.push({ event, parameters });
  try {
    const project = fixture({ relatedProjects: ['finmate'] });
    const before = JSON.stringify(project);
    renderToStaticMarkup(createElement(ProjectPage, { project }));
    assert.equal(JSON.stringify(project), before);
    assert.deepEqual(calls, []);
    function findLink(node) {
      if (Array.isArray(node)) return node.map(findLink).find(Boolean);
      if (!node || typeof node !== 'object') return null;
      if (node.type === 'a' && node.props.href === '#/projects/finmate') return node;
      return findLink(node.props?.children);
    }
    const link = findLink(ProjectPage({ project }));
    assert.ok(link);
    let prevented = false;
    link.props.onClick({ preventDefault() { prevented = true; } });
    assert.equal(prevented, false);
    assert.deepEqual(calls, [{ event: 'navigation_click', parameters: { destination: 'projects/finmate', link_location: 'project_detail' } }]);
  } finally {
    analytics.track = original;
  }
});
