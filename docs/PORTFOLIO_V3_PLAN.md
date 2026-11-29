# Portfolio V3 implementation specification

Phase 1 planning baseline: November 28, 2026, branch `feature/portfolio-v3`,
starting commit `4081ba03e44458163c6781c5756adfd295cde93a`.
No implementation, content rewrite, commit or deployment is authorized by this
document. Findings and metric decisions are in the
[evidence audit](PORTFOLIO_V3_EVIDENCE.md).

## Goal and boundaries

Help a recruiter understand the specialization quickly, choose a relevant
project, and inspect its implementation, contribution and limitations without
having to infer them from technology tags. Preserve the approved navy/slate/cyan
design, all eight course-completion certificates, three featured projects,
Finmate under Additional Work, photo, résumé, source credit and production
consent-managed analytics. Preserve academic/guided qualifiers and project status.

## Current architecture and reuse

| Existing file/component | Current responsibility | V3 treatment |
| --- | --- | --- |
| `src/main.jsx`, `src/App.jsx` | React StrictMode entry, hash-based page resolution, focus/scroll handling and route analytics | Reuse. No new router or duplicate analytics controller. |
| `src/utils/routes.js` | `#/projects/<slug>` plus home-section hashes and legacy singular project route | Keep unchanged unless a separately reviewed compatibility fix is necessary. |
| `src/content/projects.js` | Stable IDs/slugs, featured/additional selection, summary/stack/status, optional cover and paragraph/media sections | Extend incrementally; keep current exports and archive compatibility. |
| `src/data/portfolioData.jsx` | Supplies Finmate's source URL and archived titles to current catalog | Retain dependency; do not delete as apparently obsolete legacy data. |
| `src/pages/HomePage.jsx` | Hero, featured/Additional Work, About, Skills, Certifications, Experience, Contact | Preserve order and existing section anchors. Small Phase 4 project/skill improvements only. |
| `src/pages/ProjectPage.jsx` | Article header/source links, technology list and ordered sections | Reuse as renderer; add optional structured content without replacing legacy sections. |
| `src/components/projects/ProjectCard.jsx`, `ProjectIcon.jsx`, `ProjectStatus.jsx` | Cards, artwork fallbacks and truthful status | Retain; optional concise evidence/scope treatment later. |
| `src/components/projects/ProjectLinks.jsx` | Validated source/overview links and existing analytics handlers | Reuse. No fabricated live demo or duplicate GitHub handlers. |
| `src/components/projects/ProjectFigure.jsx`, `src/components/ui/AssetImage.jsx` | Figure dimensions, lazy images, captions, source links and full-size viewing | Already solve readable media; no new gallery/lightbox library. |
| `src/components/layout/Container.jsx`, `src/index.css` | Shared widths, spacing, responsive styling, focus/reduced-motion rules | Extend existing rules narrowly; no design-system migration. |
| `src/content/skills.js`, `src/components/Skills.jsx` | Six groups/24 unique skills with Foundations/Coursework qualifications | Keep strings/groups and qualifications; optional separate evidence mapping. |
| `src/content/certifications.js`, `src/components/Certifications.jsx` | Eight exact LinkedIn Learning course records and safe credential links | Preserve unchanged; no vendor-certification/proficiency upgrade. |
| `src/content/profile.js`, `site.js`, header/footer/Hero/Contact | Profile, résumé/social URLs, section catalog and accessible navigation | Reuse existing values; no unrelated biography/hero change. |
| `src/analytics/index.js`, `controller.js`, `PrivacySettings.jsx` | Catalog-derived singleton, production/consent guard, sanitized events and withdrawal | Preserve. Read [ANALYTICS.md](ANALYTICS.md) before any interaction changes. |
| `tests/{routes,portfolio,certifications,analytics}.test.js` | Native Node tests, Vite SSR markup, assets and injected browser-boundary analytics tests | Extend meaningful behavior assertions; no new test framework required. |
| `src/assets/projects/`, `public/resume/`, `public/branding/` | Existing approved local project/personal/branding assets | Retain and reuse; add only individually approved evidence in Phase 3. |
| `vite.config.js`, `.github/workflows/deploy.yml` | Relative Vite base and reviewed-main GitHub Pages build/deployment | Preserve `/Portfolio-Website/` hosting and hash refresh behavior. |

Current detail pages are not empty: they already have source links, technology,
sections and figures. Finmate already includes a qualified contribution section.
The gaps are structured scanning, sufficiently scoped result summaries,
source-linked contributions for the data projects, and skills-to-evidence paths.
Urban's profiling-only copy is now stale relative to committed notebooks.

