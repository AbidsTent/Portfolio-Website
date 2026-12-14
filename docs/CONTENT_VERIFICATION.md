# Portfolio content verification

## Toronto Food Safety addition — review candidate, December 13, 2026

The feature branch adds one completed, featured Business intelligence project:
Toronto Food Safety Inspection Analytics, ID 9,
`#/projects/toronto-food-safety-inspection-analytics`. The candidate catalog has
four featured entries, preserving the existing Warehouse → Olist → Urban order
and adding Toronto fourth; Finmate remains Additional Work. Existing hidden
routes and shared page/card design are unchanged. This addition is prepared for
review, not deployed. The older V3 state summary below remains historical.

The authoritative source is the public
[project repository](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics)
at commit `18658331171dce10a3d58c02786584eee5cff1c4`. All case-study resources
and screenshot source links are pinned to that revision.

| Evidence | Supported content and boundary |
| --- | --- |
| [Source and preparation](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/docs/data.md), [strict reader](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/scripts/history_source.py), [preparation](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/scripts/prepare_data.py) | 23 annual files, 395,626 source records, 258,371 original inspection IDs, 244,470 finding entries and 18,401 source establishment IDs. Same-day identities, file-specific quoting/encodings and 2023 MDY ambiguity are preserved explicitly. |
| [M integration](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/powerbi/FoodSafety.SemanticModel/definition/expressions.tmdl), [model and exact DAX](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/docs/model.md) | Required local data parameter, strict typed reader, six Import tables, five active single-direction relationships, completed calendar and 16 explicit measures. Severity does not reverse-filter the inspection population; coverage removes severity selection. |
| [Report behavior](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/docs/report.md), [published images](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/tree/18658331171dce10a3d58c02786584eee5cff1c4/images) | Three report pages with page-local slicers, native navigation, tooltips and scrollable tables. Genuine default screenshots are copied unchanged; provenance and dimensions are in the asset guide. |
| [Overview](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/README.md), [full-model reference values](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/queries/validation/README.md) | 107,215 inspections with recorded findings (41.50%), recognized-severity coverage 94.62%, and 9,192 inspection IDs with ambiguous-date flags. These are archive observations, not a compliance or risk rating. |
| [Validation record](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/docs/validation.md), [reproduction](https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4/docs/reproduce.md) | Published record documents 1,542 successful comparisons across 96 Desktop contexts, all 16 measures, six table counts, expected BLANKs, 19 synthetic tests and byte-identical cached-source preparation. Owner-executed clean-copy Desktop refresh/configuration/render/save-reopen passed; its six counts and 16 measures reconciled exactly. |

`VERIFIED` marks inspected implementation and genuine report outputs;
`DOCUMENTED` marks source scope, reported observations, limitations and the
published validation record. The visible case study distinguishes owner-executed
Desktop checks from automated comparisons and static inspection. This portfolio
integration does not rerun acquisition, preparation or the Power BI engine.

Historical completeness, annual comparability, source-ID ownership continuity,
current food safety and inspection-time outcomes are not established. No recorded
finding does not establish compliance. Source date/encoding assumptions, exact PBIR
schema availability and absent individual historical query timestamps remain
disclosed. No individual-authorship narrative, business savings or City affiliation
is asserted. Contains information licensed under the Open Government Licence –
Toronto; source-data/image attribution remains separate from the portfolio's
software licence. No hosted Power BI demo is inferred.

## Current implemented portfolio state

Documentation reconciled December 1, 2026 against `feature/portfolio-v3` at
`2e3e2a8d514f54940cd54aecf6edea8a4cb96cc7`. This describes the committed V3
implementation through Phase 4, not a new deployment or a fresh execution of
the external projects. The configured public website address is
<https://abidstent.github.io/Portfolio-Website/>; this record does not assert
that the feature branch's Phase 4 changes have been deployed.

The [current catalog](../src/content/projects.js) has these public case studies:

| Placement and order | Project | Catalog status and scope |
| --- | --- | --- |
| Featured 1 | SQL Server Data Warehouse | Completed educational guided project; Data With Baraa attribution and execution/reproducibility limits remain explicit. |
| Featured 2 | E-commerce Power BI Analytics | Completed historical Olist report; exact DAX, model behavior and refresh still require Desktop validation. |
| Featured 3 | Urban Mobility Data Platform | In Progress notebook pipeline prototype; implemented code is distinguished from executed results and proposed architecture. |
| Additional Work | Finmate | Completed academic team application; individual contributions are limited to the verified investment and expense-notification commits. |

