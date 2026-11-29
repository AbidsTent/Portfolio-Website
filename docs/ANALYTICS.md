# Portfolio analytics setup and release checklist

## Architecture and scope

Production: <https://abidstent.github.io/Portfolio-Website/>. Public configuration:
GTM `GTM-PRQWCPRX`, GA4 `G-TF7QELTXMB`. These IDs are not secrets.

- [controller.js](../src/analytics/controller.js) owns consent, the production
  guard, GTM loading, safe event schemas, route deduplication and cookie cleanup.
- [index.js](../src/analytics/index.js) creates one controller per document from
  the existing project/certificate catalogs. React StrictMode does not recreate it.
- [App.jsx](../src/App.jsx) reports resolved screens; existing links report their
  own activations. There is no global click listener or navigation cancellation.
- [PrivacySettings.jsx](../src/components/PrivacySettings.jsx) provides an inline,
  non-modal notice and equal-style choices. The footer always offers Privacy Settings.
- [analytics.test.js](../tests/analytics.test.js) uses a browser-boundary fake;
  [portfolio.test.js](../tests/portfolio.test.js) checks rendered content and handlers.

No direct GA4 script, unconditional GTM snippet, iframe, noscript tracker,
preconnect, dependency, server, or proxy is added. The consent-gated loader appends
Google's async web-container script to the head and queues the supported
`gtm.start` / `gtm.js` bootstrap. It follows Google's Basic Consent Mode example,
with all advertising consent denied. Defaults are established centrally before
the container can load; do not add a second snippet to `index.html`.

Only a production build at the exact HTTPS origin and `/Portfolio-Website/` or
`/Portfolio-Website/index.html` is eligible. Localhost, development, other paths
and preview origins never load GTM, even after acceptance. Query strings are
permitted only for the five exact campaign combinations below. Unknown,
duplicate, incomplete or unapproved parameters disable analytics entirely.
`analytics=off` always vetoes tracking, including alongside an approved campaign.
Tag Assistant debug-query parameters are not exempt. There is no production-guard
bypass for local testing.

## Approved campaign and referral attribution

Only these complete combinations are accepted. All three keys must occur
exactly once; names and decoded values are case-sensitive. Parameter order may
vary. Values returned to analytics come from the approved constants, not raw
query text. No extra keys, free-form values, recruiter/employer identifiers,
job IDs, tokens, email addresses, click IDs, `utm_content` or `utm_term` are allowed.

| `utm_source` | `utm_medium` | `utm_campaign` |
| --- | --- | --- |
| `linkedin` | `social` | `portfolio` |
| `github` | `referral` | `portfolio` |
| `resume` | `document` | `job_search` |
| `email` | `email` | `recruiter_outreach` |
| `application` | `referral` | `job_search` |

Copy-ready approved campaign URLs:

```text
https://abidstent.github.io/Portfolio-Website/?utm_source=linkedin&utm_medium=social&utm_campaign=portfolio
https://abidstent.github.io/Portfolio-Website/?utm_source=github&utm_medium=referral&utm_campaign=portfolio
https://abidstent.github.io/Portfolio-Website/?utm_source=resume&utm_medium=document&utm_campaign=job_search
https://abidstent.github.io/Portfolio-Website/?utm_source=email&utm_medium=email&utm_campaign=recruiter_outreach
https://abidstent.github.io/Portfolio-Website/?utm_source=application&utm_medium=referral&utm_campaign=job_search
```

After saved consent is verified and the analytics-only grant is queued, approved
labels are mapped to global `campaign_source`, `campaign_medium` and
`campaign_name`. This occurs once before GTM insertion and its initial Google
tag. No campaign overrides are set for an ordinary visit. Query strings are
never included in `page_location`, including on case-study views. No extra
attribution cookies, localStorage or sessionStorage records are introduced;
only the existing consent preference is persisted. Standard GA4 campaign
dimensions are used; no new custom campaign dimensions or URL-reading GTM
variables/tags are needed. Do not add blank campaign configuration overrides to
the Google tag: they can mask referral attribution.

On a consented load, `document.referrer` is parsed locally. Only HTTP(S) URLs
with these exact normalized hostnames, no credentials and no nonstandard port
produce referral attribution:

| Accepted hostname | Fixed transmitted origin |
| --- | --- |
| `linkedin.com`, `www.linkedin.com` | `https://www.linkedin.com/` |
| `github.com`, `www.github.com` | `https://github.com/` |

