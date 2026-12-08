import type {
  CertificationItem,
  CredibilityStat,
  FeaturedProject,
  GitHubRepo,
  ImpactHighlight,
  NavItem,
  PastExperienceItem,
  PipelineStage,
  ProfileFact,
  SkillGroup,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  brand: 'ATTULAYA.SINGH',
  statusText: 'Data Engineer @ ACT Fibernet',
  name: 'Attulaya Kumar Singh',
  shortName: 'Attulaya Singh',
  role: 'Data Engineer / Analytics Engineer',
  organization: 'ACT Fibernet',
  location: 'Bengaluru, India',
  email: 'attulaya@gmail.com',
  githubUrl: 'https://github.com/Attulaya',
  linkedinUrl: 'https://www.linkedin.com/in/attulaya-singh/',
  resumePdfPath: '/assets/Attulaya_Kumar_Singh_Resume.pdf',
  resumeFileName: 'Attulaya_Kumar_Singh_Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  eyebrow: 'DATA ENGINEERING · ANALYTICS ENGINEERING · DATA GOVERNANCE',
  roleBadge: 'Data Engineer / Analytics Engineer @ ACT Fibernet · Bengaluru, India',
  headlinePrefix: 'Turning raw data into',
  headlineHighlight: 'governed, intelligent decisions.',
  bio: "I'm Attulaya Kumar Singh, a Data Engineer and Analytics Engineer at ACT Fibernet. I build scalable PySpark pipelines, establish OpenMetadata data governance, and deliver analytical systems that convert complex operational datasets into measurable business impact.",
  consoleFile: 'data_ecosystem_dag.py',
  consoleStatus: '6 STAGES · INTERACTIVE',
  metrics: [
    { label: 'ASSETS GOVERNED', value: '7,000+', highlight: false },
    { label: 'CHURN OFFSET', value: '-15.0%', highlight: true },
  ],
} as const;

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'source-systems',
    step: '01',
    label: 'Source Systems',
    shortLabel: 'Sources',
    layer: 'INGESTION LAYER',
    summary:
      'Extracts structured operational records, internal ticketing logs, and transactional feeds into standardized staging zones.',
    tools: ['SQL', 'Python', 'MySQL', 'PostgreSQL', 'MSSQL'],
    codeTitle: 'extract_sources.py',
    codeLang: 'PYTHON',
    codeSnippet: [
      'sources = ["ticketing_db", "subscriber_ops", "billing_oltp"]',
      'extract_incremental(sources, watermark="updated_at")',
    ],
  },
  {
    id: 'etl',
    step: '02',
    label: 'ETL',
    shortLabel: 'ETL',
    layer: 'ORCHESTRATION & MIGRATION',
    summary:
      'Orchestrates scheduled workflows and replaces legacy HTrunk processes with modular, maintainable ETL / ELT pipelines.',
    tools: ['Apache Airflow', 'ETL / ELT', 'Python'],
    codeTitle: 'dag_ticketing_etl.py',
    codeLang: 'AIRFLOW',
    codeSnippet: [
      'with DAG("act_ticketing_etl", schedule="@hourly") as dag:',
      '    ingest >> normalize_schema >> trigger_spark_job',
    ],
  },
  {
    id: 'pyspark',
    step: '03',
    label: 'PySpark',
    shortLabel: 'PySpark',
    layer: 'DISTRIBUTED TRANSFORM',
    summary:
      'Executes scalable distributed transformations, joins, and feature engineering to prepare reliable datasets for analytics and ML.',
    tools: ['PySpark', 'Python', 'Data Modeling'],
    codeTitle: 'transform_features.py',
    codeLang: 'PYSPARK',
    codeSnippet: [
      'df_curated = (raw_df.filter(col("status").isNotNull())',
      '    .withColumn("resolution_hrs", round(col("delta_sec") / 3600, 2)))',
    ],
  },
  {
    id: 'data-quality',
    step: '04',
    label: 'Data Quality',
    shortLabel: 'Quality',
    layer: 'GOVERNANCE & LINEAGE',
    summary:
      'Catalogues 7,000+ data assets in OpenMetadata, enforces schema and quality checks, and maintains end-to-end table lineage.',
    tools: ['OpenMetadata', 'Data Quality', 'Data Governance', 'Data Lineage'],
    codeTitle: 'governance_catalog.sql',
    codeLang: 'SQL',
    codeSnippet: [
      'SELECT asset_id, lineage_status, quality_score',
      "FROM openmetadata.catalog WHERE owner = 'analytics_eng';",
    ],
  },
  {
    id: 'data-warehouse',
    step: '05',
    label: 'Data Warehouse',
    shortLabel: 'Warehouse',
    layer: 'CURATED STORAGE',
    summary:
      'Models clean, query-optimized analytical tables across cloud and relational warehouses for downstream BI and modeling.',
    tools: ['BigQuery', 'PostgreSQL', 'MSSQL', 'Data Modeling'],
    codeTitle: 'dim_subscriber_health.sql',
    codeLang: 'SQL',
    codeSnippet: [
      'CREATE OR REPLACE TABLE dw.mart_regional_retention AS',
      'SELECT region_id, COUNT(DISTINCT account_id) AS active_base FROM curated_ops;',
    ],
  },
  {
    id: 'analytics',
    step: '06',
    label: 'Analytics',
    shortLabel: 'Analytics',
    layer: 'BI & PREDICTIVE ML',
    summary:
      'Powers executive BI dashboards and CatBoost forecasting pipelines, helping offset localized churn by 15% and speed ticket resolution by 30%.',
    tools: ['Power BI', 'Apache Superset', 'Tableau', 'CatBoost'],
    codeTitle: 'churn_forecast.py',
    codeLang: 'CATBOOST',
    codeSnippet: [
      'preds = catboost_model.predict_proba(warehouse_features)[:, 1]',
      'publish_bi_mart(preds, targets=["Superset", "Power BI"])',
    ],
  },
];

