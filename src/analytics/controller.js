export const GTM_ID = 'GTM-PRQWCPRX';
export const GA4_ID = 'G-TF7QELTXMB';
export const CONSENT_KEY = 'portfolio.analytics-consent.v1';
export const PRODUCTION_URL = 'https://abidstent.github.io/Portfolio-Website/';
const SCRIPT_ID = 'portfolio-gtm';
const denied = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
const locations = new Set(['header', 'mobile_header', 'hero', 'contact', 'project_card', 'project_detail', 'footer', 'certifications']);
const parameterKeys = ['resume_type', 'link_location', 'project_id', 'project_name', 'contact_method', 'certificate_id', 'certificate_name', 'destination'];
const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign'];
const approvedCampaigns = [
  ['linkedin', 'social', 'portfolio'],
  ['github', 'referral', 'portfolio'],
  ['resume', 'document', 'job_search'],
  ['email', 'email', 'recruiter_outreach'],
  ['application', 'referral', 'job_search'],
];
const referralOrigins = new Map([
  ['linkedin.com', 'https://www.linkedin.com/'],
  ['www.linkedin.com', 'https://www.linkedin.com/'],
  ['github.com', 'https://github.com/'],
  ['www.github.com', 'https://github.com/'],
]);

function queryPolicy(search = '') {
  if (!search) return { allowed: true };
  const parameters = new URLSearchParams(search);
  if (parameters.getAll('analytics').includes('off')) return { allowed: false };
  if ([...parameters].length !== campaignKeys.length
    || campaignKeys.some(key => parameters.getAll(key).length !== 1)) return { allowed: false };
  const approved = approvedCampaigns.find(values => campaignKeys.every((key, index) => parameters.get(key) === values[index]));
  if (!approved) return { allowed: false };
  // Return constants from the approved tuple, never free-form query values.
  return { allowed: true, campaign: { campaign_source: approved[0], campaign_medium: approved[1], campaign_name: approved[2] } };
}

function sanitizedReferral(raw = '') {
  try {
    const url = new URL(raw);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return '';
    return referralOrigins.get(url.hostname) || '';
  } catch { return ''; }
}