URL parsing normalizes hostname case; arbitrary subdomains, lookalike domains,
unapproved hosts and same-origin referrers become an empty string. No raw
referrer, path, query, fragment or credentials enter the data layer or storage.
The sanitized external origin is present in global initialization, the initial
DLV context and the first manual page view. Later logical transitions use the
previous sanitized portfolio screen. Missing or browser-redacted referrers stay
empty. The fixed campaign/referral labels describe traffic sources, not people.

## Consent behavior

Before consent, only a local data-layer consent-default command is prepared on an
eligible production page. No Google library loads and no interaction/page events
are queued. On acceptance, the choice is saved and verified in localStorage key
`portfolio.analytics-consent.v1`; only then is `analytics_storage` granted and
GTM loaded once. `ad_storage`, `ad_user_data` and `ad_personalization` stay denied.
No pre-consent interactions or previous screens are replayed. Only the current
screen is measured when consent is granted.

Choices are `granted` or `denied`, persist until changed or cleared, and apply to
this browser/origin. Missing, invalid or unreadable preferences default to off.
A failed persistence attempt cannot enable analytics. The controls remain useful
on local previews, but local tracking stays disabled.

Withdrawal saves denial, immediately blocks application events, sets GA4's
`ga-disable-G-TF7QELTXMB` flag, removes accessible `portfolio_ga` / `portfolio_ga_*`
cookies, removes the loader element and reloads. Reload is essential: removing
a script element alone does not unload Google code. A denial is not sent to an
already loaded container as a consent-update ping. The new document stays in
Basic Consent Mode with no loaded tags. Other tabs respond to storage changes.
If denial cannot be persisted, a replacement URL with `?analytics=off` guarantees
that the next document cannot load analytics. Clear the stored preference and
remove that query parameter before testing acceptance again.

Cookie deletion covers the portfolio path and host/domain variants accessible
to JavaScript. It cannot clear inaccessible cookies or retract information
already sent. Already in-flight requests cannot reliably be canceled. The
implementation does not delete unrelated applications' cookies. The Google tag
settings below must match the cookie prefix/path used by the cleanup.

## Privacy and page-view strategy

The public notice explains purpose, Google processing, cookie identifiers,
browser/device data, IP-derived approximate location, consent and withdrawal.
No visitor account ID, email address, form value, raw referrer, clicked URL,
credential URL or arbitrary URL parameter is passed to the data layer.
Names/IDs below identify public portfolio content, never visitors.

Page locations are built from the fixed public URL and verified project slugs.
All homepage section anchors count as **one logical homepage**, with separate
navigation-click events. Each case-study entry (including direct loads, refreshes,
back/forward, and returning to a previously visited project) counts once.
Consecutive effects on the same screen do not duplicate events. Unknown routes
collapse to `#not-found`; their raw fragments are not sent. The first consented
screen has an approved external referral origin or an empty referrer, then
transitions use the previous sanitized portfolio screen. Acquisition reporting
is intentionally limited to the approved campaign and referral rules above.

The application pushes `portfolio_page_view`; GTM maps it to GA4 `page_view`.
**Disable the Google tag's automatic page view AND all GA4 enhanced measurement.**
Do not create a History Change page-view tag, All Links/Just Links event tag,
automatic form/download tag, second Google tag, user-provided data tag, or
duplicate GA4 event rule. Google-generated session/engagement events may still
occur after consent; they are not application custom events. The Google tag must
use the sanitized context below for these as well. A third-party container is
executable code: adding unrelated tags later can invalidate these privacy guarantees.

## GTM configuration matrix — manual work before publication

The owner reports an unpublished Google tag with Initialization – All Pages.
Its settings and the unpublished workspace have **not** been independently
inspected here. Do not publish the current tag unchanged.

1. Open the correct container `GTM-PRQWCPRX`; export a backup of its workspace.
   Audit existing tags/triggers: keep one Google tag, no advertising or unrelated tags.
2. Enable built-in Page Hostname and Page Path variables for inspection. The
   application enforces the production guard; do not add alternative GTM loaders.
3. Create these **Data Layer Variables**, Version 2, with the data-layer name
   exactly as shown. Suggested GTM variable names are `DLV - <name>`:

| Data-layer name | Use |
| --- | --- |
| `page_location` | Sanitized absolute portfolio screen URL |
| `page_title` | Catalog-based screen title |
| `page_referrer` | Initial approved external origin or empty string; subsequently the previous sanitized portfolio screen |
| `resume_type` | `pdf` |
| `link_location` | `header`, `mobile_header`, `hero`, `contact`, `project_card`, `project_detail`, `footer` |
| `project_id` | Stable catalog ID as a string; `profile` for personal GitHub links |
| `project_name` | Catalog title |
| `contact_method` | `email`, never an address |
| `certificate_id` | Stable course ID |
| `certificate_name` | Full official course title |
| `destination` | Allowlisted home section or `projects/<verified-slug>` |

