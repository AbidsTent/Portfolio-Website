import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createAnalytics, CONSENT_KEY, GA4_ID, GTM_ID, PRODUCTION_URL } from '../src/analytics/controller.js';

const project = { id: 1, slug: 'finmate', title: 'Finmate' };
const certificate = { id: 'learning-apache-airflow', title: 'Learning Apache Airflow' };

// Browser boundary fake: script insertion is the only network entry point used
// by the controller. No Google code executes and no real requests are made.
function browser({ url = PRODUCTION_URL, storage = new Map(), blockedStorage = false, referrer = '' } = {}) {
  const scripts = new Map();
  const requests = [];
  const initializations = [];
  const cookieWrites = [];
  const cookies = new Map([['portfolio_ga', 'test-client'], ['portfolio_ga_TF7QELTXMB', 'test-session'], ['other_app_cookie', 'keep']]);
  const listeners = new Map();
  const win = {
    location: Object.assign(new URL(url), { reloads: 0, reload() { this.reloads++; }, replace(value) { this.replaced = value; } }),
    localStorage: {
      getItem(key) { if (blockedStorage) throw Error('blocked'); return storage.get(key) ?? null; },
      setItem(key, value) { if (blockedStorage) throw Error('blocked'); storage.set(key, value); },
    },
    addEventListener(type, listener) { listeners.set(type, listener); },
    document: {
      referrer,
      head: { appendChild(script) {
        initializations.push([...win.dataLayer]);
        scripts.set(script.id, script);
        requests.push(script.src);
      } },
      createElement(tag) { assert.equal(tag, 'script'); return { remove() { scripts.delete(this.id); } }; },
      getElementById(id) { return scripts.get(id); },
      get cookie() { return [...cookies].map(([name, value]) => `${name}=${value}`).join('; '); },
      set cookie(value) { cookieWrites.push(value); cookies.delete(value.split('=')[0]); },
    },
  };
  return { win, storage, requests, initializations, cookieWrites, cookies, listeners };
}

function setup(options = {}) {
  const fake = browser(options);
  const analytics = createAnalytics({ win: fake.win, production: options.production ?? true, projects: [project], certifications: [certificate], sections: ['hero', 'projects', 'contact'] });
  return { ...fake, analytics };
}

function events(win, name) {
  return (win.dataLayer ?? []).filter(item => item.event && (!name || item.event === name));
}

