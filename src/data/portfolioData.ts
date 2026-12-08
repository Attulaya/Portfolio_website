import type {
  CertificationItem,
  CredibilityStat,
  FeaturedProject,
  GitHubRepo,
  ImpactHighlight,
  NavItem,
  PastExperienceItem,
  ProfileFact,
  SkillGroup,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  brand: 'ATTULAYA.SINGH',
  statusText: 'Building with data',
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
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  eyebrow: 'DATA ENGINEER · ANALYTICS ENGINEER · BENGALURU, INDIA',
  headlinePrefix: 'Turning raw data into',
  headlineHighlight: 'intelligent decisions.',
  bio: "I'm Attulaya Singh, a Data Engineer working at ACT Fibernet. I build scalable data pipelines, develop analytical solutions, and create reliable data ecosystems that turn complex data into meaningful business outcomes.",
  consoleFile: 'data_ecosystem_dag.py',
  consoleStatus: 'ACTIVE · 99.8% SLA',
  metrics: [
    { label: 'ASSETS INDEXED', value: '7,000+', highlight: false },
    { label: 'CHURN OFFSET', value: '-15.0%', highlight: true },
  ],
} as const;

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
  highlights: [
    {
      title: 'ETL Pipeline Migration',
      icon: 'zap',
      description:
        'Migrated legacy HTrunk-based pipelines to PySpark, improving data processing scalability and downstream model readiness.',
    },
    {
      title: 'Data Governance & Metadata',
      badge: '7,000+ ASSETS',
      description:
        'Implemented OpenMetadata to establish data governance and lineage foundations, cataloguing more than 7,000 data assets.',
    },
    {
      title: 'Ticketing Automation',
      badge: '-30% TIME',
      description:
        'Engineered automated data pipelines for internal ticketing systems, contributing to a 30% reduction in average ticket resolution time.',
    },
    {
      title: 'Predictive Analytics',
      badge: '-15% CHURN',
      description:
        'Developed an end-to-end Python and PySpark pipeline for a CatBoost forecasting model, helping regional acquisition strategies offset localized churn by 15%.',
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
    image: '/images/video-anomaly-detection.jpg',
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
    githubUrl: 'https://github.com/Attulaya',
    ctaLabel: 'View on GitHub',
  },
  {
    id: 'customer-segmentation-system',
    category: 'DATA SCIENCE / ANALYTICS',
    title: 'Customer Segmentation System',
    description:
      'Built an end-to-end customer segmentation pipeline using more than 400K retail transactions.',
    image: '/images/customer-segmentation.png',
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
    githubUrl: 'https://github.com/Attulaya',
    ctaLabel: 'View on GitHub',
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
  {
    name: 'SQL_Portfolio',
    url: 'https://github.com/Attulaya/SQL_Portfolio',
    language: 'SQL',
    description:
      'Structured SQL data exploration scripts and aggregation queries analyzing COVID-19 datasets.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming & Querying',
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
      'OpenMetadata',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Warehousing',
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
    id: 'ml-ai',
    title: 'Machine Learning & AI',
    icon: 'neurology',
    skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'NLP', 'CatBoost'],
  },
  {
    id: 'platforms-tools',
    title: 'Platforms & Tools',
    icon: 'deployed_code',
    skills: ['Apache Airflow', 'Git', 'OpenMetadata'],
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