## Recruiter tasks and proposed changes

These are source-based usability assessments, not measured recruiter behavior or
GA4 findings. Validate the later UI against the tasks rather than adding widgets.

| Time/task | Current assessment | Focused recommendation | Review criterion |
| --- | --- | --- | --- |
| 10 seconds: professional direction | Hero already states data analytics/BI/data engineering, with résumé/social/project CTAs | Keep hero and identity. Improve project summaries where evidence justifies it; avoid another introduction or achievement counter. | Reader can identify specialization and reach projects/résumé without hunting. |
| 30 seconds: strongest relevant work | Three featured projects are clear; cards mostly describe tooling/scope. Only Olist has an actual cover. | One concise problem/output-oriented summary per card, at most two useful verified scope facts, optional approved DWH dashboard cover. Keep Urban In Progress. | Cards communicate warehouse/report/platform differences without dense text or misleading business impact. |
| 2 minutes: evidence/contribution/results | Source links/figures work, but data-project narratives are short and mostly unstructured | Optional summary/scope, problem/implementation, contribution, results/limitations and pinned resources. Reuse full-size figures; add local contents navigation only when page length warrants it. | Reader can locate implemented versus planned scope, personal versus team work, evidence and limitations without reading the whole page. |
| Skills to evidence | Categorized tags/qualifications exist; no project links | Add a restrained “Project evidence” link for genuinely supported skills/groups, using known project slugs. Retain coursework labels and course section. | No duplicate skills, no false project link for course-only tools, usable keyboard navigation. |
| Next action from a case study | Source code and Back to projects already present | Reuse profile résumé/contact values for compact end-of-case CTAs and optionally one related project | Correct destination, accessible name, no new form or invented demo. |

## Recommendations selected for later review

“Selected” means justified for phased implementation, not permission to implement
before the owner approves the next phase.

- Add optional structured case-study sections and evidence/resource references,
  with compatibility for every existing record.
- Retain problem, decisions, actual outputs and limits; add a contribution section
  only with the evidence register or explicit owner confirmation.
- Prefer verified structural scope metrics to unverifiable outcome badges. Keep
  historical report amounts labeled as displayed report results, not impact.
- Update Urban's narrative to acknowledge implemented Bronze/Silver/Gold/manifest
  code, while withholding claimed run totals and preserving proposed reporting.
- Reuse Olist and approved Finmate images. Consider DWH's new dashboard after
  visual approval. Defer its mart image because labels differ from current SQL;
  no need to import every available diagram.
- Keep local figure dimensions/alt/captions and full-size controls; keep the
  existing mobile navigation, sticky header, focus and reduced-motion behavior.
- Add only evidence-backed skill links and compact project CTAs. Prefer existing
  analytics event schemas and route-driven views.

### Rejected or deferred

| Recommendation | Decision/reason |
| --- | --- |
| New router, CMS, database, gallery framework or case-study package | Reject: optional data and existing React components suffice. No dependency required. |
| Animations, filters, skill percentages, extra badges or repeated hero summaries | Reject: no demonstrated recruiter task requires them. |
| Public Urban “3.47M processed,” zero-error or end-to-end success badges | Defer: no saved execution output; source-profile documentation conflicts. |
| Four Olist report pages or independently validated DAX claims | Reject: two report pages verified; exact measures/refresh still unvalidated. |
| Claimed business uplift, production SLAs or invented troubleshooting stories | Reject: unsupported. Potential value must be explicitly hypothetical. |
| Sole authorship of guided DWH or team Finmate | Reject: preserve credits and verified contribution limits. |
| New Finmate screenshots or raw video hosting | Defer: approved crops already suffice; raw video must never be copied into website assets. |
| New media/TOC engagement events | Defer until a concrete measurement question and schema/privacy review justify them. |
| Unqualified skill promotion | Reject: retain coursework/foundations unless new implementation evidence and owner review support a specific change. |
| Rewriting all existing case studies at once | Reject: enrich one evidence-backed record at a time; preserve approved copy where accurate. |
| Fixing external project READMEs/code during portfolio work | Defer to separately authorized tasks in those repositories. |

## Incremental data model

Keep the current record and `caseStudy.sections`. Extend their shape rather than
creating thirteen compulsory top-level fields or an alternate content system.
All new fields are optional; the current records must render unchanged.