Each application event clears unused custom parameters to prevent stale values
in GTM's data model. Do not forward null/unused variables on unrelated event tags.

4. Edit the existing **Google tag**, ID `G-TF7QELTXMB`, Initialization – All Pages.
   In Configuration settings use the following values (booleans must be boolean,
   not arbitrary text). Keep the same settings in any reused settings variable:

| Configuration parameter | Value |
| --- | --- |
| `send_page_view` | `false` |
| `allow_google_signals` | `false` |
| `allow_ad_personalization_signals` | `false` |
| `ads_data_redaction` | `true` |
| `cookie_prefix` | `portfolio` |
| `cookie_path` | `/Portfolio-Website/` |
| `cookie_domain` | `none` (host-only) |

Keep exactly these seven static configuration parameters. Remove `page_location`,
`page_title` and `page_referrer` from the main Google tag's Configuration settings
and any reused configuration/shared settings that would freeze their initial
values. Configuration-scoped values override global `set` values. The application
sets sanitized global page context before GTM initialization and updates it on
logical route changes. Per-event values below have the highest precedence.
Keep one Google tag on Initialization – All Pages; do not fire another Google
tag or repeated configuration calls for SPA transitions. Do not add a direct
GA4 script. In Tag Assistant verify global initialization before the Google tag
and current context on automatic events as well as custom events.

5. Create the following exact-name **Custom Event triggers** and **Google
   Analytics: GA4 Event tags**, measurement ID `G-TF7QELTXMB`. Every event tag
   also forwards `page_location`, `page_title`, `page_referrer` from their DLVs.
   Use only one tag per row; do not create both a generic and a specific tag.

| dataLayer event / exact trigger | GA4 event name | Additional event parameters → DLV with same name | Existing interaction |
| --- | --- | --- | --- |
| `portfolio_page_view` | `page_view` | None | Consented logical screen entry |
| `resume_view` | `resume_view` | `resume_type`, `link_location` | Hero View Résumé opens PDF |
| `project_view` | `project_view` | `project_id`, `project_name` | Resolved project screen, not a second click handler |
| `github_click` | `github_click` | `project_id`, `link_location` | Hero/Contact profile or project source link |
| `linkedin_click` | `linkedin_click` | `link_location` | Hero/Contact LinkedIn link |
| `contact_click` | `contact_click` | `contact_method`, `link_location` | Contact email action |
| `certificate_view` | `certificate_view` | `certificate_id`, `certificate_name` | One of the eight credential links |
| `navigation_click` | `navigation_click` | `destination`, `link_location` | Header, hero, project card, case-study back link, footer |

On **each of these eight GA4 Event tags**, explicitly add all three mappings:

| Event parameter | GTM value |
| --- | --- |
| `page_location` | `{{DLV - page_location}}` |
| `page_title` | `{{DLV - page_title}}` |
| `page_referrer` | `{{DLV - page_referrer}}` |

Use exact custom-event trigger names and Once per event firing for these tags,
not Once per page. `project_view` and `page_view` are different events; do not
map both input events to `page_view`. No campaign event tags are added: the
approved campaign fields are established globally before initialization.

`resume_download` is intentionally **not implemented**: the existing portfolio
only has a PDF-view action, not a download control. A PDF viewer's later Save
action is outside the application. Do not label résumé views as confirmed
downloads or add a fictitious event/tag. If an actual download link is approved
later, implement `resume_download` with `resume_type` and `link_location`, tests
and its own GA4 tag at that time.

6. In **Consent Settings** for the Google tag and each GA4 Event tag, require
   additional consent `analytics_storage`. Do not require granted advertising
   consent (it always stays denied). Do not add a CMP/template that overwrites
   this application's default/update commands. Check Consent Overview for every
   tag. The loader gate, not consent-mode cookieless pings, is the primary boundary.

## GA4 setup — manual work

1. Confirm property and web stream ID `G-TF7QELTXMB` and the public stream URL.
2. Admin → Data collection and modification → Data streams → web stream:
   turn **Enhanced measurement off**, including history-based page changes,
   outbound clicks, file downloads, site search, form and video interactions.
   The explicit tags above provide the intended events without automatic URLs.
