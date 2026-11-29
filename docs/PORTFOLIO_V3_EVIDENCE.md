# Portfolio V3 evidence audit

Reviewed November 28, 2026 (America/Toronto). This is a planning document, not a
website content update or a claim that the external applications were executed.
Read the [implementation plan](PORTFOLIO_V3_PLAN.md) alongside this audit.

## Audit baseline and method

- Portfolio: `AbidsTent/Portfolio-Website`, starting commit
  `4081ba03e44458163c6781c5756adfd295cde93a`.
- The working tree was clean on `main`; a fast-forward pull reported it current.
  `feature/portfolio-v3` was created from that commit. No existing work was reset.
- Inspected the current README, maintenance/content/analytics documentation,
  content records, homepage/detail components, routing, analytics and tests.
- Inspected the four external repositories read-only: complete, untruncated Git
  trees, selected source/documents, recent commits, relevant non-merge commits,
  available PR history and issue listings. No non-PR issues were returned by the
  inspected listings; this is not evidence of defect-free applications.
- Temporary, commit-pinned source snapshots were kept outside the portfolio.
  Inspected CSVs with a CSV reader; inspected PBIX ZIP report definitions and
  notebook code/output metadata without executing SQL Server, Databricks,
  Power BI Desktop or Finmate. No dependencies were installed for this audit.
- Finmate's raw recording, database/seed records and unsafe review frames were
  excluded. Existing approved screenshot provenance was reviewed in the portfolio.
- This is not a full security audit of the four source repositories. Runtime,
  service configuration and private development experience remain outside scope.

| Evidence status | Meaning in this document |
| --- | --- |
| VERIFIED | Inspected code, committed output or directly verifiable artifact supports the specific claim. Code proves an implementation exists, not that it ran successfully. |
| DOCUMENTED | A README, notebook Markdown cell or other document reports it; execution/calculation was not independently validated. |
| PROPOSED | Planned scope, architecture or potential application, not an implemented outcome. |
| REQUIRES USER CONFIRMATION | Personal ownership, experience or outcome needs owner clarification/evidence. |
| UNSUPPORTED | No appropriate evidence found for the stated claim; omit it. |

## Pinned source register

Links below deliberately identify reviewed commits rather than moving `main`.
Source identifiers in the matrices refer to these links and their named files.

### SQL Server Data Warehouse: D1–D9

Latest inspected `main`: `25b37b78548f5d943b4d9b157a8c016c1dbeae2d`.