```js
// Specification only: illustrative extension, not current application code.
{
  // Existing id, slug, title, category, summary, cardSummary, stack, status,
  // featured/listed, githubUrl/demoUrl and cover remain unchanged.
  caseStudy: {
    executiveSummary: 'Optional concise statement, only if it adds to summary.',
    scope: 'Optional project context and implemented boundaries.',
    metrics: [
      {
        id: 'input-files', value: '6', label: 'CRM/ERP CSV inputs',
        qualifier: 'Source-file count, not external service integrations.',
        evidenceIds: ['warehouse-crm-inputs', 'warehouse-erp-inputs']
      }
    ],
    sections: [
      {
        id: 'implementation', // stable, unique within project; optional for old data
        kind: 'technicalImplementation', // optional semantic key
        title: 'Implementation',
        body: 'Existing string paragraphs remain supported.',
        bullets: ['Optional short implementation or contribution points.'],
        evidenceStatus: 'VERIFIED',
        evidenceIds: ['warehouse-crm-inputs', 'warehouse-erp-inputs'],
        media: existingMediaObject // existing optional figure shape, unchanged
      }
    ],
    resources: [
      {
        id: 'warehouse-crm-inputs', label: 'CRM input files',
        url: 'https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/datasets/source_crm',
        evidenceStatus: 'VERIFIED'
      },
      {
        id: 'warehouse-erp-inputs', label: 'ERP input files',
        url: 'https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/datasets/source_erp',
        evidenceStatus: 'VERIFIED'
      }
    ],
    relatedProjects: ['ecommerce-power-bi-analytics'] // existing catalog slugs
  }
}
```

Phase 3 must attach all supporting sources. Do not introduce the example's
placeholder prose or identifiers such as `existingMediaObject` into live records.

### Field mapping and rendering rules

| Requested concept | Proposed representation |
| --- | --- |
| executiveSummary, scope | Optional short case-study fields; hide when absent. Do not repeat the current summary verbatim. |
| problem, contributions, architecture, technicalImplementation, challenges, results, businessValue, lessonsLearned | Ordered sections with optional `kind`, existing title/body/media, optional bullets/citations. Only add sections with supported, nonempty content. |
| metrics | Optional scoped facts with label, qualifier and evidence references; maximum two on cards, a small set in detail. Omit entirely if unsupported. |
| resources | Pinned source/README/notebook/artifact links, validated using existing link utilities and `ExternalLink`. |
| relatedProjects | Optional known catalog slugs; resolve via existing project records and `projectHref`, excluding current/unlisted/unverified projects. |

- Keep evidence-status values identical to the audit. They are editorial metadata,
  not a row of badges everywhere. Display plain contextual wording such as
  “Proposed architecture” or “Academic team project” where material.
- Reject unsupported metric/contribution records during content review. Runtime
  rendering should tolerate omitted fields and filter blank optional sections;
  tests should catch invalid IDs, missing citations and invalid related slugs.
- Use text/React nodes for content, not raw HTML, Markdown execution or
  `dangerouslySetInnerHTML`. No new parser dependency.
- Keep `media` as one optional figure per section initially. Multiple figures can
  be placed in distinct meaningful sections; no media-array migration is needed.
- Preserve media provenance/source links independently of resource citations.
- Preserve record IDs/slugs and normalized exports, including unlisted legacy
  verification notices and the portfolio record. No URL changes.
- Add section IDs only when useful. A table of contents should appear only for
  sufficiently long, populated pages; choose a stable threshold in Phase 2 review
  rather than adding it to every two-section case study.

### Hash-routing constraint

`#/projects/finmate#contributions` is not a supported route. A plain
`href="#contributions"` also leaves the case-study route. Do not append a second
fragment or add route-query behavior to solve a contents menu.

If a contents menu is approved, keep the current route hash. Use in-page controls
that scroll to a stable section ID and move focus to its heading, respecting
sticky-header offsets and reduced motion. Label the navigation clearly, retain
native keyboard controls, and do not create new history/page-view transitions.
Durable links to subsections are deferred; current project URLs remain shareable.

### Skills evidence shape

Keep `skillGroups[].skills` strings and `skillQualifications` to avoid a broad
schema migration. An optional export such as `skillEvidence` can map an exact
existing skill name to a small array of project slugs. Validate all keys/slugs and
do not add extra skill lists. Limit visible evidence links if repeated destinations
would clutter the grid; a group-level link can cover several supported skills.
Do not link Airflow/dbt/ADF/Fabric to Urban solely because they fit its future stack.

## Analytics preservation and interaction matrix