3. Keep Google Signals, advertising personalization, user-provided data collection,
   User-ID and advertising integrations disabled. Review property access, data
   sharing and retention; a short event-data retention period (such as 2 months)
   is a reasonable starting point for this small portfolio. These account settings
   are not controlled by the repository and must be verified by the owner.
4. Admin → Data display → Custom definitions: create **event-scoped** dimensions
   for `resume_type`, `link_location`, `project_id`, `project_name`, `contact_method`,
   `certificate_id`, `certificate_name`, `destination`. Use the exact event
   parameter names. Page location/title/referrer already have standard dimensions.
5. Consider `contact_click` and `resume_view` as key events, if useful. They mean
   intent to contact/view a résumé, not an email delivered, download completed,
   application submitted or hiring outcome. Do not mark every navigation as a key event.

## Validation and release gate

Local commands (see [README](../README.md) and [maintenance guide](MAINTENANCE.md)):

```sh
npm ci
npm test
npm run build
npm audit --omit=dev
npm run preview -- --host 127.0.0.1 --port 5173 --base /Portfolio-Website/
```

Automated tests use Node's existing test runner, with no new packages. They check
the production allowlist, zero script requests without consent, rejection,
persistence, StrictMode-style duplicate effects, withdrawal/reload, cookie scopes,
cross-tab revocation, storage/script failures, exact event schemas, safe URLs,
no replay, and one call per instrumented link activation. Existing tests cover
the eight courses, skills, routes, projects, résumé and media. These are not
claims that the actual unpublished GTM workspace or GA4 ingestion has been tested.

Browser checks on localhost must confirm choices, keyboard focus, mobile menu,
privacy settings, persistence, routes, 375/768/1440 widths, and zero Google
resources even after accepting. Production mode alone does not bypass localhost
blocking. Use DevTools Network with Preserve log and filters `gtm.js`, `gtag/js`,
`collect`, `google-analytics`, `googletagmanager` to inspect actual requests.

After explicit website-release approval, validate on the approved production
URL **before publishing GTM** using its unpublished workspace preview:

1. Open GTM → Preview / Tag Assistant, connect to the exact public URL with no
   query string. Uncheck **Include debug signal in the URL** before connecting.
   If it still adds `gtm_debug`, remove the query and reconnect without it. No
   debug-query exception exists. If an actual preview attempt cannot connect
   without that parameter, record the observed URL and failure for review; only
   then propose a narrowly scoped exception for separate approval. Never bypass
   the production origin/path or consent guards to enable debugging.
2. Use a clean test profile / clear `portfolio.analytics-consent.v1` and portfolio
   cookies. Before consent and after rejection, verify zero GTM/GA requests.
   Tag Assistant may say the container is missing until acceptance; that is expected.
3. Accept. Confirm one `gtm.js`, denied default before the analytics-only grant,
   one Google tag, one manual `page_view` and the correct sanitized DLV values.
   Confirm `portfolio_ga*` cookie names, host-only scope and portfolio path.
4. Activate each real link once and inspect one matching custom-event tag. Open
   a project, refresh it, use back/forward and navigate home sections. Check
   one view per logical transition, no extra section page views and no replay.
   Verify subsequent automatic events also use current page context rather than
   initial configuration-scoped values. Repeat with each approved campaign URL
   (no debug query): verify the global campaign labels, query-free `page_location`,
   approved initial referral origin where available, and previous portfolio-screen
   referrers on later views. Unknown/sensitive/duplicate query parameters and
   `analytics=off` must yield zero GTM/GA requests even with a stored grant.
5. Use Privacy Settings → Withdraw Analytics consent. Verify a reload, no further
   Google requests in the new document, removal of accessible portfolio cookies,
   and persisted denial across refresh and other open tabs.
6. In GA4 Realtime, confirm these events arrive. For DebugView, use Tag Assistant
   debug mode or a temporary `debug_mode: true` event setting in the **unpublished
   preview workspace only**. Verify event names/parameters and absence of email,
   raw URLs and duplicates. Remove that debug setting before release. Debug tools
   themselves make requests; distinguish those from website analytics requests.
7. Save screenshots/exported configuration and results. The owner must approve
   GTM publication separately. Do not publish simply because local tests pass.

The repository cannot prove live tag behavior before this manual step. Browser
blockers, network failure or an unpublished container can prevent delivery even
when the UI succeeds. There is no forced retry or replay of historical activity.

### Local implementation review — November 27, 2026

New files: [controller](../src/analytics/controller.js),
[catalog adapter](../src/analytics/index.js),
[privacy controls](../src/components/PrivacySettings.jsx),
[analytics tests](../tests/analytics.test.js), and this setup document.