export const CREDIBILITY_STATS: CredibilityStat[] = [
  { value: '7,000+', label: 'Data Assets Catalogued', accent: true },
  { value: '400K+', label: 'Transactions Analysed', accent: false },
  { value: '30%', label: 'Faster Ticket Resolution', accent: false },
  { value: '99.5% AUC', label: 'Video Anomaly Detection', accent: true },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm a Data Engineer with a background in Information Science and Engineering, passionate about building scalable data solutions and making data more accessible, reliable, and useful.",
  'My work spans data engineering, ETL/ELT development, data governance, analytics, and machine learning.',
  'Currently at ACT Fibernet, I work on enterprise data pipelines, metadata management, and analytical systems that support business decision-making.',
  'I enjoy solving engineering challenges, exploring emerging technologies, and transforming complex datasets into meaningful insights.',
];

export const PROFILE_FACTS: ProfileFact[] = [
  { label: 'ROLE', value: 'Data Engineer / Analytics Engineer' },
  { label: 'ORGANIZATION', value: 'ACT Fibernet' },
  { label: 'LOCATION', value: 'Bengaluru, India' },
  { label: 'EDUCATION', value: 'NITTE Meenakshi Institute of Technology' },
  { label: 'DEGREE', value: 'B.E. – Information Science & Engineering' },
  { label: 'GRADUATION', value: '2025', tabular: true },
  { label: 'CGPA', value: '9.13 / 10', highlight: true, tabular: true },
];

export const CURRENTLY_EXPLORING: string[] = [
  'Data Platform Engineering',
  'Data Governance',
  'Cloud Data Warehousing',
  'AI-Ready Data Infrastructure',
];