Authoritative configuration/validation procedure:
[ANALYTICS.md](ANALYTICS.md). The existing integration uses `GTM-PRQWCPRX` and
`G-TF7QELTXMB`; preserve both identifiers. It is a catalog-derived singleton,
production-origin/path gated, consent-first loader with advertising denial,
manual logical page views, approved campaign tuples, exact referral sanitization,
safe parameter schemas and withdrawal/cookie cleanup. No direct GA script.

| Interaction | Existing coverage | V3 action / limitation |
| --- | --- | --- |
| Project navigation | `navigation_click`, known project/section destinations | Reuse helpers and valid `projects/<slug>` values. Do not send arbitrary text/URLs. |
| Case-study view | Route-driven `project_view` plus `portfolio_page_view` → GA4 `page_view` | Already catalog-based. Never add a second `project_view` to the card click or render body. |
| Résumé | `resume_view`, `resume_type: pdf` | Reuse existing PDF action and `project_detail` location for any approved CTA. There is no implemented `resume_download` event or new download action. |
| Project/profile source | `github_click` using known project ID or profile | Reuse `ProjectLinks`; avoid wrapping a tracked link in another tracked handler. |
| LinkedIn | `linkedin_click` | Already supported; retain current handlers. |
| Contact | `contact_click`, generic `contact_method: email` | No email address, message content or recruiter information in parameters. |
| Certificates | `certificate_view`, catalog-resolved ID/title | All eight are already covered. Do not add direct outbound auto-tracking. |
| Related project CTA | Existing navigation destination with `link_location: project_detail` | Reuse; destination page creates its own view. |
| Skill evidence links | Catalog destination supported, but no `skills` link-location enum | Initially rely on destination route views. If click-origin measurement is approved later, add only `skills` to the location allowlist plus tests/docs; do not mislabel it `project_card`. No new GA4 event/tag is needed for that parameter value. |
| Case-study contents | Local scroll/focus, no new logical page | No event needed. Never weaken destination allowlisting for arbitrary headings. |
| Figures/full-size/source attribution | Not specifically tracked | Preserve existing behavior. No demonstrated need for a new media event in this plan. |

Preserve all five exact campaign tuples: linkedin/social/portfolio,
github/referral/portfolio, resume/document/job_search,
email/email/recruiter_outreach, application/referral/job_search. Keep
`analytics=off`, exact query/referral rules and query-free page context. Never
add identifiers, raw referrer URLs or extra attribution storage.

The main Google Tag has seven static parameters: `send_page_view: false`,
`allow_google_signals: false`, `allow_ad_personalization_signals: false`,
`ads_data_redaction: true`, `cookie_prefix: portfolio`,
`cookie_path: /Portfolio-Website/`, `cookie_domain: none`. Preserve sanitized
global context before initialization and route updates; `page_location`,
`page_title`, `page_referrer` stay explicit DLV mappings on the eight event tags,
not static main-tag configuration. Keep enhanced measurement restrictions and
the no-query Tag Assistant procedure from the existing guide.

No GTM/GA4 manual configuration change is required for content/renderer changes
using existing events. Any new event or schema change needs separate review and
documentation; GTM publication/settings changes require explicit owner approval.
Live GTM/GA4 receipt/cookie/withdrawal validation remains unconfirmed by this audit;
do not present local fake-browser tests as live service validation.

## Reviewable implementation roadmap

Each phase requires fresh owner authorization, a local diff review and an explicit
stop before commit/push unless separately authorized. Avoid bundling the phases.

### Phase 2 — Optional model and reusable renderer

- **Files:** `src/pages/ProjectPage.jsx`; proposed new
  `src/components/projects/CaseStudySection.jsx` and `CaseStudyMetrics.jsx` only
  if extraction keeps the renderer clearer; `src/index.css`;
  `tests/portfolio.test.js`. If contents navigation is approved, a small
  `CaseStudyContents.jsx` may be added. Do not create components for every field.
- **Tasks:** support optional scope/summary, section bullets and evidence links,
  metrics/resources/related-project blocks with empty-state omission. Resolve
  resources safely. Add synthetic fixtures for optional fields without rewriting
  live project copy. Reuse existing figures/links/status/container. Add local
  contents controls only for long pages and test focus/hash preservation.
- **Dependencies:** existing React/Vite/native Node tests only. No new package,
  router, production analytics or public asset required.
- **Risks:** empty headings; duplicate summaries; loss of old paragraph/media
  support; bad URLs; incorrect hash changes; duplicate route events.
