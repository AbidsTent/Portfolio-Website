export const skillGroups = [
  { name: 'Languages', skills: ['SQL', 'Python', 'JavaScript'] },
  { name: 'Databases', skills: ['SQL Server', 'PostgreSQL', 'MongoDB'] },
  { name: 'Business Intelligence', skills: ['Power BI', 'DAX', 'Excel'] },
  {
    name: 'Data Engineering',
    skills: ['ETL/ELT', 'Data Warehousing', 'Dimensional Modeling', 'PySpark', 'Spark SQL', 'Apache Airflow'],
  },
  { name: 'Cloud & Analytics Tools', skills: ['Databricks', 'dbt', 'Azure Data Factory', 'Microsoft Fabric'] },
  { name: 'Development & CI/CD', skills: ['Git', 'GitHub', 'React', 'Node.js', 'GitHub Actions'] },
];

// Qualifications follow docs/CONTENT_VERIFICATION.md and the completed courses.
// GitHub Actions also has implementation evidence in this site's deployment workflow.
export const skillQualifications = {
  PostgreSQL: 'Foundations',
  'ETL/ELT': 'ELT foundations',
  'Spark SQL': 'Foundations',
  'Apache Airflow': 'Coursework',
  dbt: 'Coursework',
  'Azure Data Factory': 'Coursework',
  'Microsoft Fabric': 'Coursework',
};

// Links identify inspected implementations, not proficiency levels or run results.
// Keep coursework/foundations qualifications and the original skill groups intact.
export const skillEvidence = {
  SQL: 'sql-server-data-warehouse',
  Python: 'urban-mobility-data-platform',
  JavaScript: 'finmate',
  'SQL Server': 'sql-server-data-warehouse',
  MongoDB: 'finmate',
  'Power BI': 'ecommerce-power-bi-analytics',
  'Data Warehousing': 'sql-server-data-warehouse',
  'Dimensional Modeling': 'sql-server-data-warehouse',
  PySpark: 'urban-mobility-data-platform',
  Databricks: 'urban-mobility-data-platform',
  React: 'finmate',
  'Node.js': 'finmate',
};
