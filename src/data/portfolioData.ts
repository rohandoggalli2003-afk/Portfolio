import type {
  EducationItem,
  ProfileInfo,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

/**
 * Centralized portfolio data configuration.
 * Update personal details, links, and education here.
 */
export const PROFILE: ProfileInfo = {
  name: 'Rohan Doggalli',
  firstName: 'Rohan',
  initials: 'RD',
  headline: 'M.Eng in Big Data Analytics',
  roleBadge: 'Available for ML & Data Engineering Roles',
  location: 'Bengaluru / Remote',
  introduction:
    'Big Data Analytics  student engineering low-latency streaming pipelines, explainable ML systems, and production RAG architectures built for scale and reliability.',
  aboutParagraphs: [
    'I bridge distributed data engineering and applied machine learning—designing end-to-end systems that take raw event streams from ingestion through feature engineering, model training, explainability, and containerized API serving.',
    'My work focuses on building observable, fault-tolerant pipelines with Apache Spark, Kafka, and Delta Lake alongside high-precision inference services powered by XGBoost, MLflow, FAISS, and FastAPI.',
  ],
  aboutHighlights: [
    {
      label: 'Primary Focus',
      value: 'ML Systems & Lakehouse',
      detail: 'Streaming ETL, feature pipelines, and reproducible training',
    },
    {
      label: 'Core Stack',
      value: 'Spark · Kafka · FastAPI',
      detail: 'Distributed compute paired with low-latency serving',
    },
    {
      label: 'Applied AI',
      value: 'XGBoost · RAG · FAISS',
      detail: 'Tabular explainability and semantic retrieval workflows',
    },
  ],
  engineeringPrinciples: [
    {
      title: 'Production-First Modeling',
      description:
        'Every model is paired with MLflow tracking, schema validation, and Dockerized FastAPI serving rather than living only in notebooks.',
    },
    {
      title: 'Explainability & Trust',
      description:
        'Critical predictions—from fraud scoring to predictive maintenance—surface clear feature attributions and audit trails.',
    },
    {
      title: 'Lakehouse Discipline',
      description:
        'Medallion Delta Lake architectures ensure ACID reliability, time-travel reproducibility, and clean separation of batch and streaming.',
    },
  ],
  contact: {
    email: 'rohandoggalli6@gmail.com',
    github: 'https://github.com/rohandoggalli2003-afk',
    githubHandle: 'github.com/rohandoggalli2003-afk',
    linkedin: 'https://www.linkedin.com/in/rohan-doggalli-021440271',
    linkedinHandle: 'linkedin.com/in/rohan-doggalli',
  },
  resumeFileName: 'Rohan_ML_BigData_Resume.pdf',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages & Querying',
    subtitle: 'Analytical foundations & data modeling',
    accent: 'blue',
    skills: [
      {
        name: 'Python',
        level: 'Core',
        context: 'Async services, vectorized data processing, and ML pipelines',
      },
      {
        name: 'SQL',
        level: 'Core',
        context: 'Window functions, query optimization, and analytical warehouse modeling',
      },
    ],
  },
  {
    id: 'big-data',
    title: 'Big Data & Streaming',
    subtitle: 'Distributed compute & lakehouse storage',
    accent: 'cyan',
    skills: [
      {
        name: 'Apache Spark',
        level: 'Production',
        context: 'Distributed batch & structured streaming job tuning',
      },
      {
        name: 'PySpark',
        level: 'Production',
        context: 'Large-scale feature transforms, partitioning, and UDF optimization',
      },
      {
        name: 'Kafka',
        level: 'Production',
        context: 'Real-time telemetry ingestion, topic partitioning, and stream consumers',
      },
      {
        name: 'Delta Lake',
        level: 'Production',
        context: 'ACID medallion tables (Bronze/Silver/Gold) and schema evolution',
      },
    ],
  },
  {
    id: 'ml-mlops',
    title: 'Machine Learning & MLOps',
    subtitle: 'Modeling, experimentation & lifecycle',
    accent: 'emerald',
    skills: [
      {
        name: 'Machine Learning',
        level: 'Core',
        context: 'Supervised learning, anomaly detection, and imbalanced evaluation',
      },
      {
        name: 'XGBoost',
        level: 'Production',
        context: 'Gradient-boosted tabular modeling with SHAP interpretability',
      },
      {
        name: 'MLflow',
        level: 'Production',
        context: 'Experiment tracking, artifact logging, and model registry versioning',
      },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & Retrieval',
    subtitle: 'Semantic search & language systems',
    accent: 'indigo',
    skills: [
      {
        name: 'LLMs',
        level: 'Applied',
        context: 'Prompt orchestration, structured extraction, and grounded reasoning',
      },
      {
        name: 'RAG',
        level: 'Applied',
        context: 'Chunking pipelines, context ranking, and citation-grounded generation',
      },
      {
        name: 'FAISS',
        level: 'Applied',
        context: 'Dense vector indexing and sub-millisecond similarity retrieval',
      },
    ],
  },
  {
    id: 'serving',
    title: 'Serving, UI & Containers',
    subtitle: 'APIs, interactive tools & deployment',
    accent: 'amber',
    skills: [
      {
        name: 'FastAPI',
        level: 'Production',
        context: 'Typed REST inference endpoints with Pydantic validation',
      },
      {
        name: 'Streamlit',
        level: 'Production',
        context: 'Operational ML dashboards and explainability workbenches',
      },
      {
        name: 'Docker',
        level: 'Production',
        context: 'Multi-service containerization for reproducible local and cloud runs',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'connected-vehicle-maintenance',
    title: 'AI-Powered Connected Vehicle Predictive Maintenance Platform',
    category: 'Streaming ML & Lakehouse',
    featuredLabel: 'Flagship Architecture',
    tagline:
      'End-to-end vehicle telemetry lakehouse and predictive failure platform detecting engine degradation before breakdown.',
    description:
      'Built a real-time telematics pipeline ingesting high-frequency sensor streams (RPM, thermal load, oil pressure, vibration) through Kafka into Spark Structured Streaming and Delta Lake medallion tables. Trained XGBoost failure and Remaining Useful Life (RUL) models tracked via MLflow, served through FastAPI, and visualized in a fleet operations dashboard.',
    impactMetric: 'Medallion Lakehouse · Sub-second Scoring',
    techStack: [
      'Python',
      'Kafka',
      'Apache Spark',
      'PySpark',
      'Delta Lake',
      'XGBoost',
      'MLflow',
      'FastAPI',
      'Streamlit',
      'Docker',
    ],
    githubUrl: 'https://github.com/rohandoggalli2003-afk/AI-Powered-Connected-Vehicle-Predictive-Maintenance-Platform-with-RAG-Assistant',
    accentGradient: 'from-blue-500/20 via-cyan-500/10 to-transparent',
    architectureHighlights: [
      'Kafka producer/consumer layer partitions live OBD-II sensor streams across vehicle fleet IDs with checkpointed fault recovery.',
      'PySpark Structured Streaming cleanses anomalies into Delta Lake Bronze → Silver → Gold feature tables with rolling window aggregations.',
      'XGBoost classifier & RUL regressor versioned in MLflow Model Registry with automated drift and PR-AUC validation gates.',
      'Containerized FastAPI inference service and Streamlit fleet health console orchestrated via Docker Compose.',
    ],
    pipelineFlow: [
      { stage: '01 · Ingest', component: 'Telemetry Stream', tech: 'Kafka Topics' },
      { stage: '02 · Process', component: 'Windowed ETL', tech: 'PySpark + Delta Lake' },
      { stage: '03 · Model', component: 'Failure & RUL', tech: 'XGBoost + MLflow' },
      { stage: '04 · Serve', component: 'Alerts & Ops UI', tech: 'FastAPI + Streamlit' },
    ],
  },
  {
    id: 'explainable-fraud-detection',
    title: 'Explainable Credit Card Fraud Detection System',
    category: 'Explainable ML & Risk API',
    featuredLabel: 'XAI & Low-Latency Scoring',
    tagline:
      'High-precision fraud detection engine combining gradient boosting with real-time SHAP reason codes for compliance teams.',
    description:
      'Engineered an imbalanced-classification pipeline addressing extreme class skew (<0.2% fraud) using cost-sensitive XGBoost training, velocity/aggregation SQL features, and MLflow experiment tracking. Exposes a FastAPI scoring API returning both risk probabilities and human-readable SHAP feature attributions in an analyst workbench.',
    impactMetric: 'Real-time SHAP Attributions · Audit-Ready',
    techStack: [
      'Python',
      'SQL',
      'Machine Learning',
      'XGBoost',
      'MLflow',
      'FastAPI',
      'Streamlit',
      'Docker',
    ],
    githubUrl: 'https://github.com/rohandoggalli2003-afk/Explainable-credit-card-fraud-detection',
    accentGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    architectureHighlights: [
      'SQL-driven behavioral feature engineering computing rolling cardholder spend velocity, merchant entropy, and geo-time deltas.',
      'Stratified cross-validation and precision-recall threshold tuning optimized for minimizing false-positive friction.',
      'Per-transaction TreeSHAP explainer surfaces top risk drivers alongside calibrated fraud probability scores.',
      'MLflow tracks hyperparameters, threshold curves, and serialized artifacts consumed directly by the Dockerized FastAPI service.',
    ],
    pipelineFlow: [
      { stage: '01 · Features', component: 'Velocity Aggregates', tech: 'Python + SQL' },
      { stage: '02 · Train', component: 'Cost-Sensitive GBDT', tech: 'XGBoost + MLflow' },
      { stage: '03 · Explain', component: 'Reason Codes', tech: 'SHAP Attribution' },
      { stage: '04 · Review', component: 'Analyst Workbench', tech: 'FastAPI + Streamlit' },
    ],
  },
  {
    id: 'ai-resume-job-matching',
    title: 'AI Resume Intelligence & Job Matching System',
    category: 'Applied LLMs & Vector Search',
    featuredLabel: 'RAG & Semantic Retrieval',
    tagline:
      'Semantic talent-matching engine combining dense FAISS vector search with LLM-powered skill gap analysis.',
    description:
      'Designed an intelligent recruitment assistant that parses unstructured resumes and job descriptions into normalized competency schemas, indexes embeddings in FAISS for fast semantic candidate-role retrieval, and runs grounded RAG prompts to generate transparent fit scores, missing skill diagnostics, and tailored interview pointers.',
    impactMetric: 'Hybrid Dense Retrieval · Grounded Scoring',
    techStack: [
      'Python',
      'LLMs',
      'RAG',
      'FAISS',
      'Machine Learning',
      'FastAPI',
      'Streamlit',
      'Docker',
    ],
    githubUrl: 'https://github.com/rohandoggalli2003-afk/AI-Powered-Resume-Intelligence-System',
    accentGradient: 'from-indigo-500/20 via-violet-500/10 to-transparent',
    architectureHighlights: [
      'Section-aware document chunking and structured skill taxonomy extraction across resumes and multi-role job specs.',
      'FAISS flat/IVF vector index enables sub-second top-K semantic retrieval over dense sentence embeddings.',
      'RAG evaluation layer grounds LLM match rationales strictly in retrieved evidence snippets to curb hallucinations.',
      'REST API built with FastAPI and interactive side-by-side comparison UI in Streamlit, packaged in Docker.',
    ],
    pipelineFlow: [
      { stage: '01 · Parse', component: 'Document Chunking', tech: 'Python + NLP' },
      { stage: '02 · Index', component: 'Dense Embeddings', tech: 'FAISS Vector Store' },
      { stage: '03 · Reason', component: 'Evidence-Grounded Fit', tech: 'RAG + LLMs' },
      { stage: '04 · Deliver', component: 'Match Explorer', tech: 'FastAPI + Streamlit' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'ms-big-data',
    degree: 'Master of Science (M.Sc.)',
    field: 'Big Data Analytics & Machine Learning',
    institution: 'Manipal School of Information Sciences, MAHE',
    location: 'Manipal, India',
    period: '2026 – 2028',
    gpa: '8.24 / 10.0 CGPA',
  },
  {
    id: 'bs-cs',
    degree: 'Bachelor of Engineering',
    field: 'Computer Science & Engineering',
    institution: 'KLE Technological University',
    location: 'Hubli, India',
    period: '2022 – 2026',
    gpa: '7.86 / 10.0 CGPA',
  },
  {
    id: 'puc-12th',
    degree: 'Pre-University (Class XII)',
    field: 'Karnataka PUC Board',
    institution: 'Sir M V PU College',
    location: 'Davangere, India',
    period: '2019 – 2021',
    gpa: '83.33%',
  },
  {
    id: 'sslc-10th',
    degree: 'Secondary School (Class X)',
    field: 'Karnataka Secondary Education Examination Board',
    institution: 'S T J JR College, Anubhava Mantapa',
    location: 'Davangere, India',
    period: '2019',
    gpa: '94.4%',
  },
];