- **Acceptance:** existing project markup/content remains present; old records
  still render; optional sections have semantic headings and hide when empty;
  no raw HTML, broken citations, new routing or analytics changes.
- **Tests:** extend SSR tests with legacy and structured fixtures, blank-field
  omission, valid resources/related slugs and unique IDs. Test any contents
  interaction in browser for keyboard/focus/history. Run `npm test` and build;
  inspect four project routes at 375/768/1440 px.
- **Stop:** show renderer/fixtures and narrow CSS diff for review. Stop on a
  required router/schema migration, design alteration or unexpected legacy loss;
  do not silently broaden scope. No project narrative rewrite in this phase.

### Phase 3 — Verified narratives, metrics and media

- **Files:** `src/content/projects.js`, `tests/portfolio.test.js`,
  `src/assets/README.md`, `docs/CONTENT_VERIFICATION.md`; approved additions only
  under `src/assets/projects/sql-server-data-warehouse/` (suggested
  `sales-performance-overview.png`). Defer the mart image's schema-label mismatch.
  Update this
  evidence document only for new verified evidence, not to upgrade claims by assertion.
- **Tasks:** enrich one project at a time using the evidence matrices. DWH:
  preserve guided credit and view terminology, add source scope and approved
  dashboard. Olist: explain metric grain/report observations and Desktop gaps.
  Urban: update profiling-only scope to actual notebook code, preserve In Progress
  and proposed reporting; withhold numerical run outcomes. Finmate: preserve its
  existing contribution/academic limitations and safe crops; restructure only
  when it improves scanning. Add pinned resources and scoped metrics, no filler.
- **Dependencies:** Phase 2 renderer review; owner selection of new DWH media.
  Stronger metrics/personal lessons depend on facts listed in the evidence audit.
  Missing facts do not prevent a code-level narrative with honest limitations.
- **Risks:** code mistaken for successful execution, tutorial/team ownership
  inflation, inaccurate slicer context, stale documentation, unsafe media.
- **Acceptance:** every new factual claim has a pinned source; actual/proposed
  boundaries visible; no unsupported outcome; current IDs/status/lineup retained;
  media has intrinsic size, caption, alt, provenance and safe full-size viewing.
- **Tests:** assertions for scope/credit/contributions/status/source links and
  optional metric labels; check imported files exist and SVGs have no broken
  external dependencies. Review actual images for privacy, not filenames alone.
  Run tests/build and check all figures at 375/768/1440 px.
- **Stop:** show each project's copy/media diff for owner review. Withhold rather
  than guess any disputed metric/contribution. Do not modify external repositories,
  import raw data/PBIX/video, or remove existing approved screenshots.

### Phase 4 — Cards, skills evidence and project navigation

- **Files:** `src/content/projects.js`, `src/components/projects/ProjectCard.jsx`,
  `src/content/skills.js`, `src/components/Skills.jsx`, `src/pages/ProjectPage.jsx`,
  `src/index.css`, `tests/portfolio.test.js`; `src/pages/HomePage.jsx` only if
  existing composition needs a small prop adjustment. `tests/analytics.test.js`
  for any added tracked CTA using the existing schema.
- **Tasks:** concise output-oriented summaries, at most two meaningful scoped
  card facts, approved DWH cover if selected; retain icon fallback and current
  featured order. Add validated skill-to-project evidence links without new
  categories/duplicates or silent qualification changes. Add compact related
  project/résumé/contact actions using existing values and helpers.
- **Dependencies:** Phase 3 approved copy/media and model. Initially rely on
  route-driven views for skill evidence. Only if explicitly approved, a separate
  narrow schema task may touch `src/analytics/controller.js`,
  `tests/analytics.test.js`, `docs/ANALYTICS.md` to add a `skills` location value.
- **Risks:** dense cards, mismatched heights, course exposure promoted to practice,
  inaccessible links, incorrect location labels or duplicate click handlers.
- **Acceptance:** same design/hero/About/Experience/certificates and section order;
  three featured projects plus Finmate; 24 unique current skills unless a specific
  change is approved; eight credentials unchanged; working source/résumé/contact
  actions; useful reading order and no overflow at all target widths.
- **Tests:** card order/links/counts, unique skills, accurate qualifications,
  evidence slug lookup, related-project exclusion rules and tracked CTA schema.
  Browser keyboard/mobile-menu/back/forward/direct refresh checks; tests/build.
- **Stop:** present homepage/detail CTA changes for visual review. Stop if
  qualification, analytics schema or design changes would exceed approval.

