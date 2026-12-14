import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { certifications } from '../src/content/certifications.js';
import { skillGroups, skillQualifications, skillEvidence } from '../src/content/skills.js';

const root = new URL('../', import.meta.url);
const pagesBase = '/Portfolio-Website/';
const siteUrl = 'https://abidstent.github.io/Portfolio-Website/';
const featured = [
  ['sql-server-data-warehouse', 'SQL Server Data Warehouse', 'DWH-Project', 'warehouse-architecture.svg'],
  ['ecommerce-power-bi-analytics', 'E-commerce Power BI Analytics', 'ecommerce-powerbi-analytics', 'olist-executive-overview.png'],
  ['urban-mobility-data-platform', 'Urban Mobility Data Platform', 'urban-mobility-data-platform', 'proposed-architecture.svg'],
  ['toronto-food-safety-inspection-analytics', 'Toronto Food Safety Inspection Analytics', 'toronto-food-safety-inspection-analytics', 'inspection-activity-overview.png'],
];

let vite;
let home;
let resolvePage;
let ProjectLinks;

before(async () => {
  vite = await createServer({
    root: fileURLToPath(root),
    base: pagesBase,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  const app = await vite.ssrLoadModule('/src/App.jsx');
  ({ resolvePage } = app);
  ({ default: ProjectLinks } = await vite.ssrLoadModule('/src/components/projects/ProjectLinks.jsx'));
  home = renderToStaticMarkup(createElement(app.default));
});

after(async () => {
  await vite?.close();
});

function renderedLink(html, href) {
  const link = html.match(/<a\b[^>]*>/g)?.find(tag => tag.includes(`href="${href}"`));
  assert.ok(link, `Missing link to ${href}`);
  return link;
}

function elements(node, found = []) {
  if (Array.isArray(node)) node.forEach(child => elements(child, found));
  else if (node && typeof node === 'object' && node.props) {
    found.push(node);
    elements(node.props.children, found);
  }
  return found;
}

test('home exposes its sections, navigation targets, and keyboard entry points', () => {
  assert.match(home, /<main\b[^>]*id="main-content"[^>]*tabindex="-1"/i);
  assert.match(home, />Skip to main content<\/a>/);
  renderedLink(home, '#main-content');
  assert.match(home, /<button\b[^>]*aria-expanded="false"[^>]*aria-controls="mobile-navigation"/);
  assert.match(home, /<nav\b[^>]*id="mobile-navigation"[^>]*hidden=""/);
  for (const section of ['hero', 'projects', 'about', 'skills', 'certifications', 'experience', 'contact']) {
    assert.match(home, new RegExp(`<section\\b[^>]*id="${section}"[^>]*tabindex="-1"`, 'i'));
    renderedLink(home, `#${section}`);
  }
  const { route, content } = resolvePage('#about');
  assert.equal(route.section, 'about');
  assert.match(renderToStaticMarkup(content), /<h2\b[^>]*>About<\/h2>/);
});

test('completed courses render between skills and experience with safe credential links', () => {
  const start = home.indexOf('<section id="certifications"');
  const end = home.indexOf('<section id="experience"');
  assert.ok(start > home.indexOf('<section id="skills"') && end > start);
  const section = home.slice(start, end);
  assert.match(section, /<h2[^>]*>Courses &amp; Certifications<\/h2>/);
  assert.match(section, /Course-completion certificates issued by LinkedIn Learning/);
  assert.equal((section.match(/<article>/g) ?? []).length, 8);
  for (const course of certifications) {
    assert.ok(section.includes(`<h3>${course.title}</h3>`));
    assert.ok(section.includes(`dateTime="${course.completedAt}"`));
    const link = renderedLink(section, course.credentialUrl);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
    assert.ok(link.includes(`aria-label="View credential: ${course.title}"`));
  }
  const { route, content } = resolvePage('#certifications');
  assert.equal(route.section, 'certifications');
  assert.match(renderToStaticMarkup(content), /Courses &amp; Certifications/);
});

test('skills render six categories and accessible qualifications without redundant lists', () => {
  const section = home.slice(home.indexOf('<section id="skills"'), home.indexOf('<section id="certifications"'));
  const headings = [...section.matchAll(/<h3>([^<]+)<\/h3>/g)].map(match => match[1]);
  assert.deepEqual(headings, ['Languages', 'Databases', 'Business Intelligence', 'Data Engineering', 'Cloud &amp; Analytics Tools', 'Development &amp; CI/CD']);
  const skills = [...section.matchAll(/<li>(?:<a\b[^>]*>)?([^<]+)/g)].map(match => match[1]);
  assert.equal(skills.length, 24);
  assert.equal(new Set(skills).size, skills.length);
  for (const skill of ['Apache Airflow', 'dbt', 'Azure Data Factory', 'Microsoft Fabric']) {
    assert.ok(section.includes(`<li>${skill}<span class="skill-qualification">Coursework</span></li>`));
  }
  assert.ok(section.includes('<li>ETL/ELT<span class="skill-qualification">ELT foundations</span></li>'));
  assert.ok(section.includes('<li>PostgreSQL<span class="skill-qualification">Foundations</span></li>'));
  assert.ok(section.includes('<li>Spark SQL<span class="skill-qualification">Foundations</span></li>'));
  assert.doesNotMatch(section, /<sup|skills-note/);
  assert.doesNotMatch(section, /skills-learning|learning-groups|Learning &amp; familiarity|Completed courses|Additional familiarity|Project work/);
});

test('skill evidence maps existing unqualified skills to accessible public case-study links without click instrumentation', async () => {
  const expected = {
    SQL: 'sql-server-data-warehouse', Python: 'urban-mobility-data-platform', JavaScript: 'finmate',
    'SQL Server': 'sql-server-data-warehouse', MongoDB: 'finmate', 'Power BI': 'ecommerce-power-bi-analytics',
    'Data Warehousing': 'sql-server-data-warehouse', 'Dimensional Modeling': 'sql-server-data-warehouse',
    PySpark: 'urban-mobility-data-platform', Databricks: 'urban-mobility-data-platform',
    React: 'finmate', 'Node.js': 'finmate',
  };
  assert.deepEqual(skillEvidence, expected);
  const { default: Skills } = await vite.ssrLoadModule('/src/components/Skills.jsx');
  const links = elements(Skills()).filter(element => element.type === 'a');
  assert.equal(links.length, Object.keys(expected).length);
  assert.equal(new Set(links.map(link => link.props.children)).size, links.length);
  const names = skillGroups.flatMap(group => group.skills);
  for (const [skill, slug] of Object.entries(expected)) {
    assert.ok(names.includes(skill));
    assert.equal(skillQualifications[skill], undefined, 'Qualified learning topics must not gain proficiency implications');
    const { project } = resolvePage(`#/projects/${slug}`);
    assert.ok(project && project.listed !== false && project.category !== 'Archive');
    const link = links.find(element => element.props.children === skill);
    assert.equal(link.props.href, `#/projects/${slug}`);
    assert.equal(link.props['aria-label'], `${skill}: project evidence in ${project.title}`);
    assert.equal(link.props.onClick, undefined, 'Skill links rely on existing route-driven views');
    assert.equal(link.props.target, undefined, 'Internal evidence stays in the same tab');
  }
  assert.match(home, /Underlined skills link to project evidence/);
});

test('privacy choices are equally styled, non-modal, and permanently available in the footer', () => {
  assert.match(home, /<aside[^>]*aria-labelledby="privacy-heading"/);
  assert.match(home, /<button[^>]*class="btn-secondary"[^>]*>Accept Analytics<\/button>/);
  assert.match(home, /<button[^>]*class="btn-secondary"[^>]*>Reject Analytics<\/button>/);
  assert.match(home, /<summary>Privacy notice<\/summary>/);
  assert.match(home, /Privacy Settings<\/button>/);
  assert.doesNotMatch(home, /aria-modal|googletagmanager\.com\/gtm\.js|<iframe/);
});

test('existing interaction handlers emit one structured event per activation without changing link behavior', async () => {
  const { analytics } = await vite.ssrLoadModule('/src/analytics/index.js');
  const { projects } = await vite.ssrLoadModule('/src/content/projects.js');
  const finmate = projects.find(project => project.slug === 'finmate');
  const original = analytics.track;
  const calls = [];
  analytics.track = (event, parameters) => calls.push({ event, parameters });
  function visit(node, found = []) {
    if (Array.isArray(node)) node.forEach(child => visit(child, found));
    else if (node && typeof node === 'object') {
      if (node.props?.onClick) found.push(node);
      visit(node.props?.children, found);
    }
    return found;
  }
  try {
    for (const [path, props] of [
      ['Hero', {}], ['Contact', {}], ['Certifications', {}],
      ['projects/ProjectCard', { project: finmate }],
      ['projects/ProjectLinks', { project: finmate, includeOverview: true }],
    ]) {
      const { default: Component } = await vite.ssrLoadModule(`/src/components/${path}.jsx`);
      const links = visit(Component(props));
      assert.ok(links.length > 0);
      for (const link of links) {
        const before = calls.length;
        let prevented = false;
        link.props.onClick({ preventDefault() { prevented = true; } });
        assert.equal(calls.length, before + 1, `${path}: one event per activation`);
        assert.equal(prevented, false, 'analytics must not cancel navigation');
        assert.ok(link.props.href);
        assert.ok(calls.at(-1).parameters.link_location);
      }
    }
    assert.ok(calls.some(call => call.event === 'resume_view'));
    assert.ok(calls.some(call => call.event === 'contact_click' && call.parameters.contact_method === 'email'));
    assert.equal(calls.filter(call => call.event === 'certificate_view').length, 8);
    assert.ok(calls.some(call => call.event === 'github_click' && call.parameters.project_id === finmate.id));
    assert.doesNotMatch(JSON.stringify(calls), /mailto:|@|resume_download/);
  } finally { analytics.track = original; }
});

test('the homepage features the approved four projects in order', () => {
  const start = home.indexOf('>Selected work</h2>');
  const end = home.indexOf('>Additional work</h2>');
  assert.ok(start >= 0 && end > start);
  const featuredMarkup = home.slice(start, end);
  const headings = [...featuredMarkup.matchAll(/<h3><a\b[^>]*>([^<]+)<\/a><\/h3>/g)].map(match => match[1]);
  assert.deepEqual(headings, featured.map(([, title]) => title));
  assert.match(home.slice(end), /<h3><a\b[^>]*>Finmate<\/a><\/h3>/);
  assert.doesNotMatch(home, /Sales &amp; Inventory Analysis/);
});

test('selected work preserves approved evidence and labels diagram previews without implying thumbnail readability', async () => {
  const { featuredProjects } = await vite.ssrLoadModule('/src/content/projects.js');
  const { default: ProjectCard } = await vite.ssrLoadModule('/src/components/projects/ProjectCard.jsx');
  for (const [index, project] of featuredProjects.entries()) {
    const media = project.cover ?? project.caseStudy.sections.find(section => section.media).media;
    const html = renderToStaticMarkup(createElement(ProjectCard, { project, index, prominent: true }));
    assert.equal((html.match(/<figure\b/g) ?? []).length, 1);
    const wideDiagram = media.diagram && media.width / media.height > 3;
    if (wideDiagram) {
      assert.doesNotMatch(html, /<img\b/);
      assert.match(html, /Architecture reference/);
    } else {
      assert.equal((html.match(/<img\b/g) ?? []).length, 1);
      const image = html.match(/<img\b[^>]*>/)[0];
      for (const [attribute, value] of Object.entries({ src: media.src, alt: media.alt, width: media.width, height: media.height })) {
        assert.ok(image.includes(`${attribute}="${value}"`));
      }
      assert.match(image, /loading="lazy"/);
    }
    if (media.diagram) assert.match(html, /Full diagram and readable labels in the case study/);
    assert.ok(html.includes(`<figcaption>${media.caption}</figcaption>`));
    assert.equal(html.includes('project-card--lead'), index === 0);
    assert.doesNotMatch(html, /project-cover-icon|data-artwork/);
    renderedLink(html, `#/projects/${project.slug}`);
    renderedLink(html, project.githubUrl);
  }
  const section = home.slice(home.indexOf('<section id="projects"'), home.indexOf('<section id="about"'));
  assert.match(section, /Data With Baraa guided warehouse project/);
  assert.match(section, /Year and Category both set to All/);
  assert.match(section, /Proposed architecture.*planned system/);
});

test('editorial project cards remain usable without optional visual evidence', async () => {
  const { default: ProjectCard } = await vite.ssrLoadModule('/src/components/projects/ProjectCard.jsx');
  const project = { id: 'fixture', slug: 'fixture', title: 'Text-only project', category: 'Engineering', summary: 'A synthetic rendering fixture.', stack: ['SQL'] };
  const html = renderToStaticMarkup(createElement(ProjectCard, { project, prominent: true }));
  assert.match(html, /Text-only project/);
  assert.match(html, /A synthetic rendering fixture/);
  assert.doesNotMatch(html, /<figure|<img/);
  renderedLink(html, '#/projects/fixture');
});

test('public cards use concise evidence-backed summaries and categories without changing status data', async () => {
  const { projects } = await vite.ssrLoadModule('/src/content/projects.js');
  const markup = home.slice(home.indexOf('<section id="projects"'), home.indexOf('<section id="about"'));
  assert.equal((markup.match(/<article\b/g) ?? []).length, 5);
  assert.doesNotMatch(markup, /project-status|>Completed<|>In Progress</);
  const listed = projects.filter(project => project.listed !== false);
  assert.deepEqual(listed.map(project => project.status), ['Completed', 'Completed', 'In Progress', 'Completed', 'Completed']);
  for (const project of listed) {
    assert.ok(project.cardSummary && project.cardSummary.split(/\s+/).length < 30);
    assert.ok(markup.includes(project.cardSummary));
    assert.ok(markup.includes(project.category));
    renderedLink(markup, `#/projects/${project.slug}`);
    renderedLink(markup, project.githubUrl);
  }
  assert.match(listed[0].cardSummary, /Guided.*dimensional views/);
  assert.match(listed[1].cardSummary, /historical Olist.*delivered item value/);
  assert.match(listed[2].cardSummary, /prototype.*Delta.*file-level/);
  assert.match(listed[3].cardSummary, /Historical Toronto.*inspection and finding grains/);
  assert.match(listed[4].cardSummary, /investment workflows.*academic team/);
});

test('related projects form complementary public relationships and each case study offers current next actions', async () => {
  const { projects } = await vite.ssrLoadModule('/src/content/projects.js');
  const expected = {
    'sql-server-data-warehouse': ['ecommerce-power-bi-analytics', 'urban-mobility-data-platform'],
    'ecommerce-power-bi-analytics': ['sql-server-data-warehouse'],
    'urban-mobility-data-platform': ['sql-server-data-warehouse'],
    finmate: [],
  };
  for (const [slug, related] of Object.entries(expected)) {
    const { project, content } = resolvePage(`#/projects/${slug}`);
    assert.deepEqual(project.caseStudy.relatedProjects ?? [], related);
    assert.equal(new Set(related).size, related.length);
    assert.ok(!related.includes(slug));
    const html = renderToStaticMarkup(content);
    const start = html.indexOf('<h2>Related projects');
    const end = html.indexOf('<section class="detail-section case-study-next"');
    assert.ok(end >= 0);
    if (related.length) assert.ok(start >= 0 && end > start);
    else assert.equal(start, -1, 'Projects without a relevant relationship must not render an empty heading');
    const section = html.slice(start, end);
    assert.equal((section.match(/<a\b/g) ?? []).length, related.length);
    for (const target of related) {
      assert.ok(projects.some(candidate => candidate.slug === target && candidate.listed !== false
        && candidate.category !== 'Archive' && candidate.status !== 'Status unconfirmed'));
      renderedLink(section, `#/projects/${target}`);
    }
    const next = html.slice(end);
    assert.match(next, /<h2>Let’s connect<\/h2>/);
    assert.match(renderedLink(next, '#contact'), /class="btn-primary"/);
    const resume = renderedLink(next, pagesBase + 'resume/Abid_Sharier.pdf');
    assert.match(resume, /target="_blank"/);
    assert.match(resume, /rel="noopener noreferrer"/);
    assert.equal((next.match(/View Résumé \(PDF\)/g) ?? []).length, 1);
  }
  for (const slug of ['portfolio-website', 'sales-inventory-analysis']) {
    assert.doesNotMatch(renderToStaticMarkup(resolvePage(`#/projects/${slug}`).content), /Let’s connect|case-study-actions/);
  }
});

test('detail next actions and related links emit one approved event per activation without blocking navigation', async () => {
  const { analytics } = await vite.ssrLoadModule('/src/analytics/index.js');
  const { default: ProjectPage } = await vite.ssrLoadModule('/src/pages/ProjectPage.jsx');
  const { projects } = await vite.ssrLoadModule('/src/content/projects.js');
  const original = analytics.track;
  const calls = [];
  analytics.track = (event, parameters) => calls.push({ event, parameters });
  try {
    for (const project of projects.filter(project => project.listed !== false)) {
      const beforeRender = calls.length;
      const nodes = elements(ProjectPage({ project }));
      assert.equal(calls.length, beforeRender, 'Rendering must not emit analytics');
      const next = nodes.find(node => node.props.className === 'case-study-actions');
      const actions = elements(next).filter(node => node.props.onClick);
      assert.equal(actions.length, 2);
      for (const link of nodes.filter(node => node.props.onClick)) {
        const count = calls.length;
        let prevented = false;
        link.props.onClick({ preventDefault() { prevented = true; } });
        assert.equal(calls.length, count + 1);
        assert.equal(prevented, false);
        assert.equal(calls.at(-1).parameters.link_location, 'project_detail');
      }
      const contact = actions.find(node => node.props.href === '#contact');
      const resume = actions.find(node => node.props.href === pagesBase + 'resume/Abid_Sharier.pdf');
      assert.ok(contact && resume);
      contact.props.onClick();
      resume.props.onClick();
      assert.deepEqual(calls.slice(-2), [
        { event: 'navigation_click', parameters: { destination: 'contact', link_location: 'project_detail' } },
        { event: 'resume_view', parameters: { resume_type: 'pdf', link_location: 'project_detail' } },
      ]);
    }
    assert.doesNotMatch(JSON.stringify(calls), /resume_download|mailto:|@|https?:|skills/);
  } finally { analytics.track = original; }
});

test('the homepage links to the matching case studies and project repositories', () => {
  for (const [slug, title, repo] of featured) {
    const href = `#/projects/${slug}`;
    renderedLink(home, href);
    const { content } = resolvePage(href);
    const detail = renderToStaticMarkup(content);
    assert.match(detail, /<h1\b[^>]*tabindex="-1"/i);
    assert.ok(detail.includes(`>${title}</h1>`), `Unexpected detail page for ${slug}`);
    renderedLink(detail, '#projects');
    const repoUrl = `https://github.com/AbidsTent/${repo}`;
    for (const html of [home, detail]) {
      const link = renderedLink(html, repoUrl);
      assert.match(link, /target="_blank"/);
      assert.match(link, /rel="noopener noreferrer"/);
    }
  }
  const archive = renderToStaticMarkup(resolvePage('#/project/sales-inventory-analysis').content);
  assert.match(archive, /Sales &amp; Inventory Analysis/);
});

test('Finmate presents a completed academic team project in Additional Work with verified limits', () => {
  const { project, content } = resolvePage('#/projects/finmate');
  assert.equal(project.id, 1);
  assert.equal(project.status, 'Completed');
  assert.ok(!project.featured);
  assert.equal(project.demoUrl, null);
  assert.match(project.summary, /academic team project/);
  const html = renderToStaticMarkup(content);
  assert.match(html, />Completed<\/span>/);
  assert.match(html, /Investment records/);
  assert.match(html, /prices entered by the user/);
  assert.match(html, /JWT authentication, bcrypt password hashing/);
  assert.match(html, /browser localStorage/);
  assert.match(html, /individual feature ownership still needs confirmation/);
  assert.match(html, /My verified contributions/);
  assert.match(html, /Repository commits under my account/);
  assert.doesNotMatch(html, /Status unconfirmed|<video|review-assets\/|\.mp4/);
  renderedLink(html, 'https://github.com/AbidsTent/finmate');
  const additional = home.slice(home.indexOf('>Additional work</h2>'), home.indexOf('<section id="about"'));
  assert.match(additional, />Finmate<\/a>/);
  assert.doesNotMatch(additional, /project-status|>Completed<\/span>/);
});

test('Finmate foregrounds scoped contributions and keeps a concise, complete academic case study', () => {
  const { project, content } = resolvePage('#/projects/finmate');
  const { caseStudy } = project;
  const html = renderToStaticMarkup(content);
  assert.match(caseStudy.executiveSummary, /completed academic team application/);
  assert.match(caseStudy.executiveSummary, /Express REST API and MongoDB persistence/);
  assert.match(caseStudy.executiveSummary, /per-user Socket.IO notifications for expense changes/);
  assert.ok(!home.includes(caseStudy.executiveSummary), 'Detail refinements must not replace Additional Work card copy');
  const headings = [...html.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(match => match[1]);
  assert.deepEqual(headings, [
    'Executive summary', 'Technology', 'My verified contributions', 'Dashboard and budget',
    'Expense management', 'Investment records', 'Technical architecture',
    'Expense notifications and demonstration', 'Scope &amp; Validation', 'Resources', 'Let’s connect',
  ]);
  assert.equal(new Set(headings).size, headings.length);
  assert.equal(new Set(caseStudy.sections.map(section => section.id)).size, caseStudy.sections.length);
  assert.ok(caseStudy.sections.every(section => section.title.trim() && section.body.trim()));
  assert.ok(!caseStudy.metrics?.length);
  assert.doesNotMatch(html, /Project metrics/);
  const notifications = caseStudy.sections.find(section => section.id === 'expense-notifications');
  assert.match(notifications.body, /expense:changed.*user-specific Socket.IO rooms/);
  assert.match(notifications.body, /expense-page listener reloads records/);
  assert.match(notifications.body, /previously reviewed local walkthrough.*two open tabs/);
  const scope = caseStudy.sections.find(section => section.id === 'scope-and-validation');
  assert.match(scope.body, /do not establish ownership of account authentication or original expense CRUD/);
  assert.match(scope.body, /Public deployment and production security hardening require separate validation/);
  assert.match(scope.body, /empty dashboard and blank forms, not financial outcomes/);
});

test('Finmate contribution citations resolve to the three verified commits and a pinned architecture source', () => {
  const { project, content } = resolvePage('#/projects/finmate');
  const { sections, resources } = project.caseStudy;
  const html = renderToStaticMarkup(content);
  const contributions = sections.find(section => section.id === 'verified-contributions');
  assert.equal(contributions.evidenceStatus, 'VERIFIED');
  assert.equal(contributions.bullets.length, 3);
  assert.match(contributions.bullets[0], /2120f72.*React investment forms, table and summary components/);
  assert.match(contributions.bullets[1], /c19f4e2.*investment API routes.*Mongoose investment model/);
  assert.match(contributions.bullets[2], /cb8e0a8.*authenticated Socket.IO user rooms.*expense-page listener/);
  const expected = [
    'commit/2120f72a7f4526da9b6a05b660f2ac01547bf5ad',
    'commit/c19f4e2aa004ccde2d0c67a70c0a251f3b339afd',
    'commit/cb8e0a8ea9a82af503548634767901d45a607713',
    'blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/server.js',
  ];
  assert.deepEqual(resources.map(resource => resource.url), expected.map(path => `https://github.com/AbidsTent/finmate/${path}`));
  const ids = resources.map(resource => resource.id);
  assert.equal(new Set(ids).size, resources.length);
  for (const section of sections) {
    for (const id of section.evidenceIds ?? []) assert.ok(ids.includes(id), `Unresolved Finmate citation: ${id}`);
  }
  assert.deepEqual(contributions.evidenceIds, ids.slice(0, 3));
  for (const resource of resources) {
    const link = renderedLink(html, resource.url);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  renderedLink(html, 'https://github.com/AbidsTent/finmate');
});

test('warehouse case study exposes only qualified structural metrics and a complete technical narrative', () => {
  const { project, content } = resolvePage('#/projects/sql-server-data-warehouse');
  const { caseStudy } = project;
  const html = renderToStaticMarkup(content);
  assert.equal(project.id, 6);
  assert.equal(project.status, 'Completed');
  assert.equal(project.featured, true);
  assert.equal(project.demoUrl, null);
  assert.deepEqual(caseStudy.metrics.map(({ value, label }) => [value, label]), [
    ['6', 'Source CSV inputs'], ['3', 'Warehouse layers'],
    ['2', 'Gold dimension views'], ['1', 'Gold sales fact view'],
  ]);
  assert.ok(caseStudy.metrics.every(metric => metric.qualifier.trim() && metric.evidenceIds.length));
  assert.match(caseStudy.metrics[0].qualifier, /two source systems/);
  assert.match(caseStudy.metrics[2].qualifier, /Customer and product analytical views/);
  assert.match(caseStudy.metrics[3].qualifier, /Sales-detail view/);
  assert.match(caseStudy.executiveSummary, /six CRM\/ERP CSV inputs/);
  assert.match(caseStudy.executiveSummary, /Bronze, Silver and Gold/);
  assert.match(caseStudy.executiveSummary, /T-SQL transformations/);
  assert.match(caseStudy.executiveSummary, /dimension views and a sales fact view/);
  assert.match(caseStudy.executiveSummary, /analytical SQL and a saved Power BI report/);
  const headings = [...html.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(match => match[1]);
  assert.deepEqual(headings, [
    'Executive summary', 'Project metrics', 'Technology',
    'Problem and architecture', 'Bronze: full-refresh ingestion', 'Silver: cleaning and standardization',
    'Gold: analytical views and grain', 'Data-quality checks', 'Analytical outputs and deliverables',
    'Engineering considerations', 'Recorded contribution and guided context', 'Scope &amp; Validation',
    'Potential applications', 'Resources', 'Related projects', 'Let’s connect',
  ]);
  assert.equal(new Set(headings).size, headings.length);
  const bodies = caseStudy.sections.map(section => section.body);
  assert.equal(new Set(bodies).size, bodies.length);
  assert.ok(caseStudy.sections.every(section => section.title.trim() && section.body.trim()));
  for (const technique of ['BULK INSERT', 'ROW_NUMBER', 'LEAD', 'TRY_CONVERT', 'COUNT(DISTINCT order_id)', 'NULLIF', 'LAG', 'DENSE_RANK']) {
    assert.ok(html.includes(technique), `Missing supported warehouse technique: ${technique}`);
  }
  assert.equal((html.match(/<figure\b/g) ?? []).length, 1);
  assert.match(html, /View diagram at full size/);
  assert.doesNotMatch(html, /executive_dashboard\.png|Data_integration\.png|data_mart\.png|\$29\.35M|60,398|27,657/);
  assert.ok(!home.includes(caseStudy.executiveSummary), 'The extended narrative must not replace homepage card copy');
});

test('warehouse evidence uses unique source records and resolves all citations to pinned DWH references', () => {
  const { project, content } = resolvePage('#/projects/sql-server-data-warehouse');
  const { resources, sections, metrics } = project.caseStudy;
  const html = renderToStaticMarkup(content);
  const ids = resources.map(resource => resource.id);
  assert.equal(resources.length, 9);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(resources.map(resource => resource.url)).size, resources.length);
  const sectionIds = sections.map(section => section.id);
  assert.equal(new Set(sectionIds).size, sectionIds.length);
  assert.equal(new Set(metrics.map(metric => metric.id)).size, metrics.length);
  for (const record of [...sections, ...metrics]) {
    assert.ok(record.evidenceIds.length > 0);
    for (const id of record.evidenceIds) assert.ok(ids.includes(id), `Unresolved warehouse citation: ${id}`);
  }
  for (const resource of resources) {
    const url = new URL(resource.url);
    assert.equal(url.origin, 'https://github.com');
    assert.equal(url.username, '');
    assert.equal(url.password, '');
    assert.match(url.pathname, /^\/AbidsTent\/DWH-Project\/(?:blob|tree)\/25b37b78548f5d943b4d9b157a8c016c1dbeae2d\/|^\/AbidsTent\/DWH-Project\/commit\/ffae8ff90df4ffbf9aa5d5efb7ef29ffed50a9ba$/);
    const link = renderedLink(html, resource.url);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  const architecture = sections.find(section => section.media)?.media;
  assert.ok(architecture.sourceUrl.endsWith('/e47ee27631ea8b90b074e42e1932c58c9213a8d8/docs/Architecture%20diagram.svg'));
  renderedLink(html, architecture.sourceUrl);
  renderedLink(html, 'https://github.com/AbidsTent/DWH-Project');
});

test('warehouse attribution and validation scope stay accurate with detailed reproducibility notes in documentation', async () => {
  const { project } = resolvePage('#/projects/sql-server-data-warehouse');
  const sections = new Map(project.caseStudy.sections.map(section => [section.id, section]));
  assert.match(project.caseStudy.executiveSummary, /Data With Baraa/);
  const contribution = sections.get('recorded-contribution');
  assert.equal(contribution.evidenceStatus, 'DOCUMENTED');
  assert.match(contribution.body, /Commit ffae8ff under AbidsTent adds/);
  assert.match(contribution.body, /design remains credited to the guide/);
  assert.match(sections.get('data-quality').body, /inspection queries support manual review/);
  const validation = sections.get('verification-limits');
  assert.equal(validation.title, 'Scope & Validation');
  assert.match(validation.body, /educational, full-refresh batch project/);
  assert.match(validation.body, /execution, passing quality-query results and Power BI Desktop refresh were not independently validated/);
  assert.match(validation.body, /source-schema inconsistency requires reconciliation/);
  const verification = await readFile(new URL('docs/CONTENT_VERIFICATION.md', root), 'utf8');
  assert.match(verification, /bronze\.crm_cust_info\.cust_id/);
  assert.match(verification, /`cst_id` from that table/);
  assert.equal(sections.get('potential-applications').evidenceStatus, 'PROPOSED');
  assert.match(sections.get('potential-applications').body, /could support/);
});

test('Olist case study distinguishes saved pages from KPI cards and preserves its actual report figure', () => {
  const { project, content } = resolvePage('#/projects/ecommerce-power-bi-analytics');
  const { caseStudy } = project;
  const html = renderToStaticMarkup(content);
  assert.equal(project.id, 7);
  assert.equal(project.status, 'Completed');
  assert.equal(project.featured, true);
  assert.deepEqual(caseStudy.metrics.map(({ value, label }) => [value, label]), [
    ['2', 'Saved report pages'], ['4', 'Executive Overview KPI cards'],
  ]);
  assert.match(caseStudy.metrics[0].qualifier, /Executive Overview and Page 1/);
  for (const metric of caseStudy.metrics) assert.ok(metric.qualifier.trim());
  const headings = [...html.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(match => match[1]);
  assert.deepEqual(headings, [
    'Executive summary', 'Project metrics', 'Technology', 'Business questions',
    'Data preparation and model', 'KPI definitions and grain', 'Executive Overview',
    'Historical findings', 'Potential reporting uses', 'Scope &amp; Validation', 'Resources', 'Related projects', 'Let’s connect',
  ]);
  assert.equal(new Set(headings).size, headings.length);
  assert.ok(!home.includes(caseStudy.executiveSummary), 'Extended detail copy must not change homepage cards');
  const media = caseStudy.sections.flatMap(section => section.media ? [section.media] : []);
  assert.equal(media.length, 1);
  assert.deepEqual(media[0], project.cover);
  assert.deepEqual([media[0].width, media[0].height], [1828, 1026]);
  assert.match(media[0].caption, /historical Olist.*Year and Category both set to All/);
  assert.equal((html.match(/<figure\b/g) ?? []).length, 1);
  const image = html.match(/<img\b[^>]*>/g).find(tag => tag.includes('olist-executive-overview.png'));
  assert.ok(image.includes('loading="lazy"') && image.includes('decoding="async"'));
  assert.ok(image.includes(`alt="${media[0].alt}"`));
  renderedLink(html, media[0].src);
  assert.match(html, /Open full-size screenshot/);
});

test('Olist citations resolve to unique pinned sources with safe external links', () => {
  const { project, content } = resolvePage('#/projects/ecommerce-power-bi-analytics');
  const { resources, sections, metrics } = project.caseStudy;
  const html = renderToStaticMarkup(content);
  const ids = resources.map(resource => resource.id);
  assert.equal(new Set(ids).size, resources.length);
  assert.equal(new Set(resources.map(resource => resource.url)).size, resources.length);
  assert.equal(new Set(sections.map(section => section.id)).size, sections.length);
  assert.equal(new Set(metrics.map(metric => metric.id)).size, metrics.length);
  for (const record of [...sections, ...metrics]) {
    assert.ok(record.evidenceIds.length > 0);
    for (const id of record.evidenceIds) assert.ok(ids.includes(id), `Unresolved Olist citation: ${id}`);
  }
  const figure = sections.find(section => section.media).media;
  for (const url of [...resources.map(resource => resource.url), figure.sourceUrl]) {
    assert.match(url, /^https:\/\/github\.com\/AbidsTent\/ecommerce-powerbi-analytics\/blob\/cb0bbf1e114faed20269d029df4c223fa6202c76\//);
    const link = renderedLink(html, url);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  for (const path of ['docs/data_model.md', 'docs/metrics_and_dax.md', 'docs/data_quality.md', 'docs/insights.md', 'Olist_Ecommerce_Analytics.pbix']) {
    assert.ok(resources.some(resource => resource.url.endsWith('/' + path)), `Missing Olist source: ${path}`);
  }
  renderedLink(html, 'https://github.com/AbidsTent/ecommerce-powerbi-analytics');
});

test('Olist explains metric grain, historical findings and material validation limits without claiming measured impact', () => {
  const { project } = resolvePage('#/projects/ecommerce-power-bi-analytics');
  const sections = new Map(project.caseStudy.sections.map(section => [section.id, section]));
  const copy = id => [sections.get(id).body, ...(sections.get(id).bullets ?? [])].join(' ');
  assert.match(copy('preparation-and-model'), /order_id and order_item_id/);
  assert.match(copy('preparation-and-model'), /Count distinct order IDs/);
  assert.match(copy('preparation-and-model'), /left outer category merge/);
  assert.match(copy('kpi-definitions'), /excluding freight/);
  assert.match(copy('kpi-definitions'), /not recognized accounting revenue/);
  assert.match(copy('kpi-definitions'), /across statuses/);
  assert.match(copy('kpi-definitions'), /delivered item revenue divided by delivered orders/);
  const findings = copy('historical-findings');
  assert.match(findings, /full historical dataset, with Year and Category set to All/);
  assert.equal(sections.get('historical-findings').bullets.length, 3);
  for (const observation of ['São Paulo (SP)', 'Rio de Janeiro (RJ)', 'Health Beauty', 'R$1.23M', 'November 2017', 'R$987.8K', 'partial months']) {
    assert.ok(findings.includes(observation), `Missing scoped historical observation: ${observation}`);
  }
  const limits = copy('scope-and-validation');
  assert.match(limits, /insight panel stays fixed/);
  assert.match(limits, /not evaluated DAX/);
  assert.match(limits, /relationship settings, slicer propagation, category-contribution denominators and refresh/);
  assert.match(limits, /CSV reconciliations were not rerun/);
  assert.equal(sections.get('reporting-uses').evidenceStatus, 'PROPOSED');
  assert.match(copy('reporting-uses'), /could support/);
  assert.match(copy('reporting-uses'), /not measured improvements/);
});

test('Urban case study presents implemented notebook components without changing its card or progress status', () => {
  const { project, content } = resolvePage('#/projects/urban-mobility-data-platform');
  const html = renderToStaticMarkup(content);
  assert.equal(project.id, 8);
  assert.equal(project.featured, true);
  assert.equal(project.status, 'In Progress');
  assert.equal(project.demoUrl, null);
  assert.match(project.summary, /lakehouse pipeline prototype/);
  assert.match(project.caseStudy.executiveSummary, /Databricks and PySpark lakehouse pipeline prototype/);
  assert.match(project.caseStudy.executiveSummary, /Bronze\/Silver\/Gold Delta Lake processing/);
  assert.match(project.caseStudy.executiveSummary, /Spark SQL/);
  assert.ok(home.includes(project.cardSummary));
  assert.ok(!home.includes(project.summary), 'Detail summary must not replace the existing homepage card');
  assert.ok(!home.includes(project.caseStudy.executiveSummary));
  const headings = [...html.matchAll(/<h2\b[^>]*>([^<]+)<\/h2>/g)].map(match => match[1]);
  assert.deepEqual(headings, [
    'Executive summary', 'Technology', 'Engineering problem and scope', 'Data source and profiling',
    'Bronze and Silver processing', 'Gold analytical modeling', 'Manifest and ingestion control',
    'Pipeline validation and reconciliation', 'Proposed architecture',
    'Deliverables and potential applications', 'Scope &amp; Validation', 'Resources', 'Related projects', 'Let’s connect',
  ]);
  assert.equal(new Set(headings).size, headings.length);
  assert.ok(!project.caseStudy.metrics?.length);
  assert.doesNotMatch(html, /Project metrics|3[,.]47|3,475|540,149|15\.54%|89,001,305|59,362,208/);
});

test('Urban quality, source control and reconciliation descriptions preserve implemented boundaries', () => {
  const { project } = resolvePage('#/projects/urban-mobility-data-platform');
  const sections = new Map(project.caseStudy.sections.map(section => [section.id, section]));
  const copy = id => [sections.get(id).body, ...(sections.get(id).bullets ?? [])].join(' ');
  assert.match(copy('source-profiling'), /Vendor-level missingness.*payment code/);
  assert.match(copy('bronze-and-silver'), /Missing pickup or dropoff timestamps and negative durations trigger quarantine/);
  assert.match(copy('bronze-and-silver'), /Zero-distance trips and negative fares are flagged and retained/);
  for (const target of ['dim_date', 'dim_zone', 'fact_yellow_trip', 'agg_monthly_kpi', 'agg_daily_pickup_zone']) {
    assert.ok(copy('gold-model').includes(target), `Missing implemented Gold target: ${target}`);
  }
  assert.match(copy('gold-model'), /Out-of-month records are preserved separately/);
  assert.match(copy('gold-model'), /not operator net revenue or profit/);
  const controls = copy('manifest-control');
  assert.match(controls, /SHA-256.*Delta MERGE/);
  assert.match(controls, /should_process=false/);
  assert.match(controls, /changed file for a published month is blocked/);
  assert.match(controls, /does not itself orchestrate/);
  assert.match(copy('reconciliation'), /Bronze as Silver plus quarantine, and Silver as Gold fact plus out-of-month/);
  assert.match(copy('reconciliation'), /decimal-cast/);
  const limits = copy('scope-and-validation');
  assert.match(limits, /full-table overwrites, not row-level CDC or multi-month/);
  assert.match(limits, /All nine notebooks lack saved code-cell outputs/);
  assert.match(limits, /Jobs task configuration/);
  assert.match(limits, /Multi-month processing, failure recovery, CI and downstream Power BI reporting remain future scope/);
  assert.equal(sections.get('proposed-architecture').evidenceStatus, 'PROPOSED');
  assert.match(copy('deliverables-and-uses'), /aggregates in Spark before collecting/);
  assert.match(copy('deliverables-and-uses'), /could support/);
  assert.match(copy('deliverables-and-uses'), /no particular demand pattern or operational improvement is claimed/);
});

test('Urban evidence resolves to pinned sources and preserves the original proposed diagram', () => {
  const { project, content } = resolvePage('#/projects/urban-mobility-data-platform');
  const { sections, resources } = project.caseStudy;
  const html = renderToStaticMarkup(content);
  const ids = resources.map(resource => resource.id);
  assert.equal(new Set(ids).size, resources.length);
  assert.equal(new Set(resources.map(resource => resource.url)).size, resources.length);
  assert.equal(new Set(sections.map(section => section.id)).size, sections.length);
  for (const section of sections) {
    assert.ok(section.title.trim() && section.body.trim() && section.evidenceIds.length);
    for (const id of section.evidenceIds) assert.ok(ids.includes(id), `Unresolved Urban citation: ${id}`);
  }
  for (const resource of resources) {
    const url = new URL(resource.url);
    assert.equal(url.origin, 'https://github.com');
    assert.equal(url.username, '');
    assert.equal(url.password, '');
    assert.match(url.pathname, /^\/AbidsTent\/urban-mobility-data-platform\/(?:blob\/861ec6750edff728994c5d437370840a96fa34f4\/(?:notebooks|docs)\/|commit\/e62e24a8d1af31e367499050bdf2bb23845a87a0$)/);
    const link = renderedLink(html, resource.url);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  assert.ok(resources.some(resource => resource.url.endsWith('/commit/e62e24a8d1af31e367499050bdf2bb23845a87a0')));
  const figures = sections.flatMap(section => section.media ? [section.media] : []);
  assert.equal(figures.length, 1);
  assert.deepEqual([figures[0].width, figures[0].height, figures[0].diagram], [2107, 369, true]);
  assert.match(figures[0].caption, /Proposed architecture.*planned system/);
  assert.ok(figures[0].sourceUrl.endsWith('/811af309b917548f25b5b6a59c2bc812beec2327/docs/architecture.md'));
  renderedLink(html, figures[0].sourceUrl);
  renderedLink(html, 'https://github.com/AbidsTent/urban-mobility-data-platform');
  assert.equal((html.match(/<figure\b/g) ?? []).length, 1);
  assert.match(html, /View diagram at full size/);
});

test('Finmate uses the three reviewed local screenshots with captions, alt text and implementation sources', async () => {
  const { project, content } = resolvePage('#/projects/finmate');
  const media = project.caseStudy.sections.flatMap(section => section.media ? [section.media] : []);
  const expected = [
    ['new-account-dashboard.webp', 1010, 598, '02:43.500', 'frontend/src/pages/Home.jsx'],
    ['expense-entry.webp', 500, 372, '01:40.000', 'frontend/src/pages/Expenses.jsx'],
    ['investment-entry.webp', 612, 458, '01:40.000', 'frontend/src/components/investments/InvestmentForm.jsx'],
  ];
  const html = renderToStaticMarkup(content);
  assert.equal(media.length, expected.length);
  assert.equal((html.match(/<figure\b/g) ?? []).length, 3);
  for (const [index, [filename, width, height, timestamp, source]] of expected.entries()) {
    const figure = media[index];
    assert.deepEqual([figure.width, figure.height], [width, height]);
    assert.ok(figure.alt.length > 20);
    assert.ok(figure.caption.includes(timestamp));
    const image = html.match(/<img\b[^>]*>/g).find(tag => tag.includes(filename));
    assert.ok(image, `Missing screenshot ${filename}`);
    assert.match(image, /loading="lazy"/);
    assert.match(image, /decoding="async"/);
    assert.ok(image.includes(`width="${width}"`) && image.includes(`height="${height}"`));
    assert.ok(image.includes('src/assets/projects/finmate/'));
    const bytes = await readFile(new URL(`src/assets/projects/finmate/${filename}`, root));
    assert.equal(bytes.subarray(0, 4).toString(), 'RIFF');
    assert.equal(bytes.subarray(8, 12).toString(), 'WEBP');
    assert.equal(bytes.subarray(12, 16).toString(), 'VP8L');
    const dimensions = bytes.readUInt32LE(21);
    assert.deepEqual([(dimensions & 0x3fff) + 1, ((dimensions >>> 14) & 0x3fff) + 1], [width, height]);
    const link = renderedLink(html, `https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/${source}`);
    assert.match(link, /rel="noopener noreferrer"/);
  }
  assert.doesNotMatch(html, /<video|review-assets\/|\.mp4/);
});

test('invalid optional project URLs are omitted from rendered links', () => {
  const html = renderToStaticMarkup(createElement(ProjectLinks, {
    project: { slug: 'example', title: 'Example', githubUrl: '/wrong', demoUrl: 'javascript:alert(1)' },
    includeOverview: true,
  }));
  renderedLink(html, '#/projects/example');
  assert.doesNotMatch(html, /Source code|Live demo|javascript:|href="\/wrong"/);
});

test('an unknown project and an invalid route render the accessible 404', () => {
  for (const hash of ['#/projects/project-that-does-not-exist', '#/projects/nested/path']) {
    const html = renderToStaticMarkup(resolvePage(hash).content);
    assert.match(html, /<h1\b[^>]*tabindex="-1"[^>]*>Page not found<\/h1>/i);
    assert.match(html, />Browse projects<\/a>/);
    renderedLink(html, '#projects');
  }
});

test('the résumé action resolves under the Pages base and points to a PDF', async () => {
  const resumePath = 'resume/Abid_Sharier.pdf';
  const link = renderedLink(home, pagesBase + resumePath);
  assert.match(link, /target="_blank"/);
  assert.match(home, /View Résumé \(PDF\)/);
  const bytes = await readFile(new URL(`public/${resumePath}`, root));
  assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
});

test('featured case studies render their local media and attribution', async () => {
  const captions = [/Data With Baraa/, /Year and Category both set to All/, /Proposed architecture/, /2001–2023 historical archive/];
  for (const [index, [slug, , repo, file]] of featured.entries()) {
    const html = renderToStaticMarkup(resolvePage(`#/projects/${slug}`).content);
    const image = html.match(/<img\b[^>]*>/g)?.find(tag => tag.includes(file));
    assert.ok(image, `Missing rendered image for ${slug}`);
    const [, path] = image.match(/src="[^"]*\/(src\/assets\/[^"]+)"/) ?? [];
    assert.ok(path && path.endsWith(`/${file}`), `Media must reference a local asset: ${slug}`);
    assert.ok((await stat(new URL(path, root))).size > 0);
    assert.match(image, /alt="[^"]+"/);
    assert.match(html, captions[index]);
    assert.ok(html.includes(`https://github.com/AbidsTent/${repo}/blob/`), `Missing attribution: ${slug}`);
  }
  assert.match(home, /<img\b[^>]*olist-executive-overview\.png/);
  assert.match(home, /<img\b[^>]*alt="Portrait of Abid Sharier"/);
});

test('branding metadata points to local icons and a 1200 × 630 preview on the public URL', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  assert.match(html, /<link rel="icon" type="image\/svg\+xml"[^>]*href="\/branding\/favicon\.svg"/);
  assert.match(html, /<link rel="icon" type="image\/png"[^>]*href="\/branding\/favicon-32\.png"/);
  assert.match(await readFile(new URL('public/branding/favicon.svg', root), 'utf8'), /^<svg\b/);
  assert.ok((await stat(new URL('public/branding/favicon-32.png', root))).size > 0);
  assert.ok(html.includes(`property="og:url" content="${siteUrl}"`));
  assert.ok(html.includes(`property="og:image" content="${siteUrl}branding/social-preview.png"`));
  assert.match(html, /property="og:image:width" content="1200"/);
  assert.match(html, /property="og:image:height" content="630"/);
  const preview = await readFile(new URL('public/branding/social-preview.png', root));
  assert.equal(preview.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.deepEqual([preview.readUInt32BE(16), preview.readUInt32BE(20)], [1200, 630]);
});