test('default and rejected consent never load Google, queue interactions, or block links', () => {
  const { analytics, win, requests, storage } = setup();
  analytics.start();
  assert.deepEqual(requests, []);
  assert.equal(analytics.track('linkedin_click', { link_location: 'hero' }), false);
  analytics.setPage({ route: { page: 'project', slug: project.slug }, project });
  assert.deepEqual(events(win), []);
  assert.equal(analytics.setConsent('denied'), true);
  assert.equal(storage.get(CONSENT_KEY), 'denied');
  assert.deepEqual(requests, []);
  assert.equal(win[`ga-disable-${GA4_ID}`], true);
  assert.equal(win.dataLayer[0][0], 'consent');
  assert.deepEqual(win.dataLayer[0][2], { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
});

test('acceptance initializes GTM once across StrictMode-style repeated starts and page effects', () => {
  const { analytics, win, requests } = setup();
  analytics.start();
  analytics.start();
  analytics.setConsent('granted');
  analytics.setConsent('granted');
  analytics.setPage({ route: { page: 'home' } });
  analytics.start();
  assert.deepEqual(requests, [`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`]);
  assert.equal(events(win, 'gtm.js').length, 1);
  assert.equal(events(win, 'portfolio_page_view').length, 1);
  assert.equal(events(win, 'page_view').length, 0);
  const commands = win.dataLayer.filter(item => item[0] === 'consent');
  assert.equal(commands.length, 2);
  assert.deepEqual(commands[1][2], { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  assert.ok(win.dataLayer.findIndex(item => item[0] === 'consent' && item[1] === 'update') < win.dataLayer.findIndex(item => item.event === 'gtm.js'));
});

test('grant and rejection persist across fresh documents; rejected interactions are not replayed', () => {
  const storage = new Map();
  const first = setup({ storage });
  first.analytics.start();
  first.analytics.track('linkedin_click', { link_location: 'hero' });
  first.analytics.setConsent('granted');
  const refreshed = setup({ storage });
  refreshed.analytics.start();
  assert.equal(refreshed.analytics.getConsent(), 'granted');
  assert.equal(refreshed.requests.length, 1);
  assert.equal(events(first.win, 'linkedin_click').length, 0);
  refreshed.analytics.setConsent('denied');
  const rejectedRefresh = setup({ storage });
  rejectedRefresh.analytics.start();
  assert.equal(rejectedRefresh.analytics.getConsent(), 'denied');
  assert.equal(rejectedRefresh.requests.length, 0);
});

test('withdrawal disables collection immediately, removes only portfolio cookies and reloads', () => {
  const { analytics, win, storage, cookies, cookieWrites } = setup();
  analytics.start();
  analytics.setConsent('granted');
  cookies.set('portfolio_ga', 'new-client');
  cookies.set('portfolio_ga_TF7QELTXMB', 'new-session');
  analytics.setConsent('denied');
  assert.equal(win[`ga-disable-${GA4_ID}`], true);
  assert.equal(storage.get(CONSENT_KEY), 'denied');
  assert.equal(win.location.reloads, 1);
  const count = events(win).length;
  assert.equal(analytics.track('linkedin_click', { link_location: 'hero' }), false);
  analytics.setPage({ route: { page: 'project', slug: project.slug }, project });
  assert.equal(events(win).length, count);
  assert.deepEqual([...cookies.keys()], ['other_app_cookie']);
  assert.ok(cookieWrites.every(value => value.startsWith('portfolio_ga')));
  assert.equal(win.document.getElementById('portfolio-gtm'), undefined);
  assert.equal(win.dataLayer.filter(item => item[0] === 'consent').length, 2, 'withdrawal must not send a cookieless consent update');
});

test('cross-tab revocation stops collection and reloads the current document', () => {
  const { analytics, storage, listeners, win } = setup({ storage: new Map([[CONSENT_KEY, 'granted']]) });
  analytics.start();
  storage.set(CONSENT_KEY, 'denied');
  listeners.get('storage')({ key: CONSENT_KEY });
  assert.equal(analytics.getConsent(), 'denied');
  assert.equal(win.location.reloads, 1);
  assert.equal(analytics.track('linkedin_click', { link_location: 'hero' }), false);
});

test('cookie access restrictions cannot prevent withdrawal and a controlled reload', () => {
  const { analytics, win } = setup();
  analytics.start();
  analytics.setConsent('granted');
  Object.defineProperty(win.document, 'cookie', { get() { throw Error('cookies blocked'); }, configurable: true });
  assert.equal(analytics.setConsent('denied'), true);
  assert.equal(win.location.reloads, 1);
  assert.equal(win[`ga-disable-${GA4_ID}`], true);
});

test('development, localhost, previews, other paths, insecure origins and unapproved queries stay disabled', () => {
  for (const options of [
    { production: false },
    { url: 'http://localhost:5173/Portfolio-Website/' },
    { url: 'http://127.0.0.1:5173/Portfolio-Website/' },
    { url: 'https://preview.example.com/Portfolio-Website/' },
    { url: 'https://abidstent.github.io/other-project/' },
    { url: 'http://abidstent.github.io/Portfolio-Website/' },
    { url: `${PRODUCTION_URL}?email=private%40example.com` },
    { url: 'http://localhost:5173/Portfolio-Website/?utm_source=linkedin&utm_medium=social&utm_campaign=portfolio' },
    { url: 'https://preview.example.com/Portfolio-Website/?utm_source=github&utm_medium=referral&utm_campaign=portfolio' },
  ]) {
    const { analytics, requests, win } = setup(options);
    analytics.start();
    analytics.setConsent('granted');
    assert.deepEqual(requests, [], JSON.stringify(options));
    assert.equal(win.dataLayer, undefined);
    assert.equal(analytics.track('linkedin_click', { link_location: 'hero' }), false);
  }
});

const approvedCampaigns = [
  ['linkedin', 'social', 'portfolio'],
  ['github', 'referral', 'portfolio'],
  ['resume', 'document', 'job_search'],
  ['email', 'email', 'recruiter_outreach'],
  ['application', 'referral', 'job_search'],
];

for (const [source, medium, name] of approvedCampaigns) {
  test(`approved campaign initializes once after consent: ${source}/${medium}/${name}`, () => {
    const { analytics, win, requests, storage, initializations } = setup({
      url: `${PRODUCTION_URL}?utm_source=${source}&utm_medium=${medium}&utm_campaign=${name}`,
    });
    analytics.start();
    assert.deepEqual(requests, []);
    assert.deepEqual(events(win), []);
    assert.equal(win.dataLayer.length, 1, 'only consent defaults before acceptance');
    analytics.setConsent('granted');
    analytics.start();
    analytics.setConsent('granted');
    assert.equal(requests.length, 1);
    const beforeLoad = initializations[0];
    const context = beforeLoad.find(item => item.campaign_source);
    assert.deepEqual(context, {
      page_location: PRODUCTION_URL, page_title: 'Portfolio', page_referrer: '',
      campaign_source: source, campaign_medium: medium, campaign_name: name,
    });
    const granted = beforeLoad.findIndex(item => item[0] === 'consent' && item[1] === 'update');
    assert.ok(granted >= 0 && granted < beforeLoad.indexOf(context));
    assert.ok(beforeLoad.indexOf(context) < beforeLoad.findIndex(item => item.event === 'gtm.js'));
    assert.equal(events(win, 'portfolio_page_view').length, 1);
    assert.equal(events(win, 'portfolio_page_view')[0].page_location, PRODUCTION_URL);
    assert.deepEqual([...storage], [[CONSENT_KEY, 'granted']], 'no extra attribution storage');
    assert.doesNotMatch(JSON.stringify(win.dataLayer), /utm_source|utm_medium|utm_campaign/);
  });
}

test('unknown, duplicate, incomplete, unapproved and sensitive query combinations fail closed', () => {
  const approved = 'utm_source=linkedin&utm_medium=social&utm_campaign=portfolio';
  for (const query of [
    `${approved}&unknown=value`, `${approved}&utm_content=profile`, `${approved}&utm_term=engineer`,
    `${approved}&utm_id=123`, `${approved}&email=private%40example.com`, `${approved}&token=secret`,
    `${approved}&recruiter_name=private-person`, `${approved}&employer=private-company`,
    `${approved}&job_id=12345`, `${approved}&gclid=secret`, `${approved}&fbclid=secret`,
    `${approved}&gtm_debug=x`, 'gtm_debug=x',
    `${approved}&utm_source=linkedin`, `${approved}&%75tm_source=linkedin`,
    `${approved}&utm_medium=social`, `${approved}&utm_campaign=portfolio`,
    'utm_source=linkedin&utm_medium=social', 'utm_campaign=portfolio',
    'utm_source=github&utm_medium=social&utm_campaign=portfolio',
    'utm_source=LinkedIn&utm_medium=social&utm_campaign=portfolio',
    'utm_source=linkedin&utm_medium=social&utm_campaign=private-person',
    'utm_source=private%40example.com&utm_medium=email&utm_campaign=recruiter_outreach',
    'utm_source=%256cinkedin&utm_medium=social&utm_campaign=portfolio',
    'UTM_SOURCE=linkedin&utm_medium=social&utm_campaign=portfolio',
    'utm_source=linkedin&utm_medium=social&utm_campaign=',
  ]) {
    const { analytics, win, requests } = setup({ url: `${PRODUCTION_URL}?${query}` });
    analytics.start();
    analytics.setConsent('granted');
    assert.deepEqual(requests, [], query);
    assert.equal(win.dataLayer, undefined, query);
    assert.equal(analytics.track('linkedin_click', { link_location: 'hero' }), false);
  }
});

test('analytics=off vetoes approved campaigns, including the storage-failure withdrawal URL', () => {
  const campaign = 'utm_source=resume&utm_medium=document&utm_campaign=job_search';
  for (const query of ['analytics=off', `${campaign}&analytics=off`, `analytics=off&${campaign}`, `${campaign}&analytics=o%66f&analytics=on`]) {
    const { analytics, requests } = setup({ url: `${PRODUCTION_URL}?${query}` });
    analytics.start();
    analytics.setConsent('granted');
    assert.deepEqual(requests, [], query);
  }
  const { analytics, win, storage } = setup({ url: `${PRODUCTION_URL}?${campaign}` });
  analytics.start();
  analytics.setConsent('granted');
  win.localStorage.setItem = () => { throw Error('blocked'); };
  analytics.setConsent('denied');
  assert.equal(new URL(win.location.replaced).searchParams.get('analytics'), 'off');
  const nextDocument = setup({ url: win.location.replaced, storage });
  nextDocument.analytics.start();
  assert.deepEqual(nextDocument.requests, [], 'stored grant cannot bypass the fallback opt-out');
});

test('all four approved referral hostnames normalize to fixed HTTPS origins', () => {
  for (const [host, origin] of [
    ['linkedin.com', 'https://www.linkedin.com/'], ['www.linkedin.com', 'https://www.linkedin.com/'],
    ['github.com', 'https://github.com/'], ['www.github.com', 'https://github.com/'],
  ]) {
    const { analytics, win, initializations } = setup({ referrer: `http://${host}/private-person?email=private%40example.com#secret` });
    analytics.start();
    analytics.setConsent('granted');
    assert.equal(initializations[0].find(item => item.page_location).page_referrer, origin);
    assert.equal(events(win, 'portfolio_page_view')[0].page_referrer, origin);
    assert.doesNotMatch(JSON.stringify(win.dataLayer), /private-person|private%40|secret/);
  }
});

test('deceptive subdomains, unapproved referrers, credentials and nonstandard ports are not transmitted', () => {
  for (const referrer of [
    '', 'not a URL', 'https://linkedin.com.evil.example/private', 'https://evillinkedin.com/private',
    'https://profile.linkedin.com/private', 'https://person.github.com/private', 'https://github.com.evil.example/private',
    'https://www.linkedin.com@evil.example/private', 'https://private-person:secret@linkedin.com/private',
    'https://github.com:8443/private', 'https://linkedin.com./private', 'ftp://github.com/private',
    'javascript:alert(1)', 'https://example.com/private', 'https://private-person.example/private',
    'https://abidstent.github.io/Portfolio-Website/#projects',
  ]) {
    const { analytics, win, initializations } = setup({ referrer });
    analytics.start();
    analytics.setConsent('granted');
    assert.equal(initializations[0].find(item => item.page_location).page_referrer, '', referrer);
    assert.equal(events(win, 'portfolio_page_view')[0].page_referrer, '', referrer);
    assert.doesNotMatch(JSON.stringify(win.dataLayer), /private-person|evil\.example|secret/);
  }
});

test('sanitized project, referral and campaign context precede GTM insertion without pre-consent attribution reads', () => {
  const { analytics, win, initializations, requests } = setup({
    url: `${PRODUCTION_URL}?utm_source=email&utm_medium=email&utm_campaign=recruiter_outreach#/projects/finmate`,
  });
  let reads = 0;
  Object.defineProperty(win.document, 'referrer', { get() { reads++; return 'https://www.linkedin.com/private-person?token=secret#private'; } });
  analytics.setPage({ route: { page: 'project', slug: project.slug }, project });
  analytics.start();
  analytics.track('linkedin_click', { link_location: 'hero' });
  assert.equal(reads, 0);
  assert.deepEqual(requests, []);
  assert.equal(win.dataLayer.length, 1);
  analytics.setConsent('granted');
  assert.equal(reads, 1);
  const beforeLoad = initializations[0];
  const global = beforeLoad.find(item => item[0] === 'set')[1];
  assert.equal(global.page_location, `${PRODUCTION_URL}#/projects/finmate`);
  assert.equal(global.page_title, 'Finmate | Portfolio');
  assert.equal(global.page_referrer, 'https://www.linkedin.com/');
  assert.equal(global.campaign_source, 'email');
  assert.equal(global.campaign_medium, 'email');
  assert.equal(global.campaign_name, 'recruiter_outreach');
  assert.equal(global.send_page_view, false);
  const view = events(win, 'portfolio_page_view')[0];
  assert.equal(view.page_location, global.page_location);
  assert.equal(view.page_title, global.page_title);
  assert.equal(view.page_referrer, global.page_referrer);
  assert.equal(events(win, 'linkedin_click').length, 0, 'no pre-consent replay');
  assert.doesNotMatch(JSON.stringify(win.dataLayer), /private-person|token=secret|utm_/);
});

test('later global updates and custom events use the previous sanitized screen without repeating campaign setup', () => {
  const { analytics, win, storage } = setup({
    url: `${PRODUCTION_URL}?utm_campaign=portfolio&utm_medium=referral&utm_source=github`,
    referrer: 'https://github.com/private-person?token=secret',
  });
  analytics.start();
  analytics.setConsent('granted');
  analytics.setPage({ route: { page: 'project', slug: project.slug }, project });
  analytics.track('github_click', { project_id: '1', link_location: 'project_detail' });
  const click = events(win, 'github_click')[0];
  assert.equal(click.page_location, `${PRODUCTION_URL}#/projects/finmate`);
  assert.equal(click.page_referrer, PRODUCTION_URL);
  assert.equal(click.page_title, 'Finmate | Portfolio');
  analytics.setPage({ route: { page: 'home', section: 'projects' } });
  analytics.setPage({ route: { page: 'home', section: 'contact' } });
  const globals = win.dataLayer.filter(item => item[0] === 'set').map(item => item[1]);
  assert.equal(globals.filter(item => Object.hasOwn(item, 'campaign_source')).length, 1);
  assert.deepEqual(globals.at(-1), { page_location: PRODUCTION_URL, page_title: 'Portfolio', page_referrer: `${PRODUCTION_URL}#/projects/finmate` });
  const views = events(win, 'portfolio_page_view');
  assert.equal(views.length, 3);
  assert.equal(views[0].page_referrer, 'https://github.com/');
  assert.equal(views[2].page_referrer, `${PRODUCTION_URL}#/projects/finmate`);
  assert.equal(events(win, 'gtm.js').length, 1);
  assert.equal(events(win, 'project_view').length, 1);
  assert.deepEqual([...storage.keys()], [CONSENT_KEY]);
});

test('ordinary visits omit every campaign override and rejected campaign visits collect no attribution', () => {
  const ordinary = setup({ referrer: 'https://github.com/source' });
  ordinary.analytics.start();
  ordinary.analytics.setConsent('granted');
  const payloads = ordinary.win.dataLayer.map(item => item[0] === 'set' ? item[1] : item);
  assert.ok(payloads.every(item => !Object.keys(item).some(key => key.startsWith('campaign_'))));
  const rejected = setup({ url: `${PRODUCTION_URL}?utm_source=application&utm_medium=referral&utm_campaign=job_search` });
  Object.defineProperty(rejected.win.document, 'referrer', { get() { throw Error('must not read rejected attribution'); } });
  rejected.analytics.start();
  rejected.analytics.setConsent('denied');
  assert.deepEqual(rejected.requests, []);
  assert.deepEqual(events(rejected.win), []);
  assert.equal(rejected.win.dataLayer.length, 1);
});

test('storage failures and analytics failures do not throw or enable tracking', () => {
  const { analytics, requests } = setup({ blockedStorage: true });
  assert.doesNotThrow(() => analytics.start());
  assert.equal(analytics.setConsent('granted'), false);
  assert.deepEqual(requests, []);
  const failure = setup();
  failure.analytics.start();
  failure.win.document.head.appendChild = () => { throw Error('blocked by browser'); };
  assert.doesNotThrow(() => failure.analytics.setConsent('granted'));
  assert.doesNotThrow(() => failure.analytics.track('linkedin_click', { link_location: 'hero' }));
});

test('withdrawal fails closed with a query-bearing reload if consent storage becomes unavailable', () => {
  const { analytics, win } = setup();
  analytics.start();
  analytics.setConsent('granted');
  win.localStorage.setItem = () => { throw Error('blocked'); };
  assert.equal(analytics.setConsent('denied'), false);
  assert.equal(win.location.replaced, `${PRODUCTION_URL}?analytics=off`);
  assert.equal(win[`ga-disable-${GA4_ID}`], true);
});

test('only current consented route views are sent, with sanitized URLs and no section-view duplicates', () => {
  const { analytics, win } = setup();
  analytics.start();
  analytics.setPage({ route: { page: 'home', section: 'contact' } });
  analytics.setPage({ route: { page: 'project', slug: project.slug }, project });
  analytics.setConsent('granted');
  analytics.setPage({ route: { page: 'project', slug: project.slug }, project });
  assert.equal(events(win, 'portfolio_page_view').length, 1);
  assert.equal(events(win, 'project_view').length, 1);
  const view = events(win, 'project_view')[0];
  assert.equal(view.project_id, '1');
  assert.equal(view.project_name, 'Finmate');
  assert.equal(view.page_location, `${PRODUCTION_URL}#/projects/finmate`);
  assert.equal(view.page_referrer, '');
  analytics.setPage({ route: { page: 'home', section: 'hero' } });
  analytics.setPage({ route: { page: 'home', section: 'projects' } });
  assert.equal(events(win, 'portfolio_page_view').length, 2);
  assert.equal(events(win, 'portfolio_page_view')[1].page_referrer, view.page_location);
  analytics.setPage({ route: { page: 'project', slug: 'private@example.com?token=secret' } });
  assert.equal(events(win, 'portfolio_page_view')[2].page_location, `${PRODUCTION_URL}#not-found`);
  assert.doesNotMatch(JSON.stringify(win.dataLayer), /private@example|token=secret/);
});

test('custom event schemas use verified catalog values and reject unknown or sensitive parameters', () => {
  const { analytics, win } = setup();
  analytics.start();
  analytics.setConsent('granted');
  const cases = [
    ['resume_view', { resume_type: 'pdf', link_location: 'hero' }],
    ['github_click', { project_id: '1', link_location: 'project_detail' }],
    ['github_click', { project_id: 'profile', link_location: 'hero' }],
    ['linkedin_click', { link_location: 'contact' }],
    ['contact_click', { contact_method: 'email', link_location: 'contact' }],
    ['certificate_view', { certificate_id: certificate.id, link_location: 'certifications', certificate_name: 'do not trust caller' }],
    ['navigation_click', { destination: 'projects/finmate', link_location: 'project_card' }],
  ];
  const before = events(win).length;
  for (const [event, parameters] of cases) {
    assert.equal(analytics.track(event, { ...parameters, email: 'private@example.com', url: '?token=secret' }), true);
    const actual = events(win).at(-1);
    assert.equal(actual.event, event);
    for (const [key, value] of Object.entries(parameters)) {
      if (event === 'certificate_view' && key === 'link_location') continue;
      assert.equal(actual[key], key === 'certificate_name' ? certificate.title : value);
    }
  }
  assert.equal(events(win).length - before, cases.length, 'one push per invocation, without delegated duplicate handlers');
  assert.equal(events(win, 'certificate_view')[0].certificate_name, certificate.title);
  for (const [event, parameters] of [
    ['resume_download', { resume_type: 'pdf', link_location: 'hero' }],
    ['contact_click', { contact_method: 'private@example.com', link_location: 'contact' }],
    ['navigation_click', { destination: 'https://example.com/?token=secret', link_location: 'header' }],
    ['github_click', { project_id: 999, link_location: 'hero' }],
    ['certificate_view', { certificate_id: 'unknown', link_location: 'certifications' }],
    ['linkedin_click', { link_location: 'untrusted location' }],
  ]) assert.equal(analytics.track(event, parameters), false);
  assert.doesNotMatch(JSON.stringify(win.dataLayer), /private@example|token=secret|do not trust caller/);
});

test('HTML contains no unconditional Google script, preconnect or tracking iframe', async () => {
  const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /googletagmanager|google-analytics|gtag\/js|<iframe/i);
});