### Phase 5 — Regression, accessibility, security and release review

- **Files:** review `tests/routes.test.js`, `tests/portfolio.test.js`,
  `tests/certifications.test.js`, `tests/analytics.test.js` and all implementation
  files touched in Phases 2–4. Update `README.md`, `docs/MAINTENANCE.md`,
  `docs/CONTENT_VERIFICATION.md`, `src/assets/README.md` only where current
  instructions/provenance need reconciliation. `docs/ANALYTICS.md` changes only
  for an actually approved interaction/schema change. No planned package,
  lockfile, Vite, deployment-workflow or metadata changes.
- **Tasks:** review complete diff for unrelated files/PII/unsafe rendering/links;
  verify ignored review material and no generated artifacts staged. Check
  accessible names/landmarks/heading order/focus, contrast, reduced motion,
  figure readability, mobile navigation and responsive layout. Compare JS/CSS
  and media payloads to baseline; add no preload/heavy dependency without reason.
- **Dependencies:** approved prior phases and any resolved evidence questions.
  Actual GTM/GA4 validation needs the owner's unpublished workspace/live access;
  website publishing and GTM publishing remain separate approvals.
- **Acceptance:** complete tests/build pass; production dependency audit reviewed;
  stable hash routes/legacy notices, all four case studies, eight courses,
  résumé/headshot/branding and media work under the Pages base; zero observed
  overflow or console errors in recorded browser checks. No consent or privacy
  regression, invented claims, sensitive media or duplicate views/events.
- **Tests/commands:** `npm ci`, `npm test`, `npm run build`,
  `npm audit --omit=dev`; preview with
  `npm run preview -- --base /Portfolio-Website/`. Inspect 375/768/1440 px,
  project direct refresh/history, tab/Enter/Escape/menu/focus, all CTAs and
  full-size figures. Run automated accessibility checks if available; supplement
  with keyboard and visual checks rather than claiming tool-only compliance.
  Run existing analytics tests for pre-consent isolation, production guard,
  campaign/referral sanitization, initial/subsequent context, withdrawal and
  duplicate prevention. Localhost must not load Google even after consent.
- **Stop:** issue a release recommendation with blockers/warnings and exact
  outstanding manual checks. No automatic commit, push, merge, deployment or GTM
  publication. Security/privacy failures block publication; unresolved output
  metrics must be omitted, not resolved by lowering evidence standards.

## Acceptance gates across all phases

1. Existing route URLs and IDs survive; no nested-fragment routing workaround.
2. Narrative distinguishes code, executed output, planned work, guided origins,
   team work and confirmed individual contribution.
3. No compulsory empty case-study sections or duplicate summaries/skill lists.
4. Existing images, sources, eight certificates, résumé and design are preserved.
5. Optional links are validated, accessible and use safe external behavior.
6. Analytics identifiers, consent/privacy controls, safe schema and manual views
   remain intact; no extra scripts or duplicate listeners.
7. Only evidence-supported metrics approved for their exact scope are displayed.
8. Each phase is reviewable independently and stops at its authorization boundary.

## Phase 1 validation record

- `npm test`: **53 passed, zero failed**, including route, portfolio, eight-course,
  qualified-skill, asset and consent/attribution/withdrawal regression checks.
- `npm run build`: **passed**, Vite 6.4.6; 1,900 modules transformed.
  JavaScript 308.01 kB (100.04 kB gzip), CSS 18.88 kB (4.78 kB gzip).
- Checked 75 Markdown references against repository files, local heading anchors
  and inspected pinned source paths: no missing targets. Commit/PR evidence links
  correspond to inspected GitHub API records. This is not a public-site link crawl.
- Confirmed current relative Vite base and existing main/master Pages workflow;
  neither was changed. No new browser/UI or live GTM validation was performed
  because Phase 1 changes documentation only.
- Working tree contains only the two new V3 planning documents; all tracked
  application/configuration/media files remain unchanged. Build output stays
  ignored, as does `/review-assets/`. No commit, push, merge or deployment occurred.

## Exact next implementation recommendation

Authorize **Phase 2 only**: extend the existing detail renderer with optional
section bullets, scoped metrics and pinned resource links, proven with synthetic
fixtures while existing project records render unchanged. Preserve current
figures/hash routes/analytics. Keep related CTAs and contents navigation optional;
omit them from the first slice if they would obscure the compatibility review.
Do not rewrite narratives, import media or change homepage cards until that
renderer is reviewed. Stop before committing or pushing.