- **D1** — [README and guided-project attribution](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/README.md).
- **D2** — [CRM inputs](https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/datasets/source_crm) and [ERP inputs](https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/datasets/source_erp).
- **D3** — [Bronze DDL/load scripts](https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/bronze), [Silver transformation procedure](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/silver/proc_silver_data).
- **D4** — [Gold view definitions](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/gold/gold_ddl).
- **D5** — [Gold quality queries](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/tests/gold_quality_check), [Silver quality queries](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/tests/quality_check_silver).
- **D6** — [Sales, customer and product SQL analyses](https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/analytics).
- **D7** — [Dashboard screenshot](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/executive_dashboard.png), [PBIX](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/sales_dashboard.pbix).
- **D8** — [Architecture SVG](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/Architecture%20diagram.svg), [integration image](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/Data_integration.png), [mart image](https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/docs/data_mart.png).
- **D9** — [Non-merge dashboard/artifact commit, attributed to AbidsTent](https://github.com/AbidsTent/DWH-Project/commit/ffae8ff90df4ffbf9aa5d5efb7ef29ffed50a9ba).

### E-commerce Power BI Analytics: O1–O7

Latest inspected `main`: `cb0bbf1e114faed20269d029df4c223fa6202c76`.

- **O1** — [README](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/README.md), [dataset provenance](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/data/README.md).
- **O2** — [PBIX report](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/Olist_Ecommerce_Analytics.pbix).
- **O3** — [Executive Overview screenshot](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/screenshots/executive_overview.png).
- **O4** — [Model documentation](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_model.md), [dictionary](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_dictionary.md).
- **O5** — [Metric scope and DAX limitations](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/metrics_and_dax.md), [quality reconciliation](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_quality.md).
- **O6** — [Documented insights](https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/insights.md).
- **O7** — [Initial report/code-documentation upload by AbidsTent](https://github.com/AbidsTent/ecommerce-powerbi-analytics/commit/6b8ce75770ce53ea32feda88b9b926ca943aefa5).

### Urban Mobility Data Platform: U1–U11

Latest inspected `main`: `861ec6750edff728994c5d437370840a96fa34f4`.

- **U1** — [README](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/README.md).
- **U2** — [Source-profiling notebook](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_profiling.ipynb).
- **U3** — [Bronze ingestion](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/bronze_ingestion.ipynb).
- **U4** — [Silver transformation/quarantine](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/silver_transformation.ipynb).
- **U5** — [Gold model and marts](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/gold_modeling.ipynb).
- **U6** — [Manifest registration](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_manifest.ipynb), [precheck](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_precheck.ipynb), [publication](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/publish_manifest.ipynb).
- **U7** — [Pipeline validation](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/pipeline_validation.ipynb).
- **U8** — [Proposed architecture](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/architecture.md), [file-level incremental ADR](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/adr/001-file-level-incremental.md).
- **U9** — [Stale source-profile template](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/source_profile_2025_01.md), [progress](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/progress.md), [evidence placeholder](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/evidence/README.md).
- **U10** — [Manifest/skip commit](https://github.com/AbidsTent/urban-mobility-data-platform/commit/e62e24a8d1af31e367499050bdf2bb23845a87a0), [Gold commit](https://github.com/AbidsTent/urban-mobility-data-platform/commit/82d6fb72d02cfb1bef6f6804015e11d25eed46bc), [Silver commit](https://github.com/AbidsTent/urban-mobility-data-platform/commit/88f6d4ac991c363d5955443f2866a3ac7f049fdd). All three non-merge commits are attributed to AbidsTent.
- **U11** — [Project specification](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/PROJECT_SPEC.md), [pandas analysis notebook](https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/pandas_analysis.ipynb).

### Finmate: F1–F8

Latest inspected `main`: `88b211dd12b3ca28f20bed3e8f0baebc3065ff39`.

- **F1** — [README](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/README.md). Contains unresolved conflict markers and outdated feature descriptions; not a reliable implementation inventory.
- **F2** — [React dashboard](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/pages/Home.jsx), [expense page](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/pages/Expenses.jsx), [investment components](https://github.com/AbidsTent/finmate/tree/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/components/investments).
- **F3** — [Expense API](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/routes/expense.js), [investment API](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/routes/investment.js), [Mongoose models](https://github.com/AbidsTent/finmate/tree/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/models).
- **F4** — [Server](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/server.js), [authentication controller](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/controllers/authController.js), [authentication middleware](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/middleware/authMiddleware.js).
- **F5** — [Investment UI/client contribution](https://github.com/AbidsTent/finmate/commit/2120f72a7f4526da9b6a05b660f2ac01547bf5ad), [investment backend contribution](https://github.com/AbidsTent/finmate/commit/c19f4e2aa004ccde2d0c67a70c0a251f3b339afd), [expense notification contribution](https://github.com/AbidsTent/finmate/commit/cb8e0a8ea9a82af503548634767901d45a607713). Inspected file lists and corresponding active code; attributed to AbidsTent, not inferred from merge authorship.
- **F6** — [Investment PR #17](https://github.com/AbidsTent/finmate/pull/17), [notification PR #20](https://github.com/AbidsTent/finmate/pull/20), [teammate expense PR #19](https://github.com/AbidsTent/finmate/pull/19), [teammate authentication PR #18](https://github.com/AbidsTent/finmate/pull/18).
- **F7** — [Approved portfolio walkthrough/crop review](CONTENT_VERIFICATION.md#finmate) and [asset provenance](../src/assets/README.md); approved captions and contributions are in [current project records](../src/content/projects.js). The private video was not reopened or copied during this phase.
- **F8** — [Existing logo](https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/assets/finmate.png).

## Project evidence matrices

### SQL Server Data Warehouse

| Area | Status | Evidence and permitted interpretation |
| --- | --- | --- |
| Problem/purpose | DOCUMENTED | D1: integrate fragmented CRM/ERP sales inputs into an analytical warehouse. Educational scenario, not a commissioned enterprise engagement. |
| Project context | VERIFIED | D1 explicitly credits the Data With Baraa guided project. Preserve that attribution prominently; do not describe the warehouse design as entirely original. |
| Demonstrated contribution | VERIFIED | D9 adds the PBIX and three model/dashboard images under AbidsTent. D3–D6 contain the implementation in the owner's repository. This establishes committed artifacts, not independently authored departures from the guide. |
| Personal extensions/experience | REQUIRES USER CONFIRMATION | Which SQL/design decisions extend the guide, what the owner independently debugged, and how the dashboard was developed are not established by an upload or commit title (D1, D9). |
| Inputs | VERIFIED | D2: six CSVs, three CRM and three ERP, representing two source systems. See independently counted rows below. |
| Implemented technologies | VERIFIED | D3–D6: SQL Server/T-SQL, CSV bulk loading, stored procedures, window functions, views and SQL analyses; D7 contains Power BI report artifacts. |
| Implemented architecture | VERIFIED | D3/D4: Bronze raw tables, Silver cleaned tables and Gold analytical views. Gold has two dimension views and one sales fact view, not three materialized Gold tables. |
| Processing | VERIFIED | D3: full reloads, customer deduplication using window ordering, trimming/standardization, date handling and sales arithmetic corrections. D4 joins CRM/ERP dimensions and sales. |
| Quality methods | VERIFIED | D5 contains duplicate-key, missing-reference, trim/domain/date and arithmetic queries. Four Gold query checks exist. There are no committed execution results proving they passed. |
| Technical challenges | VERIFIED | D3/D4 demonstrate handling duplicate customer records, incompatible source conventions and dimensional joins. Describe the design treatment; a personal troubleshooting story remains unconfirmed. |
| Actual outputs | VERIFIED | D4 view definitions; D6 three SQL analysis files; D7 actual dashboard screenshot and PBIX. PBIX report definition has one page, `Sales Overview`, at 1920 × 1080, with four KPI card visuals. |
| Analytics | VERIFIED | D6: customer value segmentation/country comparisons; product/category rankings with `DENSE_RANK`; monthly/yearly sales and `LAG`-based growth calculations. Query definitions are not measured business results. |
| Quantified scope | VERIFIED | Six input files; three layers; two dimensions plus one fact view; 60,398 source sales-detail records (D2–D4). Use precisely scoped labels. |
| Insights | VERIFIED | D7 screenshot displays bikes as the largest category and US/Australia as leading markets. These are historical report observations, not actions taken by a real business. |
| Potential value | PROPOSED | D4/D6 support a possible use in consistent sales reporting, product comparisons and customer analysis. No organization adopted it in the reviewed evidence. |
| Future architecture | UNSUPPORTED | No inspected artifacts justify adding streaming, cloud orchestration or production SLAs to this case study. |
| Limits | VERIFIED | D3 uses environment-specific load paths; D5 has no saved SQL execution evidence. PBIX binary model was not refreshed or its DAX independently evaluated in Desktop. D1 narrative/file references lag the new artifacts. D8's mart image uses labels such as `order_number`/`sales_amount` instead of D4's `order_id`/`total`, and duplicates `country`; it is not an exact current schema export. |
| Visuals | VERIFIED | D7/D8 contain real dashboard, integration, mart and warehouse images; see media inventory. |

CSV counting method: standard CSV parsing, one header excluded, no transformation
or execution of the warehouse. Do not publish names/customer-level source rows.

| Input path under `datasets/` (D2) | Data records | Columns |
| --- | ---: | ---: |
| `source_crm/cust_info.csv` | 18,494 | 7 |
| `source_crm/prd_info.csv` | 397 | 7 |
| `source_crm/sales_details.csv` | 60,398 | 9 |
| `source_erp/CUST_AZ12.csv` | 18,484 | 3 |
| `source_erp/LOC_A101.csv` | 18,484 | 2 |
| `source_erp/PX_CAT_G1V2.csv` | 37 | 4 |

Do not sum these heterogeneous records into a unique-customer or pipeline-output
metric. Screenshot units sold (60,404) and source sales-detail rows (60,398)
measure different things (D2, D7).

### E-commerce Power BI Analytics / Olist

| Area | Status | Evidence and permitted interpretation |
| --- | --- | --- |
| Problem/purpose | DOCUMENTED | O1: explore historical marketplace orders, delivered item revenue, geography and category performance. Not a report deployed for Olist's management. |
| Context/contribution | VERIFIED | O7 is a non-merge initial upload by AbidsTent of the report, screenshot and documentation. These artifacts are verifiable. No team/guided origin is established by the inspected material. |
| Sole authorship/development story | REQUIRES USER CONFIRMATION | O7 alone does not establish every transformation/measure's original authorship or the owner's personal development challenges. |
| Source/input systems | DOCUMENTED | O1/O4: historical Brazilian Olist public marketplace CSVs and category translation. Raw datasets are not committed; this audit did not download the original Kaggle data. |
| Implemented technologies | VERIFIED | O2/O3 contain an actual Power BI report, visuals, slicers and named measure references. O4/O5 document Power Query/modeling and metric scope; individual transformation expressions were not independently executed. |
| Architecture/model | DOCUMENTED | O4 describes orders, order items, customers, products, category translation and DimDate. PBIX metadata contains model/report references, but relationship cardinalities, active relationships and filtering require Desktop/export verification. |
| Processing/quality | DOCUMENTED | O4/O5 explain order-versus-item grain, delivered-status filtering, revenue/freight separation and missing-item reconciliation. Not new independently reproduced CSV checks. |
| Technical challenges | DOCUMENTED | O5 identifies metric denominator/grain and delivered versus non-delivered value distinctions. Safe to explain the analytical decisions; do not invent an investigation story. |
| Report output | VERIFIED | O2 PBIX `Report/definition/pages/*/page.json` contains two report pages: `Page 1` and `Executive Overview`, both 1920 × 1080. Do not market this as four pages or two equally polished dashboards. |
| KPI implementation evidence | VERIFIED | O2 visual query references include Delivered Item Revenue, Delivered Orders, Orders With Items, Average Order Value, freight and month-on-month measures. O3 directly displays the four executive KPI cards. References prove names/bindings, not correct DAX semantics. |
| Exact measures/refresh | DOCUMENTED | O5 explicitly lacks exported embedded DAX expressions. O2's binary DataModel was not decoded/evaluated. Desktop refresh, slicer behavior, time intelligence and reconciliation remain validation gaps. |
| Screenshot results | VERIFIED | O3, Year/Category All: R$13.22M delivered item revenue, 96,478 delivered orders, 98,666 orders with items, R$137.04 AOV. Publish only as values displayed by this historical report. |
| Additional numerical results | DOCUMENTED | O1/O5: 99,441 total orders, 112,650 items, 775 orders without items and R$13,221,498.11 delivered item revenue. Do not present them as independently recomputed in this audit. |
| Business insights | VERIFIED | O3 visually supports SP as revenue leader, Health Beauty as top category (~R$1.23M) and a November 2017 peak (~R$987.8K). O6 provides more exact figures; precision beyond the screenshot remains DOCUMENTED. |
| Potential value | PROPOSED | O3/O6 support possible regional/category prioritization and historical trend review. No evidence of realized sales uplift, savings or actual stakeholder decisions. |
| Planned architecture | UNSUPPORTED | No verified deployment, live refresh service or additional four-page dashboard roadmap should be implied. |
| Limits | VERIFIED | O3's static insights text describes the overall dataset, not dynamic conclusions for every slicer state. O5 scopes delivered item revenue to item prices excluding freight; it is not accounting-recognized company revenue. |
| Media | VERIFIED | O3 is the existing local homepage/detail screenshot; no additional report screenshot is committed in this source snapshot. |

### Urban Mobility Data Platform

| Area | Status | Evidence and permitted interpretation |
| --- | --- | --- |
| Problem/purpose | DOCUMENTED | U1/U11: make monthly NYC yellow-taxi trip data traceable and usable for quality-aware mobility analysis. Current slice is January 2025. |
| Context/status | DOCUMENTED | U1 describes a personal, ongoing platform with an operational first batch; other sections still say planned. Preserve **In Progress**. Do not treat a README status as independently verified production execution. |
| Demonstrated contribution | VERIFIED | U10 non-merge commits by AbidsTent add Silver, Gold and manifest/skip code. These support a concrete code-contribution narrative, not a claim of production operation. |
| Inputs | VERIFIED | U2/U3 read January 2025 TLC Parquet from a Databricks Volume; U5 reads `taxi_zone_lookup.csv`. Dataset contents/provenance hash were not independently fetched and recomputed in this audit. |
| Technologies | VERIFIED | U2–U7 implement Python, PySpark, Spark SQL, Databricks APIs and Delta table writes/queries. U11 adds a pandas analysis notebook. Do not equate use in code with production proficiency. |
| Bronze/Silver | VERIFIED | U3 writes raw records plus source file/month/ingestion metadata to Delta. U4 derives duration/flags, separates missing-timestamp or negative-duration records into quarantine, and reconciles accepted/quarantined counts. |
| Quality policy | VERIFIED | U4 keeps zero-distance and negative-fare records with flags; it does not indiscriminately drop all anomalies. U5 separately preserves out-of-month rows, checks date joins and uses an unknown-zone member. |
| Gold architecture | VERIFIED | U5 writes Delta `dim_date`, `dim_zone`, `fact_yellow_trip`, monthly KPI and daily pickup-zone aggregates. Fact data has date/pickup/dropoff keys; measures are reconciled using decimal sums. Implemented code is beyond the portfolio's current profiling-only description. |
| Manifest/incremental logic | VERIFIED | U6 implements SHA-256 source-version registration via Delta MERGE, published-version checks, a Jobs task value and publication/run-ID recording. Data-layer writes are overwrite-based for the January slice; do not call this row-level CDC or multi-month incremental processing. |
| Orchestration/end-to-end run | DOCUMENTED | U1 claims successful Jobs execution/skip behavior. U6 references task values and a Job run parameter, but no committed Jobs DAG/configuration, run export or execution output was available. U7 defines assertions; strings saying PASS in code are not passed results. |
| Profiling results | DOCUMENTED | U2 Markdown reports 3,475,226 records/20 columns, 540,149 co-missing rows (~15.54%), 124 negative durations and 22 out-of-month pickups. All nine notebooks have empty saved code-cell outputs. Keep these figures off public metric badges pending reproducible output. |
| Reconciliation totals | DOCUMENTED | U4/U5 Markdown/asserted expectations give 3,475,102 Silver rows, 3,475,080 Gold trips, 124 quarantined and 22 out of month. Financial totals and zero-difference assertions likewise lack saved execution output. |
| Technical challenges | VERIFIED | U4–U7 encode quarantine versus informational flags, out-of-scope preservation, financial reconciliation and source-change protection. Describe these decisions, not invented debugging/performance stories. |
| Actual outputs available | VERIFIED | Nine committed notebooks and architecture/specification documents. Delta persistence instructions are present; no table snapshots or rendered data-result charts are committed. |
| Business insights | UNSUPPORTED | U5 has top-zone/KPI SQL, but no saved output supports a particular busiest zone, demand pattern or financial conclusion. |
| Potential value | PROPOSED | U5/U11 support possible quality-aware trip-volume, zone-demand and recorded-charge reporting; no operator adopted it or demonstrated savings. |
| Proposed architecture | PROPOSED | U8's full diagram includes reporting/Power BI beyond verified notebook code. Multi-month processing, broader recovery/CI/reporting work remain future scope (U1/U11). |
| Limits/conflicts | VERIFIED | U9 still says “Not analyzed yet,” leaves schema/quality TBD and lists 57,772 bytes; U6 code expects 59,158,238 bytes. Progress language also lags new notebooks. Do not choose one documented size/hash/run claim as verified fact. |
| Media | VERIFIED | No committed dashboard/run screenshot found. The portfolio SVG is a render of the earlier proposed diagram, not evidence of a completed pipeline. |

Further reproducibility concerns: U6's precheck assumes a previously created
manifest; `published_run_id` is added by the publish notebook. An imported Job
definition and a documented bootstrap/run order are needed to assess a fresh
environment. No claim of a proven setup defect is made without executing that
workflow. External repository changes are outside this portfolio phase.

### Finmate

| Area | Status | Evidence and permitted interpretation |
| --- | --- | --- |
| Problem/purpose | VERIFIED | F2/F3 implement recording and summarizing expenses/holdings; the current portfolio describes an academic personal-finance application. Not investment advice or a banking integration. |
| Academic/team context | VERIFIED | F6 shows different contributors' feature PRs; F7 records owner-confirmed academic completion and the prior reviewed walkthrough. Preserve **Completed** with academic limitations. |
| Demonstrated individual contribution | VERIFIED | F5 supports React investment forms/table/summary/API client, investment backend updates and Socket.IO expense notifications. Existing “Recorded contributions” wording is appropriately limited to those commits. |
| Broader ownership | REQUIRES USER CONFIRMATION | F6 does not support claiming sole ownership of authentication, expense application, full dashboard or whole-system architecture. Personal role, division of work and lessons need confirmation. |
| Inputs | VERIFIED | F2/F3 use user-entered categories, expense amounts/dates and holding tickers/prices/shares. No verified financial-market feed or external bank dataset. |
| Frontend | VERIFIED | F2: React pages/forms, dashboard summaries and Chart.js visualizations. Investment market value and profit/loss use entered prices; blank screenshots do not show populated-report performance. |
| Backend/architecture | VERIFIED | F3/F4: Node/Express REST API, MongoDB/Mongoose persistence, JWT/bcrypt authentication and user-scoped queries. These are code findings, not a security certification. |
| Processing/workflows | VERIFIED | F2/F3 implement expense/investment CRUD, spending/category totals and holding summaries. F4 and F5 implement authenticated, per-user expense notifications; do not claim every data change is real-time synchronized. |
| Budget persistence | VERIFIED | F2 dashboard/storage code uses browser localStorage, not a synchronized MongoDB budget service. Keep this limitation. |
| Data-quality/security methods | VERIFIED | F3 contains required-field/type handling and user-filtered reads/writes. F4 includes development secret fallbacks: deployment hardening is unverified. Do not reproduce fallback values or call this production-secure. |
| Technical challenges | VERIFIED | F3–F5 show user scoping, investment calculations and expense-event refresh logic. These implementation decisions can be explained without inventing personal troubleshooting experience. |
| Demonstrated outputs | VERIFIED | F7's prior approved review records account/login, CRUD and two-tab expense changes. Three published safe crops show an empty dashboard and blank forms, not transaction data. This phase did not rerun the app or inspect raw video. |
| Quantifiable results | UNSUPPORTED | No supported adoption, financial return, time saving, performance benchmark, test-coverage percentage or production-uptime metric. Empty dashboard zeroes are UI states, not achievements. |
| Potential applications | PROPOSED | F2 supports an educational demonstration of finance record management, visualization and full-stack integration; no real business/customer impact established. |
| Proposed/unverified functionality | UNSUPPORTED | Live market pricing, banking sync, production deployment and cloud-synchronized budgets are not supported by F2–F4. F1's conflicting README cannot establish them. |
| Limitations | VERIFIED | Team/academic scope, manually entered prices, browser-local budget and separate runtime/security validation remain explicit (F2–F7). Preserve current copy and safe media. |
| Visuals | VERIFIED | F7 three approved WebP crops; F8 an existing logo. Raw video is private and excluded; no new populated financial screenshots approved. |

## Public metric decisions

“Approved” here means evidence is sufficient for a narrowly scoped future
wording proposal. It does not authorize publishing Phase 1 changes.

| Candidate | Decision | Exact scope / reason |
| --- | --- | --- |
| DWH: 6 datasets / 2 source systems | APPROVE — VERIFIED | “Six CRM/ERP CSV inputs” / “Two source systems” (D2), not six external integrations. |
| DWH: 3 layers / 2 dimensions + 1 fact | APPROVE — VERIFIED | Bronze/Silver/Gold; Gold dimension/fact **views** (D3/D4). |
| DWH: 60,398 records | APPROVE — VERIFIED | “60,398 source sales-detail records,” CSV count (D2), not successfully loaded rows, customers or units sold. Prefer input/layer/model counts on cards to avoid clutter. |
| DWH: 4 quality checks passed | REJECT | Four Gold query checks exist (D5); their passing execution is unverified. Explain quality methods without a pass-rate badge. |
| DWH: $29.35M / 27,657 / 60,404 / $1,061.26 | LIMITED — VERIFIED DISPLAY ONLY | D7 displays revenue, orders, units and AOV with these values. Keep in screenshot context with filters/date range; do not describe as business impact or independently reconciled warehouse results. |
| Olist: 4 report pages | REJECT — UNSUPPORTED | O2 has two named report pages. Four executive KPI cards are a different count. |
| Olist: 2 report pages | APPROVE — VERIFIED | PBIX structural count, one named `Page 1`; not a promise of two completed executive dashboards. Low recruiter value as a headline metric. |
| Olist: R$13.22M / 96,478 / 98,666 / R$137.04 | APPROVE — VERIFIED DISPLAY ONLY | O3 historical report values with Year/Category All: delivered item revenue, delivered orders, orders with items, AOV. Label as dataset/report scope; never “revenue generated.” |
| Olist: exact 99,441 / 112,650 / 775 / R$13,221,498.11 | DEFER — DOCUMENTED | O1/O5 document them; raw data and independently evaluated measures were unavailable. Omit from new public metric badges until reproduced. |
| Olist: revenue uplift / optimized inventory | REJECT — UNSUPPORTED | No deployed intervention or measured organizational result (O1–O6). |
| Urban: 3.475M rows / 20 columns / 15.54% missing | DEFER — DOCUMENTED | U2 Markdown and U9 template/assertions are insufficient as independently verified profiling output. Do not say “3.47M trips processed” publicly yet. |
| Urban: Delta Lake implementation | APPROVE — VERIFIED CODE | Delta writes/manifest MERGE exist (U3–U6). Say “implements Delta persistence in notebooks,” not “production pipeline validated.” |
| Urban: 2 dimensions / 1 fact / 2 aggregates | APPROVE — VERIFIED CODE | Five Gold write targets in U5; use as model scope, not proof of populated tables. |
| Urban: 0 reconciliation difference / end-to-end success | DEFER — DOCUMENTED | Assertions and README claims without saved runs (U1/U4/U5/U7). Same restriction applies to money totals, quarantined counts and idempotency outcomes. |
| Finmate: Completed academic project | KEEP — VERIFIED | Owner/prior walkthrough review plus code, with team/manual-price/browser-local limitations (F2–F7). |
| Finmate: users, returns, savings or performance | REJECT — UNSUPPORTED | No suitable evidence; do not repurpose example/zero values as metrics. |

## Media inventory and reuse decisions

Dimensions are intrinsic pixels; sizes below are approximate decimal kB. Existing
local provenance, captions and full-size behavior are defined in
[projects.js](../src/content/projects.js), [ProjectFigure](../src/components/projects/ProjectFigure.jsx)
and the [asset guide](../src/assets/README.md). No asset was added in Phase 1.

| Asset / source | Dimensions; size | Association and evidence type | Credit / privacy | Recommended placement and action |
| --- | --- | --- | --- | --- |
| `src/assets/projects/ecommerce-power-bi-analytics/olist-executive-overview.png` — O3 | 1828 × 1026; 173 kB PNG | Olist, actual historical report screenshot | Keep source and Year/Category All caption. Aggregated public-dataset results; no individual rows visible. | Reuse current cover and detail figure; full-size link already exists. |
| `src/assets/projects/sql-server-data-warehouse/warehouse-architecture.svg` — D8; current local source pinned to earlier `e47ee27…` | 1412 × 2040; 205 kB SVG | DWH implementation design; not execution evidence | Retain Data With Baraa guided credit. Existing local version embeds original diagrams.net icons; do not replace with external icon references. | Reuse architecture figure/full-size control; no new diagram needed. |
| D8 `docs/Data_integration.png` (not in portfolio) | 1519 × 742; 100 kB PNG | DWH conceptual source integration illustration | Visually inspected: schema labels, no individual records/account details. Retain repo/guided credit; compare labels against code before importing. | Optional supporting detail image only if it adds information beyond existing SVG. |
| D8 `docs/data_mart.png` (not in portfolio) | 1497 × 556; 61 kB PNG | DWH customer/product/sales model illustration, not an exact current schema export | Visually inspected: schema labels, no personal rows. Some names differ from D4 and `country` is duplicated; retain guided credit. | Defer as a new figure until labeling discrepancies are resolved or explicitly explained. Do not silently present it as the current physical schema. |
| D7 `docs/executive_dashboard.png` (not in portfolio) | 1861 × 1045; 179 kB PNG | DWH actual dashboard screenshot | Visually inspected: aggregate metrics/categories/countries/products; no account/email/credential panel visible. Preserve report numbers/filters and guided context. | Strongest new DWH result figure; possible later cover after owner visual approval. Do not import during Phase 1. |
| `src/assets/projects/urban-mobility-data-platform/proposed-architecture.svg` — U8, original render source pinned to `811af30…` | 2107 × 369; 31 kB SVG | Urban full **proposed** architecture, including future reporting | Retain source and proposed caption. No raw trip records. | Keep in proposed scope, separate from implemented notebook stages. No current run/dashboard image available. |
| `src/assets/projects/finmate/new-account-dashboard.webp` — F7 | 1010 × 598; 89 kB | Actual safe crop, 02:43.500, empty account/dashboard | Prior final-frame privacy review excludes account/database/financial data; retain original crop/caption and implementation link. | Reuse beside overview; not evidence of populated financial results. |
| `src/assets/projects/finmate/expense-entry.webp` — F7 | 500 × 372; 22 kB | Actual safe blank expense form, 01:40.000 | Same approved privacy boundary; no new extraction. | Reuse beside expense workflow. |
| `src/assets/projects/finmate/investment-entry.webp` — F7 | 612 × 458; 25 kB | Actual safe blank holding form, 01:40.000 | Placeholder ticker is not a held asset; manually entered prices remain explicit. | Reuse beside investment workflow. |
| F8 `frontend/src/assets/finmate.png` (not in portfolio) | 1024 × 1024; 251 kB PNG | Finmate logo, not functionality evidence | Repository source credit; not proof of any feature. No need to add a decorative asset. | Defer; current Additional Work treatment can remain. |
| `src/assets/profile/abid-sharier.jpg` | 1120 × 1400; 212 kB JPEG | Existing approved headshot | Owner-supplied public portrait; preserve natural appearance. | Keep About placement unchanged. |
| `public/resume/Abid_Sharier.pdf` | PDF; 85 kB; pixel dimensions not applicable | Existing approved résumé | Phone/professional email deliberately approved for public release; do not modify or duplicate. | Keep existing base-aware View Résumé link; reuse for project CTAs if approved. |
| `public/branding/favicon.svg`, `favicon-32.png`, `social-preview.png` | Vector; 32 × 32; 1200 × 630 | Existing AS/site branding | Existing approved original branding, no added tracking dependency. | Preserve metadata/public paths. |

PBIX files are evidence/resources, not homepage media: DWH ~1.39 MB and Olist
~23.63 MB. Link to their pinned upstream repositories rather than importing them
into the website bundle. Do not expose raw source datasets or Finmate recordings.
New imported media must retain aspect ratio, intrinsic dimensions, alt text,
captions, lazy loading below the fold and a readable full-size option.

## Skill evidence mapping

This is a navigation proposal, not permission to remove current qualifications.
Keep the six current categories and eight course-completion records.

| Capability | Available evidence destination | Qualification boundary |
| --- | --- | --- |
| SQL Server, T-SQL, ETL, warehousing, dimensional modeling | DWH D3–D6 | Guided implementation; no paid data-role employment implied. |
| Power BI/reporting/model concepts | Olist O2–O5; DWH D7 | Exact DAX still requires Desktop; existing advanced Power BI course remains course evidence, not proof of every formula. |
| Python, PySpark, Databricks, Delta | Urban U2–U7 | Notebook code; separate execution/production-administration claims. |
| Spark SQL | Urban U5/U7 | Concrete SQL is now inspectable. A later explicitly reviewed qualification change could cite it; do not silently remove current Foundations label in this phase. |
| React, JavaScript, Node.js, MongoDB | Finmate F2–F5 and this portfolio | Academic team code; identify demonstrated individual work separately. |
| Git/GitHub/GitHub Actions | This repository and `.github/workflows/deploy.yml` | Workflow implementation plus coursework; no new expert claim. |
| Airflow, dbt, Azure Data Factory, Microsoft Fabric | Current course credential cards | Preserve Coursework labels; no inspected project use establishes hands-on production experience. |
| PostgreSQL, ELT foundations, Excel | Current owner-qualified content | No stronger project implementation was established here. Do not create misleading project-evidence links. |
| Data Governance | Existing course record | Learning topic, not production governance ownership. |

## Facts and evidence to request before stronger claims

1. **DWH:** distinguish tutorial baseline from independent SQL/design extensions;
   confirm personal dashboard work; obtain sanitized SQL execution/check results
   and Desktop refresh/model verification before claiming successful validation.
2. **Olist:** export exact DAX/model relationships and refresh evidence; reproduce
   dataset reconciliation with provenance before adding exact numerical badges.
   Confirm development contribution/context and any personal lessons to publish.
3. **Urban:** obtain a sanitized run export with dataset fingerprint/schema,
   profiling and reconciliation outputs, plus the Jobs DAG/configuration and
   successful/unchanged-source run evidence. Reconcile stale source-profile and
   progress documents in that repository through a separately authorized task.
   Until then, code-level explanations can proceed without numerical outcomes.
4. **Finmate:** confirm broader individual role only if the owner wants claims
   beyond F5. Preserve the already approved contribution statement. A future
   public demo needs a separately redacted, reviewed H.264/AAC recording and host
   approval; raw video remains excluded. No new video is necessary for V3.
5. **All projects:** personal lessons, actual debugging stories, stakeholder use,
   measured impact and employment claims require direct evidence/confirmation.
   A design decision visible in code can be explained without inventing a story.

## Documentation discrepancies to reconcile later

- [CONTENT_VERIFICATION.md](CONTENT_VERIFICATION.md) remains useful provenance,
  especially Finmate, but its older DWH/Urban audit revisions and outstanding
  headshot/résumé/branding checklist do not describe today's complete website.
- [MAINTENANCE.md](MAINTENANCE.md) includes earlier skill-category and Finmate
  status examples; current `skills.js`/`projects.js` take precedence for state.
- External DWH/Urban READMEs and Finmate's conflicted README lag their code.
  This phase modifies none of those repositories or existing documents.
- [ANALYTICS.md](ANALYTICS.md) records local validation and a separate live
  Tag Assistant/GA4 checklist. A deployed website is not evidence that the live
  analytics checklist or GTM publication has been completed.

## Phase 1 validation

Only this document and `PORTFOLIO_V3_PLAN.md` are intended changes. Final test/build
results are recorded in the plan after the documentation checks. No application,
analytics, dependency, media, workflow or production changes belong to this phase.