- Cards use concise `cardSummary` copy and category labels without public
  completion badges. Detail pages retain status badges and Scope & Validation.
- Four listed case studies have related navigation where relevant and existing
  contact/résumé actions. Relationships are Warehouse ↔ Olist and Warehouse ↔
  Urban Mobility; Finmate has no forced related link. Hidden legacy routes stay
  available as described below, without appearing in the homepage lineup.
- The skills grid retains 24 unique entries in six groups, existing learning
  qualifications and 12 evidence links. Eight LinkedIn Learning course-completion
  certificates remain separate from the skills grid.
- Approved local assets are present: headshot, public résumé PDF, SVG/PNG
  favicons, social-preview image, Olist screenshot, warehouse architecture,
  Urban proposed architecture, and three privacy-reviewed Finmate screenshots.
  Provenance remains in the project records and [asset guide](../src/assets/README.md).
  The résumé's phone number and professional email were approved for public
  release. The raw Finmate recording and unsafe review material remain excluded.
- The November 30 Phase 5 audit found no release blockers and recommended
  READY WITH WARNINGS. Clean install, 77 tests, production build and production
  dependency audit passed. These are website checks, not evidence that the
  external SQL, Power BI, Databricks or Finmate systems were newly executed.

See [maintenance instructions](MAINTENANCE.md) for the implemented V3 fields and
editing workflow. Remaining website-release checks are listed at the end of
this document, separately from source-project limitations.

## Historical publication note

The following V2 recovery note is preserved as history. Its unpublished/local
wording described that earlier checkout and is **not the current V3 state**.

