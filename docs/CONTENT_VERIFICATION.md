| Existing direct route only | [Portfolio Website](https://github.com/AbidsTent/Portfolio-Website) | In progress | Local V2 changes exist and remain unpublished; the remote repository is not claimed to contain this uncommitted implementation. |

No verified hosted dashboard/demo URL was found for the selected projects. All
`demoUrl` values stay null; repository and real case-study links are the available
actions. No inferred GitHub Pages, Power BI Service, or hosted application URL is
used.

### SQL Server Data Warehouse

Phase 3A review: November 29, 2026. Latest inspected `main`:
`25b37b78548f5d943b4d9b157a8c016c1dbeae2d`.
This supersedes the earlier DWH review at `e47ee27631ea8b90b074e42e1932c58c9213a8d8`;
the other project reviews below are unchanged.

Sources:

- [README and guided-project context](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/README.md),
  [six CRM/ERP input files](https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/datasets).
- [Bronze DDL](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/bronze/ddl_bronze.sql),
  [Bronze loader](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/bronze/ddl_load_data.sql),
  [Silver procedure](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/silver/proc_silver_data),
  [Gold views](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/gold/gold_ddl).
- [Silver quality SQL](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/tests/quality_check_silver),
  [Gold quality SQL](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/tests/gold_quality_check),
  [sales/customer/product analysis SQL](https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/analytics).
- [Saved PBIX](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/sales_dashboard.pbix),
  [artifact contribution commit](https://github.com/AbidsTent/DWH-Project/commit/ffae8ff90df4ffbf9aa5d5efb7ef29ffed50a9ba).

Read-only method: checked the latest branch/tree and relevant history through
GitHub. All 24 files in the existing temporary audit snapshot matched the latest
tree's Git blob hashes. Inspected the CSV headers, SQL, README, diagrams,
dashboard screenshot and PBIX ZIP report definitions. No SQL Server, Power BI
Desktop or external project execution was performed. The source repository was
not modified. See the original [D1–D9 register](PORTFOLIO_V3_EVIDENCE.md#sql-server-data-warehouse-d1d9)
for the Phase 1 evidence classifications; this section adds the Phase 3A findings.

Public structural metrics are limited to:

| Metric | Evidence and qualification |
| --- | --- |
| 6 source CSV inputs | Three CRM and three ERP files in `datasets/`; two source systems, not six enterprise integrations. |
| 3 warehouse layers | Bronze source loading, Silver transformations, Gold analytical views. A code/design count, not proof of an executed pipeline. |
| 2 Gold dimension views | `gold.dim_customers` and `gold.dim_products`; neither is a materialized Gold table. |
| 1 Gold fact view | `gold.fact_sales` selects sales-detail records; no processed-row count or one-row-per-order guarantee. |

Verified implementation includes `BULK INSERT` full refreshes, customer
deduplication using `ROW_NUMBER`, value/identifier standardization, conditional
date handling and sales/price corrections. Product dates use `LEAD`; Gold filters
to current product records, uses generated dimension keys and prefers CRM gender
with ERP fallback. Analytical SQL uses distinct order counts, `NULLIF`, CTEs,
`LAG` comparisons, customer segments and `DENSE_RANK` product/category rankings.
Silver and Gold inspection queries exist; they are not an automated test suite
or evidence of passing validation. Some Silver-quality queries inspect Bronze.

The non-merge artifact commit under `AbidsTent` adds the PBIX and three PNG
diagrams/screenshots. The README documents recreating the Data With Baraa guide.
The narrative preserves guided attribution; independent design extensions,
personal debugging incidents and first-person lessons beyond that documentation
are withheld. A commit recording an upload does not prove original authorship
of every design decision or embedded measure.

PBIX metadata contains one page, `Sales Overview`, at 1920 × 1080 with four card
visuals and sales comparison/trend visuals. This verifies a saved report artifact,
not refresh correctness or DAX calculation results. There is no separate Power BI
documentation/exported model schema in the inspected tree; the README's planned
dashboard language lags the actual PBIX and screenshot.

**Confirmed reproducibility concern:** `scripts/bronze/ddl_bronze.sql` defines
`bronze.crm_cust_info.cust_id`, while `scripts/silver/proc_silver_data` reads
`cst_id` from that table. This inspected naming mismatch must be reconciled and
tested in SQL Server before claiming a reproducible fresh run. It was not fixed
in the external repository. The public Scope & Validation section summarizes
the source-schema inconsistency and execution boundary; the exact naming detail
stays in this verification record. Other boundaries remain:
environment-specific load paths; no verified SQL execution/pass outputs, Desktop
refresh, incremental pipeline, CDC, orchestration, commercial deployment or
performance results. `ROW_NUMBER` keys in views do not establish durable
historical key management or SCD Type 2 behavior. No source-record counts,
dashboard amounts or timings were added as achievement metrics.

Media decisions (candidates remain outside production assets):

| Asset | Review and proposed placement |
| --- | --- |
| [Existing architecture SVG](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/Architecture%20diagram.svg) | Existing local 1412 × 2040 figure retained unchanged, including guided credit and original pinned attribution. It illustrates design rather than run success. |
| [Executive dashboard](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/executive_dashboard.png) | 1861 × 1045 PNG, 178,564 bytes. Visually reviewed: aggregate KPI/product/country/category data, no account, email or credential panel visible. Recommend a full-width detail figure beside analytical outputs, captioned as a saved report with the displayed date range and Country/Category All. No refresh/impact claim. Owner approval is required before import. |
| [Data integration diagram](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/Data_integration.png) | 1519 × 742 PNG, 99,816 bytes. Schema labels only; no personal records visible. Optional source-context figure if approved, clearly labeled conceptual: Silver derives the category ID from the CRM product key before the Gold category join. The image's key labels are not an exact current join/schema specification. It may be redundant with the retained architecture SVG. |
| [Data-mart diagram](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/data_mart.png) | Withheld: uses `order_number`/`sales_amount` versus code's `order_id`/`total`, other differing labels, and a duplicated `country` field. Do not publish without resolving the discrepancy. |

The final editorial pass leads with the six inputs, three layers, SQL modeling
and analytical deliverables. Execution caveats are consolidated in Scope &
Validation. Nine central resource entries remain: the duplicate architecture
entry was removed, while the existing figure keeps its original pinned source
and guided credit. Both media candidates above remain outside production assets.

Phase 3A changes this project's `caseStudy` data, relevant content tests and
this verification section. The owner-approved presentation refinement adds a
shared desktop-only metric-grid rule at the existing 1024px breakpoint: a 12rem
minimum track permits four evenly sized cards in the narrow detail container.
Mobile/tablet retain the existing 14rem minimum and automatic fitting. No
project-specific selectors, component redesign or dependency is introduced.
Homepage summaries/cards, other project records, architecture media, renderer
components, routing and analytics are preserved.

### E-commerce Power BI Analytics

Phase 3B review (2026-11-29): latest `main` revision remains
`cb0bbf1e114faed20269d029df4c223fa6202c76`. The GitHub branch, complete tree
and commit history were inspected read-only. Cached README, provenance, dictionary,
model, metric, quality and findings documents, PBIX and screenshot matched the
revision's Git blob hashes. No source repository files were changed.

Sources:

- [README](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/README.md),
  [model](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_model.md),
  [metric/DAX documentation](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/metrics_and_dax.md).
- [Data quality](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_quality.md),
  [insights](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/insights.md),
  [inspected Executive Overview image](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/screenshots/executive_overview.png).
- [Dataset provenance](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/data/README.md)
  and [data dictionary](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_dictionary.md).
- [Saved PBIX artifact](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/Olist_Ecommerce_Analytics.pbix)
  and [initial artifact upload](https://github.com/AbidsTent/ecommerce-powerbi-analytics/commit/6b8ce75770ce53ea32feda88b9b926ca943aefa5).
- [Phase 1 source register O1–O7](PORTFOLIO_V3_EVIDENCE.md#e-commerce-power-bi-analytics-o1o7)
  retains the evidence classifications and withheld claims.

**Artifact verification:** read-only PBIX ZIP inspection finds two
`Report/definition/pages/*/page.json` files: `Page 1` and `Executive Overview`,
both 1920 × 1080. Executive Overview has four `cardVisual` definitions bound to
Delivered Item Revenue, Delivered Orders, Orders With Items and Average Order
Value. Page 1 contains tables, cards, a trend and category/status analysis
bindings, including month-over-month measure references. Two pages does not
mean two equally polished executive dashboards, and four KPI cards does not
mean four pages. These are the two qualified structural metric cards used in
the case study, not business-performance metrics.

**Documented preparation/model:** historical Brazilian Olist public marketplace
CSVs from Kaggle; orders and items at distinct grains, customers, products,
Portuguese-to-English category translation and DimDate. The README describes
Power Query missing-value profiling and a left outer category merge; report
bindings reference `category_display_name`. The model/quality documents describe
join coverage, key uniqueness, missing dates/categories and preserving unmatched
products. Saved relationship settings and exact Power Query output were not
independently inspected. No star schema, cardinalities or specific fallback
expression is asserted as verified implementation.

**Metric interpretation:** delivered item revenue sums delivered-order item
prices, excludes freight and is not recognized accounting revenue. Delivered
orders and orders with items are different order populations; documented AOV
divides delivered item revenue by delivered orders. State comes from customer
location, categories from products, and the trend groups by purchase month with
the recorded delivered outcome. Item-level row counts must not inflate distinct
order counts. Metric documentation discusses DAX concepts; named PBIX measure
bindings do not establish exact expressions or evaluated results.

**Historical findings:** the existing 1828 × 1026 screenshot, Year and Category
both All, supports SP leading RJ, Health Beauty leading Watches Gifts at about
R$1.23M, and approximately R$987.8K for November 2017. The insights document
identifies that month as the supplied-data peak. New copy uses rounded,
screenshot-supported amounts, not the more precise documented CSV results.
Findings explain customer geography, item-value rather than margin/volume, and
partial historical-window boundaries. The screenshot, alt text, caption,
attribution and full-size link are unchanged; no new media was imported.

**Scope and withheld claims:** exact embedded DAX, active relationships and
cross-filter directions, slicer propagation, category-contribution denominator,
refresh and independently reproduced CSV reconciliations remain Desktop/data
validation gaps. The static insight panel describes the full dataset regardless
of slicers. These limits appear together in the public Scope & Validation
section. No realized sales uplift, cost savings, adoption, live client engagement,
production deployment or personal troubleshooting story is claimed. Commit
`6b8ce75` by AbidsTent supports the artifact upload; sole authorship of every
transformation/measure and individual development challenges require owner
confirmation. Reporting uses remain explicitly potential, not measured impact.

### Urban Mobility Data Platform

Reviewed revision: `811af309b917548f25b5b6a59c2bc812beec2327`.

Sources:

- [README](https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/README.md),
  [profiling notebook](https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/notebooks/01_source_profiling.ipynb).
- [Progress log](https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/docs/progress.md),
  [source profile](https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/docs/source_profile_2025_01.md),
  [incremental-ingestion decision](https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/docs/adr/001-file-level-incremental.md).

Verified: public repository, foundation scaffold, Python/PySpark source-profiling
notebook reading January 2025 yellow taxi Parquet from a Databricks volume.
Notebook code defines null, timestamp/duration, distance, fare/sign, vendor, and
payment checks. Databricks-specific notebook metadata and paths support the
limited “Databricks notebooks” label, not a deployed platform claim.

Limits: code cells have no saved outputs and execution counts are zero. Markdown
findings are not treated as validated profiling results. Progress notes say
profiling has not occurred; the source-profile file mixes unanalysed/TBD text with
filled values. No profiling totals, hashes, timings, or business findings are
claimed. Pipeline directories are mostly scaffolding. Bronze/Silver/Gold,
Delta tables, SHA-256 manifests, monthly publication registry, quality gates,
Power BI reporting, and performance work are plans. Proposed file-level change
detection is not row-level CDC. Status remains **In Progress**.

### Finmate

Reviewed revision: `88b211dd12b3ca28f20bed3e8f0baebc3065ff39`.

Sources:

- [README](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/README.md),
  [frontend dependencies](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/package.json),
  [backend entry](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/server.js).
- [Expense routes](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/routes/expense.js),
  [investment routes](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/routes/investment.js),
  [home/charts](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/pages/Home.jsx),
  [expense UI](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/pages/Expenses.jsx).

Verified in source: React, Node.js/Express, MongoDB/Mongoose, Chart.js,
expense/investment CRUD routes, authentication checks, user-scoped records,
Socket.IO expense updates, and browser-stored budgets. Frontend/backend source,
models, manifests, and routes are the deliverables. Live market prices are not
supported by the checked routes; stored price fields do not prove a market API.

Follow-up review on November 19, 2026 used the same repository revision and the
owner-supplied `review-assets/finmate-demo.mp4`. The owner identifies Finmate as a
completed academic project. The walkthrough supports that scope and shows:

- Approximately 00:00–00:26, login, a populated dashboard, category and trend
  charts, and dashboard summaries.
- Approximately 00:26–01:38, budget changes, expense additions and edits, API
  responses, and synchronized expense updates across two browser windows.
- Approximately 01:38–02:16, investment creation, editing, deletion, and computed
  portfolio summaries. The forms accept a manually entered current price.
- Approximately 02:18–02:44, logout and registration leading to a new dashboard.
- Approximately 02:48–04:06, MongoDB Compass user and expense documents alongside
  the running app, including expense additions, deletion, and editing.

The source corroborates React routes, Express REST endpoints, Mongoose models,
JWT authentication, bcrypt hashing, and user-scoped database queries. Budgets
are stored in browser localStorage. The recording and code support **Completed**
for an academic team prototype. The README discusses collaboration and the
package metadata names another repository owner. Commit-level review supports
the following scoped contributions attributed to Abid Sharier / `AbidsTent`:

- [2120f72](https://github.com/AbidsTent/finmate/commit/2120f72a7f4526da9b6a05b660f2ac01547bf5ad)
  is a non-merge commit adding investment form, table and summary components,
  modifying the React investment CRUD page, and updating its API client.
- [c19f4e2](https://github.com/AbidsTent/finmate/commit/c19f4e2aa004ccde2d0c67a70c0a251f3b339afd)
  is a non-merge commit adding investment routes and seed code, updating the
  investment model and API mounting, and integrating investment requests.
- [cb8e0a8](https://github.com/AbidsTent/finmate/commit/cb8e0a8ea9a82af503548634767901d45a607713)
  is a non-merge commit adding authenticated Socket.IO connections, user-room
  expense events, and the frontend listener and reload flow.

These statements were checked against the file diffs and GitHub author mapping,
not inferred from merge commits or commit messages alone. The case study names
these recorded contributions within the team project. Broader design ownership,
shared or paired work, project leadership, and individual responsibility for
authentication or the home dashboard still require the owner's confirmation.

Limits: the README still contains conflict markers and contradictory older
descriptions. This review inspected source and recorded UI evidence rather than
starting the application against its database. Public deployment, live stock
price feeds, production readiness, and security quality are not validated. The
source contains a fallback JWT signing secret and browser token storage, which
require a separate hardening review before any production claim.

The original recording is 221,909,324 bytes (about 222 MB), 4:06.82 long, with
1920 × 1080 HEVC video at 30 fps and AAC stereo audio. Visual review sampled the
timeline every two seconds and inspected key frames at larger size. It is not
cleared for publication. Email/autofill information appears during login and
registration, and MongoDB Compass exposes user email addresses and password
hashes around 02:48–03:02. Database records and browser context also need privacy
review. Audio was not independently transcribed. The original video and uncropped
review frames stay under the ignored `/review-assets/` directory and are excluded
from website imports and public assets.

Three separately reviewed screenshot crops are now included as lossless WebP
assets in `src/assets/projects/finmate/`. No video is included. The approved crops
were inspected at their final dimensions, with the following bounds in the
1920 × 1080 source frame (x, y, width, height):

| Asset | Timestamp | Crop bounds | What is visible |
| --- | --- | --- | --- |
| `new-account-dashboard.webp` | 02:43.500 | 168, 356, 1010, 598 | Zero totals and empty chart states after new-account registration. |
| `expense-entry.webp` | 01:40.000 | 1402, 482, 500, 372 | The right-hand app's blank expense form and input placeholders. |
| `investment-entry.webp` | 01:40.000 | 28, 222, 612, 458 | The left-hand app's blank investment form and input placeholders. |

The final crops contain no account names, email addresses, credentials, password
hashes, database records, or populated personal transaction or holding data.
Existing-record views were excluded because their status as non-sensitive demo
data is unconfirmed. No fields or metrics were rewritten, masked, composited,
or generated. The published crops contain no EXIF/XMP metadata. Each caption
states the original time and scope; the source link identifies implementation
code, not a public copy of the private recording.

For a later public demo, create a separately reviewed, redacted recording with
captions and H.264/AAC delivery, then obtain the owner's approval for the chosen
external host and URL. Add a video link or player only after an approved URL is
available. Preserve the original. A small poster, controls, no autoplay, and
`preload="none"` are appropriate if a player is later approved.

### Unlisted projects and route compatibility

Public repository inventory and targeted searches did not identify separate
repositories for **Customer & Product Analytics Platform** or **Canadian Job
Copilot**. This does not prove they do not exist (they may be private or named
differently). Neither is listed, and no URL is guessed. DWH contains customer and
product SQL analyses, but that is insufficient to establish a separate platform.
`Database-Project-610` documentation did not establish such a mapping either.

The previous Multi-Channel Sales Intelligence Platform, Sales & Inventory Analysis,
and Restaurant Performance Dashboard lack verified scope/source links. Their
cards and unsupported claims are withdrawn. Their original IDs and hash routes
remain as clear verification notices, with no stack, demo, or source claims.
Finmate and Portfolio Website retain their original IDs/slugs and routes. New
project IDs start at 6. No router or hosting behavior was replaced.

## Skill evidence and wording

- SQL/T-SQL, SQL Server, ETL, warehousing, and dimensional modeling: DWH source.
- Power BI, Power Query, data modeling, and DAX concepts: Power BI artifacts/docs;
  exact embedded DAX still needs Desktop. The skills list does not claim mastery.
- Python and PySpark: authored Urban notebook; execution is unverified.
  Databricks is qualified as notebook experience, not production administration.
- Pandas and Excel: owner-supplied experience, not independently demonstrated by
  the reviewed priority source files.
- PostgreSQL, Spark SQL, and ELT: owner-requested familiarity, explicitly shown as
  **Foundations**, with no independently verified implementation in this review.
- JavaScript/React/Node.js: Finmate source; React/Vite also verified locally.
  Git/GitHub: repository workflows and owner-supplied toolkit. No years of
  technical experience, expert labels, percentages, or paid-role claims are added.

## Assets and remaining questions

Existing nullable slots and asset directories remain suitable for the resume,
profile photo, screenshots, architecture diagrams, favicon, and social preview.
No fake media, remote hotlinks, or broken download controls were introduced.

Still needed:

1. Approved resume PDF and professional headshot; favicon/social preview assets.
2. Selection/approval and local import of real project screenshots/diagrams.
   Power BI already has a real source screenshot; DWH has an architecture SVG.
   They are not “nonexistent”; portfolio media selection/import is deferred.
3. Exact restaurant employer/title/date details if a fuller employment timeline
   is desired; otherwise the generic truthful operations entry can remain.
4. Actual repositories and scope for Customer & Product Analytics Platform and
   Canadian Job Copilot; no confirmation request blocks this phase.
5. Finmate broader individual ownership, resolved README, independent runtime/security
   checks, and an approved redacted demo URL. Academic completion is now supported
   by the owner confirmation and recorded walkthrough described above.

## Recommendations for stronger case studies

- DWH: document how to configure paths and run the SQL in order; capture actual
  quality-check results; distinguish tutorial baseline from personal extensions;
  reconcile the README with file paths and the existing PBIX artifact.
- Power BI: open/refresh in Desktop, export exact measures and model settings,
  check slicer/denominator behavior, and use approved report/model images. Keep
  historical dataset findings distinct from business impact.
- Urban: reconcile progress/profile documents; save reproducible notebook outputs
  with dataset provenance; then implement and test one end-to-end monthly slice
  before promoting planned features or changing status.
- Finmate: resolve README conflicts, confirm individual contribution, and run the
  actual application before claiming working integrations or completion.

Validation results and Phase 4 file scope are recorded in PORTFOLIO_V2_PLAN.md.