// An injectable browser boundary lets the native Node tests exercise production
// behavior without contacting Google or enabling tracking on local previews.
export function createAnalytics({ win, production = false, projects = [], certifications = [], sections = [], title = 'Portfolio' } = {}) {
  const projectById = new Map(projects.map(p => [String(p.id), p]));
  const certificateById = new Map(certifications.map(c => [c.id, c]));
  const destinations = new Set([...sections, ...projects.map(p => `projects/${p.slug}`)]);
  const listeners = new Set();
  let preference = readPreference();
  let started = false;
  let initialized = false;
  let loaded = false;
  let active = false;
  let lastPage = null;
  let page = { key: 'home', page_location: PRODUCTION_URL, page_title: title };
  let referrer = '';

  function readPreference() {
    try {
      const value = win?.localStorage.getItem(CONSENT_KEY);
      return value === 'granted' || value === 'denied' ? value : null;
    } catch { return null; }
  }

  function eligible() {
    const loc = win?.location;
    // Campaigns cannot override the environment guard or the explicit opt-out.
    return Boolean(production && loc?.origin === 'https://abidstent.github.io'
      && ['/Portfolio-Website/', '/Portfolio-Website/index.html'].includes(loc.pathname)
      && queryPolicy(loc.search).allowed);
  }

  function command() { win.dataLayer.push(arguments); }

  function prepare() {
    if (initialized || !eligible()) return;
    win.dataLayer = win.dataLayer || [];
    win[`ga-disable-${GA4_ID}`] = true;
    command('consent', 'default', { ...denied });
    initialized = true;
  }

  function pageParameters() {
    return { page_location: page.page_location, page_title: page.page_title, page_referrer: referrer };
  }

  function push(event, parameters = {}) {
    if (!active || preference !== 'granted' || !eligible()) return false;
    // Clear previous custom parameters in GTM's persistent data model.
    win.dataLayer.push({ ...Object.fromEntries(parameterKeys.map(key => [key, null])), ...pageParameters(), ...parameters, event });
    return true;
  }

  function recordPage() {
    if (!active || !eligible() || lastPage?.key === page.key) return;
    referrer = lastPage?.location ?? referrer;
    command('set', pageParameters());
    push('portfolio_page_view');
    if (page.project) push('project_view', { project_id: String(page.project.id), project_name: page.project.title });
    lastPage = { key: page.key, location: page.page_location };
  }

  function load() {
    if (!eligible() || preference !== 'granted' || loaded) return;
    prepare();
    command('consent', 'update', { ...denied, analytics_storage: 'granted' });
    // Read attribution only for a consented load. Keep it in this document;
    // neither campaign labels nor referrers get additional browser storage.
    referrer = sanitizedReferral(win.document.referrer);
    const { campaign } = queryPolicy(win.location.search);
    const initialContext = { ...pageParameters(), ...campaign };
    // Sanitized context exists before GTM's Initialization trigger runs.
    win.dataLayer.push(initialContext);
    command('set', {
      ...initialContext, send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, ads_data_redaction: true,
      cookie_prefix: 'portfolio', cookie_path: '/Portfolio-Website/', cookie_domain: 'none',
    });
    win[`ga-disable-${GA4_ID}`] = false;
    if (!win.document.getElementById(SCRIPT_ID)) {
      win.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const script = win.document.createElement('script');
      script.id = SCRIPT_ID;
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      win.document.head.appendChild(script);
    }
    loaded = true;
    active = true;
    recordPage();
  }

  function removeCookies() {
    let accessible = '';
    try { accessible = win.document.cookie; } catch { return; }
    for (const cookie of accessible.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (!/^portfolio_ga(?:_|$)/.test(name)) continue;
      for (const path of ['/Portfolio-Website/', '/Portfolio-Website', '/']) {
        for (const domain of ['', '; Domain=abidstent.github.io', '; Domain=.abidstent.github.io']) {
          try {
            win.document.cookie = `${name}=; Max-Age=0; Path=${path}${domain}; SameSite=Lax; Secure`;
          } catch { /* Cookie restrictions must never prevent withdrawal/reload. */ }
        }
      }
    }
  }

  function withdraw(persisted) {
    active = false;
    win[`ga-disable-${GA4_ID}`] = true;
    removeCookies();
    if (!loaded) return;
    win.document.getElementById(SCRIPT_ID)?.remove();
    // Removing a script cannot unload its timers/listeners. Reload without tags.
    // No consent-update ping is sent on withdrawal (Basic Consent Mode).
    if (persisted) win.location.reload();
    else {
      const url = new URL(win.location.href);
      url.searchParams.set('analytics', 'off');
      win.location.replace(url.href); // fail closed even when storage is blocked
    }
  }

  function notify() { listeners.forEach(listener => listener()); }
  function safely(action, fallback = false) { try { return action(); } catch { return fallback; } }

  return {
    getConsent: () => preference,
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    start() {
      safely(() => {
        if (!win || started) return;
        started = true;
        prepare();
        if (preference !== 'granted') removeCookies();
        win.addEventListener('storage', event => {
          if (event.key !== CONSENT_KEY && event.key !== null) return;
          safely(() => {
            preference = readPreference();
            if (preference === 'granted') load();
            else withdraw(true);
            notify();
          });
        });
        load();
      });
    },
    setConsent(value) {
      return safely(() => {
        if (!win || !['granted', 'denied'].includes(value)) return false;
        let persisted = false;
        try {
          win.localStorage.setItem(CONSENT_KEY, value);
          persisted = win.localStorage.getItem(CONSENT_KEY) === value;
        } catch { /* A failed grant must never enable tracking. */ }
        if (value === 'granted' && !persisted) return false;
        preference = value;
        if (value === 'granted') load();
        else withdraw(persisted);
        notify();
        return persisted;
      });
    },
    setPage({ route, project } = {}) {
      safely(() => {
        const known = projectById.get(String(project?.id));
        if (route?.page === 'home') page = { key: 'home', page_location: PRODUCTION_URL, page_title: title };
        else if (route?.page === 'project' && known && known.slug === route.slug) {
          page = { key: `project:${known.id}`, project: known, page_location: `${PRODUCTION_URL}#/projects/${known.slug}`, page_title: `${known.title} | Portfolio` };
        } else page = { key: 'not-found', page_location: `${PRODUCTION_URL}#not-found`, page_title: 'Page not found | Portfolio' };
        if (lastPage?.key !== page.key) recordPage();
      });
    },
    track(event, parameters = {}) {
      return safely(() => {
        if (!active) return false;
        const { link_location: location } = parameters;
        if (!locations.has(location)) return false;
        let values;
        if (event === 'resume_view' && parameters.resume_type === 'pdf') values = { resume_type: 'pdf', link_location: location };
        if (event === 'linkedin_click') values = { link_location: location };
        if (event === 'contact_click' && parameters.contact_method === 'email') values = { contact_method: 'email', link_location: location };
        if (event === 'navigation_click' && destinations.has(parameters.destination)) values = { destination: parameters.destination, link_location: location };
        if (event === 'github_click' && (parameters.project_id === 'profile' || projectById.has(String(parameters.project_id)))) values = { project_id: String(parameters.project_id), link_location: location };
        if (event === 'certificate_view') {
          const certificate = certificateById.get(parameters.certificate_id);
          if (certificate) values = { certificate_id: certificate.id, certificate_name: certificate.title };
        }
        return values ? push(event, values) : false;
      });
    },
  };
}