export const CURRENT_EXPERIENCE = {
  company: 'ACT Fibernet',
  badge: 'CURRENT ROLE',
  role: 'Data Engineer / Analytics Engineer',
  location: 'Bengaluru, India',
  architectureFlow: [
    'HTrunk Legacy',
    'PySpark Migration',
    'OpenMetadata (7,000+ Assets)',
    'Ticketing Automation & CatBoost ML',
  ],
  highlights: [
    {
      title: 'ETL Pipeline Migration',
      icon: 'zap',
      description:
        'Migrated legacy HTrunk-based pipelines to PySpark, improving data processing scalability and downstream model readiness.',
      tags: ['PySpark', 'HTrunk', 'ETL / ELT'],
    },
    {
      title: 'Data Governance & Metadata',
      badge: '7,000+ ASSETS',
      description:
        'Implemented OpenMetadata to establish data governance and lineage foundations, cataloguing more than 7,000 data assets.',
      tags: ['OpenMetadata', 'Data Lineage', 'Data Governance'],
    },
    {
      title: 'Ticketing Automation',
      badge: '-30% TIME',
      description:
        'Engineered automated data pipelines for internal ticketing systems, contributing to a 30% reduction in average ticket resolution time.',
      tags: ['Python', 'SQL', 'Automation'],
    },
    {
      title: 'Predictive Analytics',
      badge: '-15% CHURN',
      description:
        'Developed an end-to-end Python and PySpark pipeline for a CatBoost forecasting model, helping regional acquisition strategies offset localized churn by 15%.',
      tags: ['Python', 'PySpark', 'CatBoost'],
    },
  ] satisfies ImpactHighlight[],
};