| Original placement | Project | Original status | Original publication note |
| --- | --- | --- | --- |
| Existing direct route only | [Portfolio Website](https://github.com/AbidsTent/Portfolio-Website) | In progress | Local V2 changes exist and remain unpublished; the remote repository is not claimed to contain this uncommitted implementation. |

No verified hosted dashboard/demo URL was found for the selected projects. All
`demoUrl` values stay null; repository and real case-study links are the available
actions. No inferred GitHub Pages, Power BI Service, or hosted application URL is
used.

## Source-project verification records

The dated reviews below retain their pinned sources, evidence tables,
attribution and validation boundaries. References to a live/latest branch or
unchanged homepage describe the particular review and phase, not a new check
on December 1 or the final Phase 4 presentation. Earlier findings remain useful
history; the current-state summary above and later explicitly dated findings
take precedence where implementation or verification has advanced.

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

Phase 3C review: November 29, 2026. Latest inspected `main` remains
`861ec6750edff728994c5d437370840a96fa34f4`, the revision already recorded in
the [U1–U11 evidence register](PORTFOLIO_V3_EVIDENCE.md#urban-mobility-data-platform-u1u11).
This supersedes this section's older profiling-only review at `811af30`.
The source repository was inspected read-only; it was not executed or modified.

Method: checked the live branch, complete untruncated Git tree and recent commit
history. All 26 nonempty files in the existing temporary snapshot matched current
Git blob hashes; the remaining tree files are empty scaffold placeholders.
Read all nine notebooks' code/Markdown and inspected output metadata, README,
specification, architecture, ADR, progress, profile and evidence directory.
No new saved execution evidence was discovered beyond the Phase 1 audit.

Pinned sources:

- [README](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/README.md),
  [project specification](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/PROJECT_SPEC.md),
  [proposed architecture](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/architecture.md),
  [file-level ADR](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/adr/001-file-level-incremental.md).
- [Profiling](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_profiling.ipynb),
  [Bronze](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/bronze_ingestion.ipynb),
  [Silver](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/silver_transformation.ipynb),
  [Gold](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/gold_modeling.ipynb).
- [Manifest registration](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_manifest.ipynb),
  [source precheck](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_precheck.ipynb),
  [manifest publication](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/publish_manifest.ipynb),
  [pipeline validation](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/pipeline_validation.ipynb),
  [pandas analysis](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/pandas_analysis.ipynb).
- [Progress](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/progress.md),
  [stale profile template](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/source_profile_2025_01.md),
  [evidence placeholder](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/evidence/README.md).

**Verified implementation, not verified execution:**

| Component | Inspected code and boundary |
| --- | --- |
| Profiling | Reads January 2025 TLC Parquet from a Databricks Volume; inspects schema, nulls, timestamps/durations, distance and monetary extremes, vendor missingness and payment-code grouping. This is not a complete schema-contract gate or validation of every vendor/payment code. |
| Bronze | Retains raw source columns, adds file/month/ingestion timestamp and writes a managed Delta table with overwrite mode. Assertions compare source/saved counts and columns. No immutable, version-addressed Bronze storage is demonstrated by this write. |
| Silver | Derives duration; quarantines missing timestamps or negative durations with reason codes. Zero distance and negative fare are retained with flags. Zero duration is not quarantined by the current rule. Accepted and quarantine tables use Delta overwrite. |
| Gold | Defines `dim_date`, `dim_zone`, `fact_yellow_trip`, `agg_monthly_kpi` and `agg_daily_pickup_zone`. Pickup/dropoff roles share the zone lookup, with an unknown member. January pickup scope is enforced; excluded source-month records are retained in a separate Silver table. Joins and decimal financial sums have assertions. Fact grain is accepted source records, not guaranteed unique physical trips. |
| Manifest | Computes SHA-256; Delta MERGE registers source type/month/hash. Precheck also compares file size and requires an exactly registered version. Published versions require timestamps, run IDs and expected tables before `should_process=false` is emitted through Jobs task values. Changed content for a published month raises an error, rather than automatically replacing the month. |
| Publication | Requires a numeric Job run ID, adds `published_run_id` if needed, and transitions OBSERVED to PUBLISHED with timestamp/run ID. It is a control-record update, not proof of validated task order or atomic multi-table publication. |
| Validation | Asserts Bronze = Silver + quarantine and Silver = fact + out-of-month rows. Gold/validation code compares in-scope Silver/fact financial sums and fact/daily/monthly totals using decimal casts. Delta history is inspected; history print statements alone do not prove a successful skip. |
| pandas | Aggregates daily totals in Spark before `toPandas()`, derives a seven-day rolling average and weekday/weekend labels. No saved display establishes an actual demand finding. |

**Execution and metric decisions:** all nine notebooks have empty saved code-cell
outputs and execution counts of zero. README and Markdown claim operational runs,
but no committed Jobs task graph/configuration, run export, table snapshot,
passing output, result chart or dashboard was found. Do not publish 3.47M
processed records, 20 source columns, reject counts, financial totals,
zero-difference results, run counts, replay success or performance improvements.
Even the defensible Gold structural count (two dimensions, one fact, two marts)
is explained through named code targets rather than new metric cards. Status
remains **In Progress**; no verified execution metrics are proposed in Phase 3C.

**Reproducibility/design gaps:** the January data-layer writes are full-table
overwrites, not multi-month partition publication or row-level CDC. Registration
must precede the precheck; publication adds a run-ID column not present in the
initial manifest DDL. A sanitized Jobs configuration and fresh-environment run
are needed to validate bootstrap, branch conditions, validation-before-publication
order and failure recovery. These are validation questions, not asserted runtime
failures. The source-profile template still mixes “Not analyzed yet”/TBD with
counts and a 57,772-byte size; manifest code asserts 59,158,238 bytes. No source
hash, size or documented result is promoted to a verified portfolio outcome.

**Contribution evidence:** non-merge commits under AbidsTent add
[Silver code](https://github.com/AbidsTent/urban-mobility-data-platform/commit/88f6d4ac991c363d5955443f2866a3ac7f049fdd),
[Gold code](https://github.com/AbidsTent/urban-mobility-data-platform/commit/82d6fb72d02cfb1bef6f6804015e11d25eed46bc)
and [manifest/skip code](https://github.com/AbidsTent/urban-mobility-data-platform/commit/e62e24a8d1af31e367499050bdf2bb23845a87a0).
Their file blobs match the current tree. The latter groups the three control
notebooks and validation changes into one public resource to reduce link clutter.
These support code milestones, not personal debugging stories, sole ownership
of all design decisions or proof of operational success. Stronger personal
claims require owner confirmation.

**Diagram and presentation:** the original 2107 × 369 SVG, proposed caption,
alt text, full-size control and attribution to `811af30` are preserved. The
broader P0 flow includes a contract gate, retained raw file versions, Power BI and
operations/recovery beyond the demonstrated notebook code. It stays explicitly
proposed. A future owner-approved revision could distinguish implemented
notebook stages/control checks from proposed operations, and show current
overwrite and changed-source blocking behavior; no diagram edit or new media is
part of Phase 3C. Potential demand, duration, recorded-charge and quality uses
are not measured organizational outcomes. `total_amount` is reported passenger
charges, not operator net revenue/profit.

Phase 3C updates the detail summary and case-study data only within this project
record. The existing `cardSummary`, status, stack and card fields remain intact;
homepage presentation is unchanged. Scope & Validation consolidates execution
limits. Renderer, routing, analytics, media and other projects are preserved.
The final editorial pass leads the executive summary with Databricks/PySpark,
the implemented prototype, Delta Lake and file-level controls; the repeated
execution caveat was removed from the reconciliation section, with the material
saved-output/run limitations retained in Scope & Validation.

### Finmate

Reviewed revision: `88b211dd12b3ca28f20bed3e8f0baebc3065ff39`.

Phase 3D review (November 29, 2026): the live `main` branch remains at this
revision. Inspected the complete Git tree, the three contribution commit diffs,
PRs #17/#20 and the teammate expense/authentication PRs #19/#18. Twenty-two
selected current source files in the existing temporary snapshot matched the
pinned tree's Git blob hashes. Source inspection covered the dashboard, expense
page, investment form/table/summary and API client, Express routes, Mongoose
models, authentication, Socket.IO server/listener and browser storage. The
README still has unresolved conflict markers; code and commit/PR evidence take
precedence. The Finmate repository was neither modified nor started.

The refined page leads with the completed academic team application and places
**My verified contributions** before the workflow figures. Commit `2120f72`
adds the investment form, table and summary and updates the React page/API client;
`c19f4e2` adds investment routes and updates the model/API mounting; `cb8e0a8`
adds authenticated Socket.IO rooms, expense events and the expense-page reload
listener. These claims are based on changed files and corresponding current
code, not merge titles. The original investment-backend commit predates later
user-scoping changes: do not attribute the entire current authentication or
expense CRUD implementation to that contribution. PRs #19/#18 show other
contributors' expense and authentication work. Broader design ownership and
personal development stories still require owner confirmation.

Features retained: categorized expense CRUD; saved-budget/spending calculations;
investment CRUD and cost/value/profit-loss summaries from entered prices;
React/Express/MongoDB/Mongoose architecture; JWT/bcrypt account functionality;
expense-specific Socket.IO notifications and the already reviewed two-tab
demonstration. Budget storage is browser localStorage, not MongoDB synchronization.
The current summary calculation uses purchase price times shares for cost and
entered current price times shares for value; a missing current price defaults
to zero in source, not an external quote. No live prices, bank feeds, adoption,
savings, returns, security certification or production outcome is claimed.

All three approved WebP files were visually rechecked at their original
dimensions: empty new-account dashboard and blank expense/investment forms,
without account information, credentials, hashes or populated personal financial
records. Their media objects, source links, captions, alt text and file bytes
are preserved. The private walkthrough and review frames were not reopened,
copied or published. Prior walkthrough findings below remain the demonstration
evidence; this phase adds no new runtime verification or media. No metric cards
are added. Four public resources cover the three contribution commits and the
pinned Express/Socket.IO server; figure attributions retain the relevant UI paths.
Material academic, ownership and deployment limits appear in Scope & Validation.
The homepage/Additional Work card, status and all non-Finmate records are unchanged.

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

## Historical skill evidence and wording

These earlier verification notes are retained for provenance. They are not a
replacement for the current qualification labels or the Phase 3 source reviews.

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

## Current skill evidence and qualifications

[skills.js](../src/content/skills.js) is the current display source: Languages,
Databases, Business Intelligence, Data Engineering, Cloud & Analytics Tools,
and Development & CI/CD. Its `skillEvidence` maps exact skill names to one
catalog slug each:

| Destination | Current linked skills |
| --- | --- |
| SQL Server Data Warehouse | SQL, SQL Server, Data Warehousing, Dimensional Modeling |
| E-commerce Power BI Analytics | Power BI |
| Urban Mobility Data Platform | Python, PySpark, Databricks |
| Finmate | JavaScript, MongoDB, React, Node.js |

All 24 skill entries remain. PostgreSQL and Spark SQL retain **Foundations**;
ETL/ELT retains **ELT foundations**; Apache Airflow, dbt, Azure Data Factory and
Microsoft Fabric retain **Coursework**. Phase 3C established inspectable Spark
SQL definitions, superseding the earlier review's lack of implementation
evidence, but the approved Foundations label was deliberately preserved.
Evidence links indicate inspected implementations, not proficiency levels or
successful production execution. DAX and Excel have no project-evidence link;
their existing skills remain. Data Governance remains a course topic.

## Historical asset checklist and follow-up questions

The V2 checklist below is retained as a record of what was outstanding at that
stage. Items 1 and 2 have since been resolved by approved asset integration;
they are not current missing-asset warnings. Questions about broader ownership,
future projects and source-system hardening remain subject to the later reviews.

Existing nullable slots and asset directories remain suitable for the resume,
profile photo, screenshots, architecture diagrams, favicon, and social preview.
No fake media, remote hotlinks, or broken download controls were introduced.

Originally recorded as "Still needed":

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

## Historical recommendations for stronger case studies

These recommendations predate the completed V3 narratives. In particular, the
Finmate completion caveat below is historical: academic completion and the
three scoped contribution references are now supported. Public deployment and
broader ownership remain separate questions, not reasons to undo that finding.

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

The earlier statement "Validation results and Phase 4 file scope are recorded
in PORTFOLIO_V2_PLAN.md" referred to V2 recovery. The V3 specification and
original evidence matrices are in [PORTFOLIO_V3_PLAN.md](PORTFOLIO_V3_PLAN.md)
and [PORTFOLIO_V3_EVIDENCE.md](PORTFOLIO_V3_EVIDENCE.md). Those Phase 1 planning
records retain their historical baseline; this document's later reviews and
current-state summary describe the implemented V3.

## Remaining source-project validation and optional enhancements

These limits remain accurate in the public case studies. They are not automatic
portfolio-release blockers while the existing scope qualifications are retained.

| Project or topic | Evidence still needed before stronger claims |
| --- | --- |
| SQL Warehouse | Reconcile the documented `cust_id`/`cst_id` mismatch, configure paths and capture SQL execution/quality results and Desktop refresh evidence before claiming a reproducible successful run. Preserve guided credit; distinguish any independently supported extensions. |
| Olist | Export/evaluate exact DAX and model settings, verify slicer/denominator behavior and refresh, and reproduce source-data reconciliations before claiming independent runtime validation. Historical report observations remain separate from business impact. |
| Urban Mobility | Obtain sanitized notebook/run outputs, dataset provenance and Jobs configuration to validate bootstrap, conditional skips, publication order, reconciliation and recovery. No unverified run counts, financial totals or production outcomes should be added. |
| Finmate | Broader individual ownership needs confirmation beyond the three verified commits. Independent runtime and security hardening are required before production claims; academic completion is already supported. A future video needs separate redaction, privacy review and hosting approval; it is not required for the current screenshot-based case study. |
| Optional profile/project expansion | Exact restaurant employers/titles/dates are needed only for a fuller employment history; the generic operations entry remains valid. Unverified additional project names stay excluded until actual repositories and scope are supplied. |

## Outstanding portfolio release checks

1. Review this documentation-only cleanup. The November 30 audit already
   checked the four routes and responsive DOM at 375/768/1440px, but fresh
   375px screenshot capture failed. Complete a human mobile visual pass, a
   screen-reader pass and a system reduced-motion check. Do not describe the
   existing DOM/keyboard checks as full WCAG certification.
2. Reconfirm Git refs, PR scope and applicable checks before an authorized
   release. The November 30 audit found that main incorporated V3 through
   Phase 3D via earlier PR merges and the feature branch added Phase 4, with
   no conflicting tree edits. That is a dated finding, not permission to merge
   or a guarantee about future remote changes.
3. After separately approved website release, verify the existing GitHub Pages
   workflow result, live routes, navigation, assets and résumé under
   `/Portfolio-Website/`, following the [README](../README.md).
4. Follow [ANALYTICS.md](ANALYTICS.md) for actual production Tag Assistant/GA4
   delivery, consent, cookie scopes and withdrawal checks. Local regression
   tests do not establish live collection. V3 uses existing events and requires
   no new GTM/GA4 configuration; settings changes or GTM publication require
   explicit owner approval separate from website deployment. No such action
   is authorized by this documentation update.
