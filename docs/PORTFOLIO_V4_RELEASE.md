# Portfolio V4 release verification

## Release information

| Item | Record |
| --- | --- |
| Release | Portfolio V4 — Editorial Design & Data Storytelling Upgrade |
| Release date | December 6, 2026 |
| Production website | [Abid Sharier's portfolio](https://abidstent.github.io/Portfolio-Website/) |
| Production commit | [`19f131e0571aff495ef6c6195d4453a1207a3df6`](https://github.com/AbidsTent/Portfolio-Website/commit/19f131e0571aff495ef6c6195d4453a1207a3df6) |
| Feature commit | [`35f8662d6a717e188affb2373144ffbb21b75d29`](https://github.com/AbidsTent/Portfolio-Website/commit/35f8662d6a717e188affb2373144ffbb21b75d29) |
| Pull request | [PR #10 — V4 editorial design and storytelling](https://github.com/AbidsTent/Portfolio-Website/pull/10), merged into `main` |
| GitHub Pages deployment | [Workflow run 47650045495](https://github.com/AbidsTent/Portfolio-Website/actions/runs/47650045495), completed successfully for the production commit |

The release preserves the four project case studies, their evidence and attribution,
existing routes, personal assets, skills, certifications, and consent-first analytics.

## Verification basis

This record combines the Checkpoint C production acceptance audit with the owner's
subsequent confirmation of the remaining manual checks on December 6, 2026.

- The audit directly verified Git and deployment state, automated validation,
  desktop presentation, responsive layout, routing, links, keyboard behavior,
  consent behavior, and observable analytics requests.
- The owner confirmed the completed mobile and tablet visual review,
  reduced-motion test, NVDA smoke test, GA4 HTTP 204 responses and Realtime events,
  duplicate-event navigation check, and accessible analytics-cookie removal.
  These confirmations close the corresponding follow-up items from Checkpoint C.

The manual follow-up results are recorded from the owner's confirmation; they were
not rerun as part of this documentation-only closure task. The feature and
production merge commits have identical tracked file contents.

## Automated validation

The release audit ran the following checks against the V4 source tree:

| Check | Result |
| --- | --- |
| `npm ci` | Passed |
| `npm test` | 79 tests passed; zero failures |
| `npm run build` | Production build passed |
| `npm audit --omit=dev` | Zero production dependency vulnerabilities reported |
| Responsive layout checks | Passed at 375px, 768px, and 1280px; no horizontal overflow observed |

The tests include routing, case-study rendering, project evidence, skills,
certifications, links, branding assets, analytics consent, query restrictions,
sanitized attribution, withdrawal, and duplicate prevention.

## Production verification

- All four case-study routes were verified, including direct refresh:
  [SQL Server Data Warehouse](https://abidstent.github.io/Portfolio-Website/#/projects/sql-server-data-warehouse),
  [Olist E-commerce Power BI Analytics](https://abidstent.github.io/Portfolio-Website/#/projects/ecommerce-power-bi-analytics),
  [Urban Mobility Data Platform](https://abidstent.github.io/Portfolio-Website/#/projects/urban-mobility-data-platform),
  and [Finmate](https://abidstent.github.io/Portfolio-Website/#/projects/finmate).
- The homepage and the top, middle, and end of each case study were reviewed on
  desktop. Mobile and tablet visual review was subsequently completed and
  confirmed by the owner.
- Project images, proportions, captions, source attribution, and the Proposed
  architecture distinction were preserved.
- All twelve skill evidence links, related-project destinations, source-code
  repositories, browser back/forward behavior, legacy singular routes, and
  hash-route 404 screens were checked.
- The [résumé PDF](https://abidstent.github.io/Portfolio-Website/resume/Abid_Sharier.pdf)
  returned HTTP 200 and matched the approved file. All eight LinkedIn Learning
  credential URLs returned HTTP 200; their destinations and safe external-link
  attributes were checked.
- Contact destinations and the footer's Privacy Settings action were checked.
- Keyboard navigation and visible focus were checked, including the skip link,
  Tab/Shift+Tab, mobile-menu Escape behavior, focus restoration, section offsets,
  and focusable enlarged diagrams with arrow-key panning.
- Heading order, landmarks, image alt text, and readable text/focus contrast were
  inspected. Reduced-motion behavior was tested and an NVDA screen-reader smoke
  test was completed, as confirmed by the owner.
- All 24 skills, six skill groups, twelve evidence links, and eight certificates
  remained present. No browser console errors were observed during the audit.

## GA4 verification

The live audit and owner-confirmed follow-up established the following results:

| Check | Result and evidence basis |
| --- | --- |
| Consent-first loading | No Google resources were observed before consent or after rejection. GTM container `GTM-PRQWCPRX` and the GA4 library for `G-TF7QELTXMB` loaded successfully after acceptance. |
| Collection response | GA4 collection returned HTTP 204, confirmed by the owner. |
| Realtime events | The owner confirmed `page_view`, `project_view`, and `navigation_click` in the authorized GA4 Realtime account. |
| Duplicate-event navigation | The owner confirmed that the duplicate-event navigation check passed. |
| Acceptance and persistence | Consent acceptance and persistence across refresh were checked in the live audit. |
| Cookie removal | Consent withdrawal removed accessible portfolio analytics cookies, confirmed by the owner. |
| Withdrawal and reload | No new GTM/GA4 requests were observed after withdrawal and reload; denial persisted after further navigation and refresh. |
| Strict URL parameter protection | `analytics=off`, incomplete campaigns, unknown keys, and duplicate parameters prevented Google loading in live checks. Regression tests covered all five approved campaign combinations and rejected unapproved or sensitive values. |
| Sanitized attribution | An approved LinkedIn campaign request used the approved campaign values while `page_location` excluded query parameters. Observed route requests used sanitized page and referrer context. |

The existing [analytics architecture and configuration guide](ANALYTICS.md)
remains the reference for event schemas, the seven Google Tag parameters,
campaign/referral restrictions, consent behavior, deployment, and rollback.
This closure record does not change or republish GTM/GA4 configuration.

## Limitations

- NVDA testing was a smoke test, not a complete WCAG accessibility audit or a
  guarantee across all browsers and assistive technologies.
- GA4 Realtime confirmation is not a comprehensive analytics data-quality audit.
- Results reflect tests performed on December 6, 2026, for this release. Future
  changes require their own verification.

## Final status

**Released and accepted, with no confirmed outstanding release blockers.**

The owner-confirmed follow-up checks complete the V4 production verification
record. Future maintenance should follow the existing [maintenance guide](MAINTENANCE.md)
and preserve the [analytics architecture](ANALYTICS.md).