export const PAST_EXPERIENCES: PastExperienceItem[] = [
  {
    company: 'Habuild Healthtech',
    role: 'Data Analyst Intern',
    period: 'DEC 2024 – FEB 2025',
    highlights: [
      'Analysed diabetes and PCOD datasets to identify risk patterns.',
      'Improved engagement by 20%.',
      'Applied NLP techniques across 500+ user feedback entries.',
      'Delivered 10+ data summaries and interactive visualizations.',
    ],
  },
  {
    company: 'sa.global',
    role: 'Data Analyst Intern',
    period: 'SEP 2023 – DEC 2023',
    highlights: [
      'Executed web scraping and market analysis across ERP and LCAP sectors.',
      'Processed 10,000+ data points and conducted SWOT analyses.',
      'Collaborated with a 15-member cross-functional team.',
      'Contributed to recommendations associated with a projected 2% Q4 revenue increase.',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'video-anomaly-detection',
    category: 'MACHINE LEARNING / COMPUTER VISION',
    title: 'Video Anomaly Detection',
    description:
      'Developed a GAN-based video anomaly detection system using a Generator-Destroyer architecture and Gaussian filtering to identify anomalous events in surveillance footage.',
    architecture: [
      'Surveillance Frames',
      'Generator-Destroyer GAN',
      'Gaussian Filtering',
      'Frame Anomaly Score',
    ],
    image: '/images/video-anomaly-detection.webp',
    imageWidth: 1344,
    imageHeight: 756,
    imageAlt:
      'Surveillance video frame showing GAN-based anomaly detection bounding boxes and thermal heatmap',
    outcomesHeading: 'MEASURED RESULTS',
    outcomes: [
      [{ text: '99.5% AUC', highlight: true }, { text: ' on UCSD Ped2' }],
      [{ text: '90.5% AUC', highlight: true }, { text: ' on Avenue dataset' }],
      [
        { text: 'Estimated ' },
        { text: '40% reduction', highlight: true },
        { text: ' in manual review time, simulated on test footage' },
      ],
    ],
    techStack: ['Python', 'TensorFlow', 'GAN', 'OpenCV', 'Deep Learning'],
    ctaUrl: 'https://ieeexplore.ieee.org/document/11070558',
    ctaLabel: 'Read IEEE Research Paper',
    ctaIcon: 'paper',
  },
  {
    id: 'customer-segmentation-system',
    category: 'DATA SCIENCE / ANALYTICS',
    title: 'Customer Segmentation System',
    description:
      'Built an end-to-end customer segmentation pipeline using more than 400K retail transactions.',
    architecture: [
      '400K+ Transactions',
      'RFM + NLTK Keywords',
      'K-Means (k=11)',
      '4,372 Customer Segments',
    ],
    image: '/images/customer-segmentation.webp',
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt:
      'Customer Segmentation K-Means clustering plot showing 11 behavioural clusters across retail features',
    outcomesHeading: 'KEY ACHIEVEMENTS',
    outcomes: [
      [{ text: 'Engineered RFM-style customer features' }],
      [{ text: 'Used NLP keyword extraction to discover five product categories' }],
      [
        { text: 'Segmented ' },
        { text: '4,372 customers', highlight: true },
        { text: ' into ' },
        { text: '11 behavioural clusters', highlight: true },
      ],
      [{ text: 'Enabled data-driven customer retention strategies' }],
    ],
    techStack: ['Python', 'K-Means', 'NLTK', 'Scikit-learn', 'Pandas'],
    ctaUrl: 'https://github.com/Attulaya',
    ctaLabel: 'Explore GitHub Profile',
    ctaIcon: 'code',
  },
];

export const PUBLIC_REPOSITORIES: GitHubRepo[] = [
  {
    name: 'DATA_ANALYSIS_PORTFOLIO',
    url: 'https://github.com/Attulaya/DATA_ANALYSIS_PORTFOLIO',
    language: 'SQL / Analytics',
    stars: 1,
    description:
      'Analytical case studies covering Instagram User Analytics, Hiring Process Analytics, IMDB Analysis, Operation Analytics, and Bank Loan Risk.',
  },
  {
    name: 'Traffic-sign-recognition',
    url: 'https://github.com/Attulaya/Traffic-sign-recognition',
    language: 'Jupyter Notebook',
    description:
      'Computer vision and Convolutional Neural Network (CNN) model trained to classify 43 distinct traffic sign classes.',
  },
  {
    name: 'EDA_Project_youtube',
    url: 'https://github.com/Attulaya/EDA_Project_youtube',
    language: 'R Markdown',
    description:
      'Exploratory data analysis workflow and statistical reporting compiled from YouTube dataset metrics.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'terminal',
    skills: ['Python', 'SQL', 'C++'],
  },
  {
    id: 'data-engineering',
    title: 'Data Engineering',
    icon: 'account_tree',
    skills: [
      'PySpark',
      'ETL / ELT',
      'Data Modeling',
      'Data Quality',
      'Data Governance',
      'Data Lineage',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'database',
    skills: ['BigQuery', 'MySQL', 'PostgreSQL', 'MSSQL'],
  },
  {
    id: 'bi-analytics',
    title: 'BI & Analytics',
    icon: 'bar_chart',
    skills: ['Power BI', 'Tableau', 'Apache Superset', 'Excel', 'Pandas', 'NumPy'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: 'neurology',
    skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'NLP', 'CatBoost'],
  },
  {
    id: 'platforms',
    title: 'Platforms',
    icon: 'deployed_code',
    skills: ['OpenMetadata', 'Apache Airflow', 'Git'],
  },
];

export const EDUCATION_INFO = {
  eyebrow: 'EDUCATION',
  period: '2021–2025',
  institution: 'NITTE Meenakshi Institute of Technology',
  degree: 'B.E. – Information Science & Engineering',
  gpaLabel: 'CUMULATIVE GPA',
  gpaValue: '9.13 / 10',
} as const;

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Google Advanced Data Analytics', issuer: 'GOOGLE' },
  { title: 'Apache Superset Masterclass: Build Modern BI Dashboards', issuer: '2025' },
  { title: 'ELEVATE Leadership Certification', issuer: 'DALE CARNEGIE · 2025' },
  { title: 'AWS Academy Graduate – Machine Learning for NLP', issuer: 'AWS ACADEMY' },
];