Modified files: [App](../src/App.jsx), [Hero](../src/components/Hero.jsx),
[Contact](../src/components/Contact.jsx),
[Certifications](../src/components/Certifications.jsx),
[SiteHeader](../src/components/layout/SiteHeader.jsx),
[SiteFooter](../src/components/layout/SiteFooter.jsx),
[ProjectCard](../src/components/projects/ProjectCard.jsx),
[ProjectLinks](../src/components/projects/ProjectLinks.jsx),
[ProjectPage](../src/pages/ProjectPage.jsx), [styles](../src/index.css),
[portfolio tests](../tests/portfolio.test.js), and [README](../README.md).
Approved content records, project media, résumé, dependencies, Vite configuration
and deployment workflow remain unchanged.

- 41 automated tests passed; production build passed; production dependency audit
  reported zero vulnerabilities. No dependencies were added or upgraded.
- Production-preview browser checks passed at 375, 768 and 1440 pixels: consent
  choices and refresh persistence, footer settings, withdrawal preference,
  keyboard focus restoration, mobile menu and eight certificate cards. All four
  case-study routes, direct Finmate refresh, portrait and résumé reference worked.
  No horizontal overflow or console errors were observed.
- The browser's observed resource inventory and DOM contained no Google tracking
  scripts/iframes on localhost before or after acceptance. This is not a complete
  network HAR or live Google-container test. Production loading, cookie behavior
  and forced withdrawal reload were tested with the injected browser boundary;
  the actual unpublished GTM workspace and GA4 delivery remain unverified.
- Bundles: JavaScript 306.87 kB (99.62 kB gzip), CSS 18.86 kB (4.77 kB gzip).
  Existing media is unchanged. No production deployment or GTM publication occurred.

### Approved attribution corrections — November 28, 2026

This correction pass changed only the existing controller, analytics tests,
privacy notice and this document. The original analytics work, branch, consent
gate, singleton, advertising denial, cookie cleanup, route handling, event
schemas and deployment configuration were preserved.

The complete automated suite and production build were each run once after
implementation: **53 tests passed, zero failed; production build passed**.
The focused additions cover all five campaign combinations; invalid, duplicate,
incomplete and sensitive queries; `analytics=off` (including the withdrawal
fallback); exact referral hosts and deceptive host rejection; sanitized context
at script insertion and the first page view; later global/event context; no
campaign overrides on ordinary visits; and no pre-consent attribution. Existing
withdrawal and duplicate-prevention checks also passed.

The browser-boundary fake records the queue at GTM script insertion; Google code
does not run in those tests. No new live Tag Assistant/GA4 validation or debug-query
exception was introduced. Actual tag initialization, automatic-event context,
campaign ingestion, cookie scopes and withdrawal network behavior remain release
gates. Use the no-query preview procedure above after the approved website release.
Current bundles: JavaScript 308.01 kB (100.04 kB gzip), CSS 18.88 kB (4.78 kB gzip).

## Deployment and rollback

Use the existing feature branch → reviewed PR → `main` workflow. Only an approved
merge to main triggers [.github/workflows/deploy.yml](../.github/workflows/deploy.yml).
Do not change Vite's relative base or hash routes. Never publish private review
material. Website deployment and GTM publication are separate approvals.

Before release, complete the GTM/GA4 matrix and privacy-notice review, then test
the unpublished workspace on the approved production origin after website
deployment. Until that is done, this is a locally validated implementation,
**not a verified production analytics release**.

For rollback, revert the approved analytics change via a reviewed PR and the
normal Pages workflow, preserving other portfolio content. With owner approval,
pause the related GTM tags or restore a previously reviewed container version.
Retest network traffic and content afterward. Never reset Git history, copy the
raw Finmate recording into assets, or introduce a direct GA script as a fallback.

## Official references

- [GTM web-container installation](https://support.google.com/tagmanager/answer/14847097)
- [Google Basic Consent Mode implementation](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic)
- [Data layer processing](https://developers.google.com/tag-platform/tag-manager/datalayer)
- [Manual page views and duplicate prevention](https://developers.google.com/analytics/devguides/collection/ga4/views)
- [Single-page application measurement](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications)
- [GA4 configuration and cookie settings](https://developers.google.com/analytics/devguides/collection/ga4/reference/config)
- [Enhanced measurement settings](https://support.google.com/analytics/answer/9216061)
- [Consent verification with Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging)
- [GA4 DebugView](https://support.google.com/analytics/answer/7201382)
