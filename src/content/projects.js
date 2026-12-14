import { projects as legacyProjects } from '../data/portfolioData.jsx';
import olistOverviewImage from '../assets/projects/ecommerce-power-bi-analytics/olist-executive-overview.png';
import warehouseArchitectureImage from '../assets/projects/sql-server-data-warehouse/warehouse-architecture.svg';
import proposedMobilityArchitectureImage from '../assets/projects/urban-mobility-data-platform/proposed-architecture.svg';
import finmateDashboardImage from '../assets/projects/finmate/new-account-dashboard.webp';
import finmateExpenseImage from '../assets/projects/finmate/expense-entry.webp';
import finmateInvestmentImage from '../assets/projects/finmate/investment-entry.webp';
import torontoOverviewImage from '../assets/projects/toronto-food-safety-inspection-analytics/inspection-activity-overview.png';
import torontoFindingsImage from '../assets/projects/toronto-food-safety-inspection-analytics/food-safety-findings.png';
import torontoQualityImage from '../assets/projects/toronto-food-safety-inspection-analytics/establishment-patterns-data-quality.png';

const torontoSource = 'https://github.com/AbidsTent/toronto-food-safety-inspection-analytics/blob/18658331171dce10a3d58c02786584eee5cff1c4';

const torontoOverview = {
  src: torontoOverviewImage,
  width: 2062,
  height: 1154,
  alt: 'Toronto inspection activity overview with 258,371 recorded inspections, 18,401 source establishment IDs, annual activity lines and a category table.',
  caption: 'Inspection Activity Overview of the 2001–2023 historical archive, with Year and Establishment category set to All.',
  sourceUrl: `${torontoSource}/images/inspection-activity-overview.png`,
  sourceLabel: 'Published Power BI screenshot',
};

const torontoFindings = {
  src: torontoFindingsImage,
  width: 2059,
  height: 1159,
  alt: 'Food Safety Findings page with 244,470 finding entries, severity bars, finding descriptions and 94.62% recognized-severity coverage.',
  caption: 'Food Safety Findings with all slicers cleared. Severity changes finding counts without narrowing the inspection denominator.',
  sourceUrl: `${torontoSource}/images/food-safety-findings.png`,
  sourceLabel: 'Published Power BI screenshot',
};

const torontoQuality = {
  src: torontoQualityImage,
  width: 2062,
  height: 1110,
  alt: 'Establishment Patterns and Data Quality page with category comparisons, 9,192 ambiguous-date inspection IDs and historical interpretation notes.',
  caption: 'Establishment Patterns & Data Quality in its unfiltered state, showing category activity and the limits of historical interpretation.',
  sourceUrl: `${torontoSource}/images/establishment-patterns-data-quality.png`,
  sourceLabel: 'Published Power BI screenshot',
};

const finmateDashboard = {
  src: finmateDashboardImage,
  width: 1010,
  height: 598,
  alt: 'Finmate new-account dashboard with zero totals, no category or spending records, and an empty income-versus-expenses chart.',
  caption: 'New-account dashboard at 02:43.500 in the local demonstration. Zero totals and empty chart states are shown as recorded. Cropped to exclude account and browser information.',
  sourceUrl: 'https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/pages/Home.jsx',
  sourceLabel: 'Dashboard implementation',
};

const finmateExpenseEntry = {
  src: finmateExpenseImage,
  width: 500,
  height: 372,
  alt: 'Blank Finmate Add Expense form with category, title, amount and date fields and an Add Expense button.',
  caption: 'Expense entry form at 01:40.000 in the local demonstration, cropped from the right-hand application window. Fields are blank or show input placeholders.',
  sourceUrl: 'https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/pages/Expenses.jsx',
  sourceLabel: 'Expense implementation',
};

const finmateInvestmentEntry = {
  src: finmateInvestmentImage,
  width: 612,
  height: 458,
  alt: 'Blank Finmate Add Investment form with ticker, buy price, shares, optional current price and buy date fields.',
  caption: 'Investment entry form at 01:40.000 in the local demonstration, cropped from the left-hand application window. Current price is entered manually; AAPL is an input placeholder.',
  sourceUrl: 'https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/frontend/src/components/investments/InvestmentForm.jsx',
  sourceLabel: 'Investment form implementation',
};

const olistOverview = {
  src: olistOverviewImage,
  width: 1828,
  height: 1026,
  alt: 'Power BI Executive Overview with delivered revenue and order KPIs, a monthly revenue trend, and rankings by customer state and product category.',
  caption: 'Executive Overview of the historical Olist marketplace report, with Year and Category both set to All.',
  sourceUrl: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/screenshots/executive_overview.png',
  sourceLabel: 'Original Power BI screenshot',
};

const warehouseArchitecture = {
  src: warehouseArchitectureImage,
  width: 1412,
  height: 2040,
  diagram: true,
  alt: 'Warehouse architecture tracing CRM and ERP source files through the Bronze and Silver layers to Gold customer and product dimensions and a sales fact view.',
  caption: 'Architecture diagram from the SQL Server Data Warehouse repository. The implementation follows the Data With Baraa guided warehouse project.',
  sourceUrl: 'https://github.com/AbidsTent/DWH-Project/blob/e47ee27631ea8b90b074e42e1932c58c9213a8d8/docs/Architecture%20diagram.svg',
  sourceLabel: 'Original warehouse diagram',
};

const proposedMobilityArchitecture = {
  src: proposedMobilityArchitectureImage,
  width: 2107,
  height: 369,
  diagram: true,
  alt: 'Proposed NYC taxi data flow from monthly trip files and zone lookups through ingestion, Bronze, validation and quarantine, Silver, Gold marts, and Power BI.',
  caption: 'Proposed architecture from the Urban Mobility project documentation. It describes a planned system.',
  sourceUrl: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/811af309b917548f25b5b6a59c2bc812beec2327/docs/architecture.md',
  sourceLabel: 'Original Mermaid source',
};

const archivedSlugs = {
  2: 'multi-channel-sales-intelligence-platform',
  3: 'sales-inventory-analysis',
  4: 'restaurant-performance-dashboard',
};

const archivedProjects = legacyProjects
  .filter(({ id }) => archivedSlugs[id])
  .map(({ id, title }) => ({
    id,
    slug: archivedSlugs[id],
    title,
    category: 'Archive',
    summary: 'The project scope and source are still unverified.',
    status: 'Status unconfirmed',
    listed: false,
  }));

// Scope, links, and status are based on docs/CONTENT_VERIFICATION.md.
const records = [
  {
    id: 6,
    slug: 'sql-server-data-warehouse',
    title: 'SQL Server Data Warehouse',
    category: 'Data engineering',
    artwork: 'warehouse',
    cardSummary: 'Guided SQL Server warehouse with CRM/ERP CSV loading, T-SQL transformations, dimensional views and sales analytics.',
    summary: 'A guided SQL Server warehouse project that loads CRM and ERP data, cleans it, and models it for analysis.',
    stack: ['SQL Server', 'T-SQL', 'ETL', 'Dimensional modeling'],
    status: 'Completed',
    githubUrl: 'https://github.com/AbidsTent/DWH-Project',
    featured: true,
    caseStudy: {
      relatedProjects: ['ecommerce-power-bi-analytics', 'urban-mobility-data-platform'],
      executiveSummary: 'This SQL Server warehouse organizes six CRM/ERP CSV inputs into Bronze, Silver and Gold layers. T-SQL transformations standardize source data and build customer/product dimension views and a sales fact view for reporting. Deliverables include analytical SQL and a saved Power BI report. The implementation follows Data With Baraa’s guided project.',
      metrics: [
        {
          id: 'source-inputs', value: '6', label: 'Source CSV inputs',
          qualifier: 'Three CRM files and three ERP files from two source systems.',
          evidenceIds: ['source-files'],
        },
        {
          id: 'warehouse-layers', value: '3', label: 'Warehouse layers',
          qualifier: 'Bronze ingestion, Silver transformations and Gold analytical views.',
          evidenceIds: ['warehouse-context'],
        },
        {
          id: 'dimension-views', value: '2', label: 'Gold dimension views',
          qualifier: 'Customer and product analytical views.',
          evidenceIds: ['gold-views'],
        },
        {
          id: 'fact-view', value: '1', label: 'Gold sales fact view',
          qualifier: 'Sales-detail view for customer and product analysis.',
          evidenceIds: ['gold-views'],
        },
      ],
      sections: [
        {
          id: 'problem-and-architecture', kind: 'problem', evidenceStatus: 'DOCUMENTED',
          title: 'Problem and architecture',
          body: 'Fragmented CRM and ERP files use different identifiers and value conventions. The guided design separates raw loading, standardization and analytical modeling so that reporting can use a shared structure rather than repeat source-specific cleaning.',
          bullets: [
            'CRM inputs cover customers, products and sales details; ERP inputs provide customer demographics, locations and product categories.',
            'The architecture diagram traces the flow through raw ingestion, transformation and the analytical model.',
          ],
          media: warehouseArchitecture,
          evidenceIds: ['source-files'],
        },
        {
          id: 'bronze-ingestion', kind: 'technicalImplementation', evidenceStatus: 'VERIFIED',
          title: 'Bronze: full-refresh ingestion',
          body: 'The loading procedure uses BULK INSERT to load the CSVs into source-shaped Bronze tables before business-rule transformations. Each target table is truncated before loading, replacing its previous contents.',
          bullets: [
            'The procedure skips CSV headers and uses comma-delimited fields. Local file paths require environment-specific configuration.',
            'The procedure includes TRY/CATCH error handling and elapsed-time print statements for table and layer loads.',
          ],
          evidenceIds: ['bronze-scripts'],
        },
        {
          id: 'silver-transformations', kind: 'technicalImplementation', evidenceStatus: 'VERIFIED',
          title: 'Silver: cleaning and standardization',
          body: 'The Silver procedure truncates and reloads its tables using explicit SQL transformation rules. These rules make source differences inspectable before the analytical model is assembled.',
          bullets: [
            'Customer deduplication uses ROW_NUMBER partitioned by customer ID and ordered by creation date descending; rows without a customer ID are excluded.',
            'Names are trimmed, gender and marital-status codes are standardized, ERP customer identifiers and countries are normalized, and product/category keys are derived. LEAD derives product end dates from the next start date.',
            'Order dates use TRY_CONVERT with explicit exclusions. Shipping and due dates have conditional validity guards, and future ERP birth dates become NULL.',
            'Conditional expressions recalculate missing or inconsistent sales amounts and derive missing or nonpositive prices. NULLIF guards division by zero quantity.',
          ],
          evidenceIds: ['silver-transformations'],
        },
        {
          id: 'gold-model', kind: 'architecture', evidenceStatus: 'VERIFIED',
          title: 'Gold: analytical views and grain',
          body: 'The SQL defines gold.dim_customers, gold.dim_products and gold.fact_sales as views. The fact view selects sales-detail records without pre-aggregating them and joins customer and product dimensions through generated surrogate keys.',
          bullets: [
            'Customer attributes combine CRM records with ERP birth dates and countries. CRM gender is preferred, with ERP used as a fallback.',
            'The product view includes records whose derived end date is NULL. The sales view exposes order ID, dates, quantity, price and total; it should not be treated as one row per order.',
          ],
          evidenceIds: ['gold-views'],
        },
        {
          id: 'data-quality', kind: 'technicalImplementation', evidenceStatus: 'VERIFIED',
          title: 'Data-quality checks',
          body: 'Silver quality SQL inspects missing or repeated identifiers, whitespace, coded values and date/value consistency; some queries examine Bronze source records. Gold queries check customer surrogate-key uniqueness, missing customer and product references, and total versus quantity multiplied by price. These inspection queries support manual review of transformations and model consistency.',
          evidenceIds: ['quality-sql'],
        },
        {
          id: 'analysis-and-deliverables', kind: 'results', evidenceStatus: 'VERIFIED',
          title: 'Analytical outputs and deliverables',
          body: 'Warehouse SQL, quality queries and three analysis files form the reporting deliverables. The saved Power BI artifact contains a Sales Overview report page.',
          bullets: [
            'Sales SQL defines revenue, distinct orders, units and average order value, plus monthly/yearly comparisons and LAG-based year-over-year calculations.',
            'Customer SQL provides revenue rankings, country and gender comparisons, order counts and spending-based segments.',
            'Product SQL groups revenue and units by product/category and uses DENSE_RANK for revenue rankings within categories.',
          ],
          evidenceIds: ['analysis-sql', 'power-bi-artifact'],
        },
        {
          id: 'engineering-considerations', kind: 'challenges', evidenceStatus: 'VERIFIED',
          title: 'Engineering considerations',
          body: 'Reporting grain and dimension-key generation affect how the analytical views should be used.',
          bullets: [
            'COUNT(DISTINCT order_id) separates order counts from sales-detail row counts; NULLIF protects average-order-value and growth calculations from zero denominators.',
            'ROW_NUMBER generates dimension keys within views. Keys can change as inputs change; durable historical key management and a slowly changing dimension Type 2 implementation are outside the demonstrated design.',
          ],
          evidenceIds: ['analysis-sql', 'gold-views'],
        },
        {
          id: 'recorded-contribution', kind: 'contributions', evidenceStatus: 'DOCUMENTED',
          title: 'Recorded contribution and guided context',
          body: 'The README documents my recreation of the Data With Baraa SQL Data Warehouse Project. Commit ffae8ff under AbidsTent adds sales_dashboard.pbix and the integration, data-mart and executive-dashboard images. The warehouse design remains credited to the guide.',
          evidenceIds: ['warehouse-context', 'artifact-contribution'],
        },
        {
          id: 'verification-limits', kind: 'scope', evidenceStatus: 'VERIFIED',
          title: 'Scope & Validation',
          body: 'This is an educational, full-refresh batch project. The SQL and saved report artifacts were reviewed; end-to-end execution, passing quality-query results and Power BI Desktop refresh were not independently validated. A known source-schema inconsistency requires reconciliation before a reproducible fresh run.',
          evidenceIds: ['bronze-scripts', 'silver-transformations', 'power-bi-artifact'],
        },
        {
          id: 'potential-applications', kind: 'businessValue', evidenceStatus: 'PROPOSED',
          title: 'Potential applications',
          body: 'The layered model illustrates how shared reporting definitions and analytical customer/product dimensions could support sales-performance comparisons, customer segmentation and product reporting.',
          evidenceIds: ['gold-views', 'analysis-sql'],
        },
      ],
      resources: [
        {
          id: 'warehouse-context', label: 'Project context and guided credit',
          url: 'https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/README.md',
        },
        {
          id: 'source-files', label: 'CRM and ERP source CSVs',
          url: 'https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/datasets',
        },
        {
          id: 'bronze-scripts', label: 'Bronze DDL and loading SQL',
          url: 'https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/bronze',
        },
        {
          id: 'silver-transformations', label: 'Silver transformation procedure',
          url: 'https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/silver/proc_silver_data',
        },
        {
          id: 'gold-views', label: 'Gold dimension and fact views',
          url: 'https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/scripts/gold/gold_ddl',
        },
        {
          id: 'quality-sql', label: 'Silver and Gold quality SQL',
          url: 'https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/tests',
        },
        {
          id: 'analysis-sql', label: 'Sales, customer and product SQL',
          url: 'https://github.com/AbidsTent/DWH-Project/tree/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/analytics',
        },
        {
          id: 'power-bi-artifact', label: 'Saved Power BI report',
          url: 'https://github.com/AbidsTent/DWH-Project/blob/25b37b78548f5d943b4d9b157a8c016c1dbeae2d/sales_dashboard.pbix',
        },
        {
          id: 'artifact-contribution', label: 'Recorded report and visual contribution',
          url: 'https://github.com/AbidsTent/DWH-Project/commit/ffae8ff90df4ffbf9aa5d5efb7ef29ffed50a9ba',
        },
      ],
    },
  },
  {
    id: 7,
    slug: 'ecommerce-power-bi-analytics',
    title: 'E-commerce Power BI Analytics',
    category: 'Business intelligence',
    artwork: 'reporting',
    cover: olistOverview,
    cardSummary: 'Power BI report of historical Olist orders and delivered item value, with defined KPIs and category, state and monthly comparisons.',
    summary: 'A Power BI report for exploring historical Olist marketplace orders, delivered item revenue, and product categories.',
    stack: ['Power BI', 'Power Query', 'Data modeling'],
    status: 'Completed',
    githubUrl: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics',
    featured: true,
    caseStudy: {
      relatedProjects: ['sql-server-data-warehouse'],
      executiveSummary: 'Developed a Power BI report for historical Brazilian Olist marketplace data, combining an Executive Overview with analysis and validation views. The documented model connects orders, item lines, customers, products, category translations and a date table. KPI cards, purchase-month trends and geographic/category comparisons address how delivered item value is distributed and how order counts should be interpreted.',
      metrics: [
        {
          id: 'report-pages', value: '2', label: 'Saved report pages',
          qualifier: 'Executive Overview and Page 1; the latter contains analysis and validation views.',
          evidenceIds: ['report-artifact'],
        },
        {
          id: 'overview-kpis', value: '4', label: 'Executive Overview KPI cards',
          qualifier: 'Delivered item revenue, delivered orders, orders with items and average order value.',
          evidenceIds: ['report-artifact'],
        },
      ],
      sections: [
        {
          id: 'business-questions', kind: 'problem', title: 'Business questions',
          body: 'The analytical scenario is a marketplace reporting review: how does delivered item value change over time, which customer states and product categories lead, and how do delivered orders differ from orders with item records? The report provides a consistent view of these questions using the public Olist dataset, rather than a live client engagement.',
          evidenceStatus: 'DOCUMENTED', evidenceIds: ['project-context'],
        },
        {
          id: 'preparation-and-model', kind: 'technicalImplementation', title: 'Data preparation and model',
          body: 'The documented Power Query workflow profiles missing values and combines orders, order items, customers, products and a Portuguese-to-English category lookup. The saved report binds visuals to customer state, category_display_name and DimDate fields.',
          bullets: [
            'Preserve grain: an order header represents one order; an item row is identified by order_id and order_item_id. Count distinct order IDs across item joins so multi-line orders are not counted repeatedly.',
            'Retain products through a left outer category merge, including those without an English match. The readable category_display_name supports category comparisons without treating a missing translation as a missing product.',
            'Associate customer state through orders and product categories through item lines. DimDate supports purchase-period grouping. Documented quality checks cover key uniqueness, join coverage, missing dates and category completeness.',
          ],
          evidenceStatus: 'DOCUMENTED', evidenceIds: ['data-model', 'data-quality'],
        },
        {
          id: 'kpi-definitions', kind: 'technicalImplementation', title: 'KPI definitions and grain',
          body: 'Measure bindings in the PBIX confirm the named KPIs; the metric documentation explains their business definitions. Monetary values are in BRL.',
          bullets: [
            'Delivered item revenue sums item prices for orders with delivered status, excluding freight. It represents historical item value under that status rule, not recognized accounting revenue.',
            'Delivered orders counts distinct orders with delivered status. Orders with items counts distinct order IDs with matching item lines, across statuses. These are different populations; average order value uses delivered item revenue divided by delivered orders.',
            'The trend groups by purchase month, using the recorded delivered outcome. State and category comparisons aggregate the same delivered item-value measure. Price and freight remain separate item-grain amounts.',
          ],
          evidenceStatus: 'DOCUMENTED', evidenceIds: ['metric-definitions', 'report-artifact'],
        },
        {
          id: 'executive-overview', kind: 'results', title: 'Executive Overview',
          body: 'The delivered overview combines four headline KPIs, a monthly trend, a customer-state comparison and a Top 10 product-category chart with Year and Category slicers. Page 1 contains supporting analysis and validation visuals, including order-status, revenue and month-over-month checks.',
          media: olistOverview,
          evidenceStatus: 'VERIFIED', evidenceIds: ['report-artifact'],
        },
        {
          id: 'historical-findings', kind: 'results', title: 'Historical findings',
          body: 'For the full historical dataset, with Year and Category set to All, the saved report and recorded findings show:',
          bullets: [
            'Geography: comparing delivered item value by customer state places São Paulo (SP) first, followed by Rio de Janeiro (RJ). This identifies geographic concentration by customer location, rather than seller location or regional profitability.',
            'Categories: Health Beauty leads at approximately R$1.23M, ahead of Watches Gifts. The ranking answers where delivered item value is concentrated; it does not rank margins or units sold.',
            'Time: November 2017 is the documented peak purchase month at approximately R$987.8K, followed by fluctuations through 2018. This highlights a period for further investigation without attributing a cause; partial months at the historical window’s edges require care.',
          ],
          evidenceStatus: 'VERIFIED', evidenceIds: ['recorded-findings'],
        },
        {
          id: 'reporting-uses', kind: 'businessValue', title: 'Potential reporting uses',
          body: 'The overview could support historical revenue monitoring, regional comparisons and category prioritization. Shared definitions for delivered value and order populations could make recurring reporting more consistent. These are analytical uses, not measured improvements to Olist’s sales, costs or operations.',
          evidenceStatus: 'PROPOSED', evidenceIds: ['metric-definitions', 'recorded-findings'],
        },
        {
          id: 'scope-and-validation', kind: 'lessonsLearned', title: 'Scope & Validation',
          body: 'This is a historical public-dataset report. Its written insight panel stays fixed for the full dataset as slicers change. The PBIX inspection verifies saved pages, visuals and measure references, not evaluated DAX. Exact embedded expressions, relationship settings, slicer propagation, category-contribution denominators and refresh need Power BI Desktop validation. Documented CSV reconciliations were not rerun in this portfolio review; no production deployment or business impact is claimed.',
          evidenceStatus: 'DOCUMENTED', evidenceIds: ['data-model', 'metric-definitions', 'data-quality', 'recorded-findings'],
        },
      ],
      resources: [
        {
          id: 'project-context', label: 'Project overview and dataset provenance',
          url: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/README.md',
        },
        {
          id: 'data-model', label: 'Data model and grain',
          url: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_model.md',
        },
        {
          id: 'metric-definitions', label: 'Metric definitions and DAX concepts',
          url: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/metrics_and_dax.md',
        },
        {
          id: 'data-quality', label: 'Data quality and reconciliation',
          url: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/data_quality.md',
        },
        {
          id: 'recorded-findings', label: 'Historical findings and interpretation',
          url: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/docs/insights.md',
        },
        {
          id: 'report-artifact', label: 'Saved Power BI report',
          url: 'https://github.com/AbidsTent/ecommerce-powerbi-analytics/blob/cb0bbf1e114faed20269d029df4c223fa6202c76/Olist_Ecommerce_Analytics.pbix',
        },
      ],
    },
  },
  {
    id: 8,
    slug: 'urban-mobility-data-platform',
    title: 'Urban Mobility Data Platform',
    category: 'Data engineering',
    artwork: 'mobility',
    cardSummary: 'Databricks/PySpark lakehouse prototype with Bronze/Silver/Gold Delta processing, data-quality rules, reconciliation and file-level ingestion controls.',
    summary: 'A Databricks and PySpark lakehouse pipeline prototype for January 2025 NYC yellow-taxi data, with Bronze/Silver/Gold notebook implementations and file-level ingestion controls.',
    stack: ['Python', 'PySpark', 'Databricks', 'Parquet'],
    status: 'In Progress',
    githubUrl: 'https://github.com/AbidsTent/urban-mobility-data-platform',
    featured: true,
    caseStudy: {
      relatedProjects: ['sql-server-data-warehouse'],
      executiveSummary: 'Developed a Databricks and PySpark lakehouse pipeline prototype for NYC yellow-taxi data, with implemented notebook components for Parquet profiling, Bronze/Silver/Gold Delta Lake processing, file-level ingestion controls and stage reconciliation. Transformations classify data quality, Spark SQL defines analytical marts, and manifest notebooks register source fingerprints and publication state.',
      sections: [
        {
          id: 'engineering-objective', kind: 'problem', title: 'Engineering problem and scope',
          body: 'Public taxi-trip files need traceability, explicit quality rules and consistent analytical structures before downstream reporting. The prototype separates ingestion, classification, modeling and reconciliation for a January 2025 batch, with file-version controls to distinguish new work from an already published source.',
          evidenceStatus: 'DOCUMENTED', evidenceIds: ['file-version-design', 'manifest-controls'],
        },
        {
          id: 'source-profiling', kind: 'technicalImplementation', title: 'Data source and profiling',
          body: 'The profiling notebook reads January 2025 NYC TLC yellow-taxi Parquet from a Databricks Volume. It inspects the schema, null rates, pickup/dropoff timestamps, durations, distances, fares and total amounts. Vendor-level missingness and negative amounts grouped by payment code support investigation before choosing exclusion rules. Gold also reads the TLC taxi-zone lookup CSV.',
          evidenceStatus: 'VERIFIED', evidenceIds: ['source-profiling', 'gold-model'],
        },
        {
          id: 'bronze-and-silver', kind: 'technicalImplementation', title: 'Bronze and Silver processing',
          body: 'Bronze ingestion retains source columns, adds file/month/ingestion metadata and defines a managed Delta write. Silver derives trip duration and quality flags, then writes accepted and quarantined records separately.',
          bullets: [
            'Missing pickup or dropoff timestamps and negative durations trigger quarantine, with a reason code for review.',
            'Zero-distance trips and negative fares are flagged and retained. Signed monetary values and missing source attributes are preserved rather than silently filled or discarded.',
          ],
          evidenceStatus: 'VERIFIED', evidenceIds: ['bronze-ingestion', 'silver-quality'],
        },
        {
          id: 'gold-model', kind: 'architecture', title: 'Gold analytical modeling',
          body: 'The Gold notebook defines Delta dimensions, a trip-record fact and Spark SQL aggregates.',
          bullets: [
            'dim_date supplies January calendar attributes; dim_zone provides pickup and dropoff references to the same lookup, with an unknown member for unmatched or missing locations.',
            'fact_yellow_trip selects accepted records whose pickup date belongs to the source month. Out-of-month records are preserved separately, and join checks compare counts and date coverage.',
            'agg_monthly_kpi and agg_daily_pickup_zone define trip counts, recorded charges, fares, and average distance/duration. Recorded passenger charges are not operator net revenue or profit.',
          ],
          evidenceStatus: 'VERIFIED', evidenceIds: ['gold-model'],
        },
        {
          id: 'manifest-control', kind: 'technicalImplementation', title: 'Manifest and ingestion control',
          body: 'Source registration computes SHA-256 and uses Delta MERGE to register a source-type/month/hash combination once. The precheck compares the file hash and size with the registered version.',
          bullets: [
            'An observed version requests processing. An already published version requires publication metadata and expected tables before emitting a should_process=false Jobs task value.',
            'A changed file for a published month is blocked for controlled reprocessing. Publication code records PUBLISHED status, a timestamp and a Job run ID; it does not itself orchestrate the pipeline.',
          ],
          evidenceStatus: 'VERIFIED', evidenceIds: ['manifest-controls'],
        },
        {
          id: 'reconciliation', kind: 'technicalImplementation', title: 'Pipeline validation and reconciliation',
          body: 'Assertions account for Bronze as Silver plus quarantine, and Silver as Gold fact plus out-of-month records. Financial checks compare decimal-cast fare and charge sums from in-scope Silver to Gold, then reconcile fact totals with daily and monthly aggregates. Validation code also inspects Delta history.',
          evidenceStatus: 'VERIFIED', evidenceIds: ['gold-model', 'pipeline-validation'],
        },
        {
          id: 'proposed-architecture', kind: 'architecture', title: 'Proposed architecture',
          body: 'The retained P0 diagram shows the broader target design. Notebook code implements the layered processing and control concepts described above; the full contract gate, versioned raw-input retention, Power BI reporting and operations/recovery design remain proposed extensions.',
          media: proposedMobilityArchitecture,
          evidenceStatus: 'PROPOSED', evidenceIds: ['file-version-design'],
        },
        {
          id: 'deliverables-and-uses', kind: 'businessValue', title: 'Deliverables and potential applications',
          body: 'The repository contains profiling, processing, manifest and validation notebooks plus design documents. A pandas analysis notebook aggregates in Spark before collecting daily data and calculating a seven-day rolling trip average and weekday/weekend labels. These definitions could support demand, trip-duration, recorded-charge and quality monitoring; no particular demand pattern or operational improvement is claimed.',
          evidenceStatus: 'VERIFIED', evidenceIds: ['pandas-analysis', 'gold-model'],
        },
        {
          id: 'scope-and-validation', kind: 'scope', title: 'Scope & Validation',
          body: 'Status remains In Progress. This is a single-month notebook prototype with full-table overwrites, not row-level CDC or multi-month incremental publication. All nine notebooks lack saved code-cell outputs. README/run claims and documented counts are not independently verified execution evidence. A sanitized run export and Jobs task configuration are needed to validate bootstrap order, conditional skips, publication sequencing and reconciliation. Multi-month processing, failure recovery, CI and downstream Power BI reporting remain future scope.',
          evidenceStatus: 'DOCUMENTED', evidenceIds: ['manifest-controls', 'pipeline-validation', 'file-version-design'],
        },
      ],
      resources: [
        {
          id: 'source-profiling', label: 'Source profiling notebook',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/source_profiling.ipynb',
        },
        {
          id: 'bronze-ingestion', label: 'Bronze Delta ingestion',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/bronze_ingestion.ipynb',
        },
        {
          id: 'silver-quality', label: 'Silver validation and quarantine',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/silver_transformation.ipynb',
        },
        {
          id: 'gold-model', label: 'Gold dimensions, fact and marts',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/gold_modeling.ipynb',
        },
        {
          id: 'manifest-controls', label: 'Manifest, precheck and publication implementation',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/commit/e62e24a8d1af31e367499050bdf2bb23845a87a0',
        },
        {
          id: 'pipeline-validation', label: 'Pipeline reconciliation and Delta history',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/pipeline_validation.ipynb',
        },
        {
          id: 'pandas-analysis', label: 'Spark-to-pandas daily analysis',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/notebooks/pandas_analysis.ipynb',
        },
        {
          id: 'file-version-design', label: 'File-level ingestion design and trade-offs',
          url: 'https://github.com/AbidsTent/urban-mobility-data-platform/blob/861ec6750edff728994c5d437370840a96fa34f4/docs/adr/001-file-level-incremental.md',
        },
      ],
    },
  },
  {
    id: 9,
    slug: 'toronto-food-safety-inspection-analytics',
    title: 'Toronto Food Safety Inspection Analytics',
    category: 'Business intelligence',
    artwork: 'reporting',
    cardSummary: 'Historical Toronto inspection analytics with separate inspection and finding grains, reproducible preparation, and validated Power BI measures.',
    summary: 'A completed Power BI project exploring recorded Toronto food premises inspections, reported findings and data quality across the historical DineSafe archive.',
    stack: ['Power BI', 'Power Query', 'DAX', 'Python', 'Dimensional Modeling', 'Data Quality'],
    status: 'Completed',
    featured: true,
    githubUrl: 'https://github.com/AbidsTent/toronto-food-safety-inspection-analytics',
    cover: torontoOverview,
    caseStudy: {
      scope: 'Retrospective aggregate analysis of the City of Toronto / Toronto Public Health archive. Observed inspection dates span January 3, 2001 to December 29, 2023. This describes recorded activity and findings, not present-day food safety or verified regulatory compliance.',
      metrics: [
        { id: 'recorded-inspections', value: '258,371', label: 'Recorded inspection IDs', qualifier: 'Original source identities, including inspections without recorded findings.', evidenceIds: ['source-and-preparation'] },
        { id: 'finding-entries', value: '244,470', label: 'Recorded finding entries', qualifier: 'Nonblank detail entries; multiple entries can belong to one inspection.', evidenceIds: ['source-and-preparation'] },
        { id: 'source-establishments', value: '18,401', label: 'Source establishment IDs', qualifier: 'Distinct identifiers, not verified businesses or ownership histories.', evidenceIds: ['source-and-preparation'] },
        { id: 'explicit-measures', value: '16', label: 'Explicit DAX measures', qualifier: 'Defined denominators, severity filters and zero/BLANK behavior.', evidenceIds: ['model-and-dax'] },
      ],
      sections: [
        {
          id: 'business-problem', kind: 'problem', evidenceStatus: 'DOCUMENTED',
          title: 'Business problem and analytical scope',
          body: 'Inspection activity and recorded finding detail answer different questions. The report separates how many inspections are recorded, which categories they represent, and which findings appear within them. Three pages let readers examine activity, severity and data-quality limitations without interpreting every source row as a separate inspection.',
          evidenceIds: ['project-overview', 'report-behavior'],
        },
        {
          id: 'source-selection', kind: 'challenges', evidenceStatus: 'VERIFIED',
          title: 'Source selection and data quality',
          body: 'The historical archive contains 23 annual CSV files and 395,626 source records. It was selected because it supplies original Inspection IDs; the rolling source did not provide a verified inspection identifier. Grouping only by establishment and date would merge some distinct inspections.',
          bullets: [
            'Separate same-day identities are preserved: 688 establishment/date groups contain 1,383 different inspection IDs.',
            'The reader handles file-specific outer quote wrappers and encodings. The 2023 file uses a documented MDY interpretation; 9,192 inspection IDs retain ambiguous-date flags.',
            'Changing establishment descriptors remain in inspection context. Not Applicable severity stays unclassified, and repeated finding entries are retained.',
          ],
          evidenceIds: ['source-and-preparation', 'strict-reader'],
        },
        {
          id: 'python-preparation', kind: 'technicalImplementation', evidenceStatus: 'VERIFIED',
          title: 'Why Python preprocessing was justified',
          body: 'File-specific parsing, provenance checks and inspection/detail reconciliation benefit from one deterministic preparation step before Desktop refresh. The standard-library Python pipeline verifies archive and member hashes, parses each file under explicit rules, and produces six analytical CSVs plus a separate audit layer. Schema, key and reconciliation failures stop preparation rather than silently dropping rows.',
          evidenceIds: ['strict-reader', 'preparation-code', 'reproduction'],
        },
        {
          id: 'power-query', kind: 'technicalImplementation', evidenceStatus: 'VERIFIED',
          title: 'Power Query integration',
          body: 'A required pDataPath parameter connects Desktop to the externally prepared CSVs. A shared M reader checks headers, applies explicit types and rejects errors, unexpected nulls or row counts. Source identifiers remain text. The date dimension extends the observed date range to 8,400 dates covering full calendar years; added dates do not imply inspection activity.',
          evidenceIds: ['power-query-reader', 'model-and-dax', 'reproduction'],
        },
        {
          id: 'semantic-model', kind: 'architecture', evidenceStatus: 'VERIFIED',
          title: 'Inspection header and finding detail',
          body: 'The six Import tables connect FactInspection at one row per original Inspection ID to FactFinding at one row per recorded finding entry. Date, source establishment ID and recorded category dimensions filter inspections; severity filters finding detail. Five active, single-direction relationships preserve inspections without findings and avoid reverse-filtering the inspection population through severity.',
          evidenceIds: ['model-and-dax'],
        },
        {
          id: 'dax-context', kind: 'technicalImplementation', evidenceStatus: 'VERIFIED',
          title: 'DAX and filter context',
          body: 'Sixteen explicit measures distinguish all inspections from inspections represented in selected finding detail. Findings per inspection uses the full applicable inspection denominator, while recognized-severity coverage deliberately removes severity selection. Severity-specific counts intersect filters with KEEPFILTERS. Counts return zero; ratios with no denominator return BLANK. Establishment and selected-inspection distinct counts are non-additive across overlapping groups.',
          evidenceIds: ['model-and-dax', 'validation-queries'],
        },
        {
          id: 'activity-page', kind: 'results', evidenceStatus: 'VERIFIED',
          title: 'Inspection Activity Overview',
          body: 'The opening page combines inspection and establishment counts, recorded findings, annual activity lines and a category table. Year and category slicers apply to this page; the default view covers the full accepted archive.',
          media: torontoOverview,
          evidenceIds: ['report-behavior'],
        },
        {
          id: 'findings-page', kind: 'results', evidenceStatus: 'VERIFIED',
          title: 'Food Safety Findings',
          body: 'The finding page adds a reported-severity slicer, severity bars and a scrollable table of original finding descriptions. Denominator notes explain why selecting severity changes finding counts without narrowing all recorded inspections. Tooltips and slicer clearing support exploration.',
          media: torontoFindings,
          evidenceIds: ['report-behavior', 'model-and-dax'],
        },
        {
          id: 'quality-page', kind: 'results', evidenceStatus: 'VERIFIED',
          title: 'Establishment Patterns & Data Quality',
          body: 'Category comparisons sit alongside ambiguous-date, unclassified-severity and no-recorded-finding counts. Four interpretation notes keep historical coverage, date assumptions, severity and identity limitations visible. Native page tabs provide navigation; slicers remain page-local.',
          media: torontoQuality,
          evidenceIds: ['report-behavior', 'source-and-preparation'],
        },
        {
          id: 'analytical-observations', kind: 'results', evidenceStatus: 'DOCUMENTED',
          title: 'Verified archive observations',
          body: 'Of 258,371 recorded inspection IDs, 107,215 have recorded findings: 41.50% of this archive population. The 244,470 finding entries have 94.62% recognized-severity coverage; Not Applicable entries remain unclassified. These describe recorded content, not a citywide compliance rate or comparable annual population coverage.',
          evidenceIds: ['project-overview', 'validation-queries'],
        },
        {
          id: 'validation', kind: 'scope', evidenceStatus: 'DOCUMENTED',
          title: 'Validation and reproducibility',
          body: 'Owner-executed Desktop results reconciled with independent references in 1,542 comparisons across 96 contexts, covering all 16 measures, six table counts and expected BLANK values. A separate clean copy passed independent data configuration, refresh, relationship checks, all three rendered pages and save/close/reopen; its six counts and 16 measures match the full-model references exactly.',
          bullets: [
            'Owner-executed Desktop checks and automated parsing/exported-result comparisons provide separate validation evidence in the published record.',
            'Cached-source command-line reproduction produced byte-identical outputs, and 19 synthetic tests passed. This was not a fresh archive download.',
            'Reproduction requires acquiring and preparing the official data outside Git, configuring pDataPath, refreshing Desktop and running the supplied DAX queries. Data and imported caches are not distributed.',
          ],
          evidenceIds: ['validation-record', 'reproduction', 'validation-queries'],
        },
        {
          id: 'limitations', kind: 'scope', evidenceStatus: 'DOCUMENTED',
          title: 'Known limitations and attribution',
          body: 'Historical population completeness and year-to-year comparability are unverified. No recorded finding does not establish regulatory compliance. Source establishment IDs do not prove ownership continuity, and the 2023 MDY and encoding interpretations remain documented assumptions. Current safety, inspection-time pass/closure rates, financial outcomes and actual business improvements are outside scope.',
          bullets: [
            'Exact report/visual schema availability and missing individual historical query timestamps remain disclosed validation limits; static compatibility checks are not exact-schema or engine validation.',
            'Contains information licensed under the Open Government Licence – Toronto. This is a portfolio project, not an official City service or endorsement. Dataset terms remain separate from software licensing.',
          ],
          evidenceIds: ['source-and-preparation', 'validation-record'],
        },
      ],
      resources: [
        { id: 'project-overview', label: 'Published project overview', url: `${torontoSource}/README.md` },
        { id: 'source-and-preparation', label: 'Source, parsing rules and attribution', url: `${torontoSource}/docs/data.md` },
        { id: 'strict-reader', label: 'File-specific historical CSV reader', url: `${torontoSource}/scripts/history_source.py` },
        { id: 'preparation-code', label: 'Deterministic preparation and reconciliation', url: `${torontoSource}/scripts/prepare_data.py` },
        { id: 'power-query-reader', label: 'Power Query parameter and strict CSV integration', url: `${torontoSource}/powerbi/FoodSafety.SemanticModel/definition/expressions.tmdl` },
        { id: 'model-and-dax', label: 'Table grains, relationships and exact DAX', url: `${torontoSource}/docs/model.md` },
        { id: 'report-behavior', label: 'Report pages and interaction behavior', url: `${torontoSource}/docs/report.md` },
        { id: 'validation-record', label: 'Desktop validation record and evidence limits', url: `${torontoSource}/docs/validation.md` },
        { id: 'reproduction', label: 'Acquisition, preparation and Desktop reproduction', url: `${torontoSource}/docs/reproduce.md` },
        { id: 'validation-queries', label: 'Reusable DAX queries and full-model references', url: `${torontoSource}/queries/validation/README.md` },
      ],
    },
  },
  {
    id: 1,
    slug: 'finmate',
    title: 'Finmate',
    category: 'Application development',
    cardSummary: 'Developed investment workflows and real-time expense notifications within an academic team personal finance application.',
    summary: 'A completed academic team project for tracking expenses, budgets, and investment records with a React frontend and a Node.js/Express API.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Chart.js', 'Socket.IO'],
    status: 'Completed',
    githubUrl: legacyProjects.find(({ id }) => id === 1).github,
    caseStudy: {
      executiveSummary: 'Finmate combines categorized expenses, budget summaries and investment records in a personal-finance dashboard. This completed academic team application connects a React frontend to an Express REST API and MongoDB persistence, with per-user Socket.IO notifications for expense changes.',
      sections: [
        {
          id: 'verified-contributions', kind: 'contributions', title: 'My verified contributions',
          body: 'Repository commits under my account record these contributions within the academic team project:',
          bullets: [
            'Investment frontend (2120f72): added React investment forms, table and summary components, and updated the investment page and REST API client.',
            'Investment backend (c19f4e2): added investment API routes and updated the Mongoose investment model and API mounting.',
            'Expense notifications (cb8e0a8): added authenticated Socket.IO user rooms, expense-change events and the expense-page listener/reload flow.',
          ],
          evidenceStatus: 'VERIFIED', evidenceIds: ['investment-frontend', 'investment-backend', 'expense-notifications'],
        },
        {
          id: 'dashboard-and-budget', kind: 'results', title: 'Dashboard and budget',
          body: 'The dashboard summarizes total expenses, subscriptions, category spending and investment cost basis. Remaining budget is the saved budget minus recorded expenses. Chart.js visualizations and category breakdowns help users review their recorded spending; the budget is saved in browser localStorage.',
          media: finmateDashboard,
        },
        {
          id: 'expense-management', kind: 'technicalImplementation', title: 'Expense management',
          body: 'Users can add, edit and delete expenses with a title, category, amount and date. The expense page combines these records with spending totals, a category breakdown and the saved budget.',
          media: finmateExpenseEntry,
        },
        {
          id: 'investment-records', kind: 'technicalImplementation', title: 'Investment records',
          body: 'Users can add, edit and delete holdings with a ticker, shares, purchase price, and optional current price and purchase date. Summary/table components calculate cost basis, portfolio value and profit/loss. Portfolio value and profit/loss use the prices entered by the user.',
          media: finmateInvestmentEntry,
        },
        {
          id: 'technical-architecture', kind: 'architecture', title: 'Technical architecture',
          body: 'The React frontend calls an Express REST API. MongoDB/Mongoose persists expense and investment records. Source code implements JWT authentication, bcrypt password hashing and user-scoped queries. React Router connects dashboard, expense, investment and account pages.',
          evidenceStatus: 'VERIFIED', evidenceIds: ['application-server'],
        },
        {
          id: 'expense-notifications', kind: 'results', title: 'Expense notifications and demonstration',
          body: 'Expense changes emit expense:changed events into authenticated, user-specific Socket.IO rooms. The expense-page listener reloads records after a change. The previously reviewed local walkthrough demonstrated login, account creation, expense/investment actions and expense updates across two open tabs.',
          evidenceStatus: 'VERIFIED', evidenceIds: ['expense-notifications', 'application-server'],
        },
        {
          id: 'scope-and-validation', kind: 'scope', title: 'Scope & Validation',
          body: 'Completed refers to the academic team application demonstrated in the previously reviewed walkthrough. Investment prices are entered manually, and budgets remain browser-local. Broader individual feature ownership still needs confirmation; the listed commits do not establish ownership of account authentication or original expense CRUD. Public deployment and production security hardening require separate validation. The approved screenshots show an empty dashboard and blank forms, not financial outcomes.',
        },
      ],
      resources: [
        {
          id: 'investment-frontend', label: 'Investment frontend contribution',
          url: 'https://github.com/AbidsTent/finmate/commit/2120f72a7f4526da9b6a05b660f2ac01547bf5ad',
        },
        {
          id: 'investment-backend', label: 'Investment backend contribution',
          url: 'https://github.com/AbidsTent/finmate/commit/c19f4e2aa004ccde2d0c67a70c0a251f3b339afd',
        },
        {
          id: 'expense-notifications', label: 'Expense notification contribution',
          url: 'https://github.com/AbidsTent/finmate/commit/cb8e0a8ea9a82af503548634767901d45a607713',
        },
        {
          id: 'application-server', label: 'Express API and Socket.IO server',
          url: 'https://github.com/AbidsTent/finmate/blob/88b211dd12b3ca28f20bed3e8f0baebc3065ff39/backend/server.js',
        },
      ],
    },
  },
  ...archivedProjects,
  {
    id: 5,
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    category: 'Web development',
    summary: 'A personal portfolio built with React and Vite to present projects, skills, and contact information.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    status: 'In progress',
    githubUrl: 'https://github.com/AbidsTent/Portfolio-Website',
    listed: false,
  },
];

export const projects = records.map(project => ({
  stack: [],
  githubUrl: null,
  demoUrl: null,
  ...project,
}));

export const featuredProjects = projects.filter(project => project.listed !== false && project.featured);
export const additionalProjects = projects.filter(project => project.listed !== false && !project.featured);
