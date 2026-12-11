export interface ResumeEducation {
  institution: string;
  location: string;
  degree: string;
  period: string;
}

export interface ResumeSkillGroup {
  category: string;
  items: string;
}

export interface ResumeProject {
  title: string;
  githubUrl: string;
  period: string;
  subtitle: string;
  bullets: string[];
}

export interface ResumePublication {
  title: string;
  doiUrl: string;
  date: string;
  venue: string;
  bullets: string[];
}

export interface ResumeAchievement {
  title: string;
  detail: string;
}

export const RESUME_DATA = {
  fileName: 'Rohan_Doggalli_Resume.pdf',
  heading: {
    name: 'Rohan Doggalli',
    mobile: '+91 7892969679',
    email: 'rohandoggalli6@gmail.com',
    portfolioLabel: 'Portfolio-rohandoggalli',
    portfolioUrl: 'https://darshanvv26.github.io/Personal-Portfolio-Website/',
    githubLabel: 'github.com/rohandoggalli2003-afk',
    githubUrl: 'https://github.com/rohandoggalli2003-afk',
    linkedinLabel: 'linkedin.com/in/rohan-doggalli',
    linkedinUrl: 'https://www.linkedin.com/in/rohan-doggalli-021440271',
  },
  education: [
    {
      institution: 'Manipal School of Information Sciences, MAHE',
      location: 'Manipal, India',
      degree: 'Master of Engineering in Big Data Analytics (CGPA: 8.24)',
      period: 'July 2026 – Present',
    },
    {
      institution: 'KLE Technological University',
      location: 'Hubballi, India',
      degree: 'Bachelor of Engineering in Computer Science (CGPA: 7.86)',
      period: 'Nov 2022 – May 2026',
    },
  ] as ResumeEducation[],
  skills: [
    {
      category: 'Languages',
      items: 'Python, SQL',
    },
    {
      category: 'Machine Learning / Deep Learning',
      items: 'Scikit-learn, XGBoost, PyTorch, ResNet-18 (CNN), SMOTE, Optuna, SHAP, MLflow',
    },
    {
      category: 'GenAI / NLP',
      items: 'RAG, FAISS, Sentence Transformers, Groq LLM API, Semantic Similarity',
    },
    {
      category: 'Data Engineering',
      items: 'PySpark, Apache Kafka, Delta Lake, Medallion Architecture (Bronze–Silver–Gold)',
    },
    {
      category: 'Data Analysis & Deployment Tools',
      items: 'MySQL, Pandas, NumPy, Matplotlib, FastAPI, Streamlit, Docker, Git',
    },
  ] as ResumeSkillGroup[],
  projects: [
    {
      title: 'AI-Powered Connected Vehicle Predictive Maintenance Platform',
      githubUrl:
        'https://github.com/rohandoggalli2003-afk/AI-Powered-Connected-Vehicle-Predictive-Maintenance-Platform-with-RAG-Assistant',
      period: 'Aug 2026 - Dec 2026',
      subtitle: 'Kafka-Streamed Delta Lake Pipeline with RAG Assistant',
      bullets: [
        'Built a real-time Kafka-streamed Bronze–Silver–Gold Delta Lake pipeline in PySpark for simulated telematics from 50 vehicles (34 sensor features), with validation, deduplication, causal imputation, and 15-minute rolling-window feature engineering.',
        'Benchmarked Logistic Regression, Random Forest, and XGBoost on 20,000 labelled records to predict engine, brake, and battery failures, using PCA, MLflow tracking, and vehicle-specific 12V/24V threshold rules for engine temperature, battery voltage, and brake wear.',
        'Developed a Streamlit fleet dashboard (health KPIs, GPS map, threshold monitors) with a FAISS + Groq RAG assistant for diagnostics and work orders, and containerized the platform with Docker.',
      ],
    },
    {
      title: 'Explainable Credit Card Fraud Detection System',
      githubUrl:
        'https://github.com/rohandoggalli2003-afk/Explainable-credit-card-fraud-detection',
      period: 'Nov 2026 - Dec 2026',
      subtitle: 'Cost-Sensitive ML Pipeline with FastAPI Deployment',
      bullets: [
        'Built a leakage-free fraud detection pipeline on 284K transactions (0.17% fraud) using a chronological 60/20/20 split; benchmarked Logistic Regression and XGBoost under SMOTE and class weighting, and tuned the best model with Optuna (5-fold CV).',
        'Optimized the decision threshold by dollar cost (missed-fraud amount plus review cost), reaching 0.80 PR-AUC, 0.90 precision, and 0.73 recall on a held-out test set and cutting simulated fraud losses by 52.6%.',
        'Added SHAP explanations with temporal drift analysis, and deployed a FastAPI backend and a four-tab Streamlit dashboard for scoring, threshold simulation, explanations, and batch CSV scoring, backed by 22 automated tests.',
      ],
    },
    {
      title: 'AI-Powered Resume Intelligence & Job Matching System',
      githubUrl:
        'https://github.com/rohandoggalli2003-afk/AI-Powered-Resume-Intelligence-System',
      period: 'Jun 2025 - Aug 2025',
      subtitle: 'LLM and Semantic Search Web Application',
      bullets: [
        'Built a resume analyzer in Python and Streamlit that extracts skills from PDFs and uses Sentence Transformers embeddings to match candidates to job descriptions and flag skill gaps.',
        'Generated Groq LLM-based improvement suggestions with ATS-style scoring and downloadable reports.',
      ],
    },
  ] as ResumeProject[],
  publications: [
    {
      title: 'Early Detection of Diabetic Retinopathy Using ResNet-18',
      doiUrl: 'https://doi.org/10.5220/0013609200004664',
      date: 'Feb 2025',
      venue: 'Published in INCOFT 2025 Proceedings, Vol. 3, pp. 81–90, SCITEPRESS',
      bullets: [
        'Fine-tuned ResNet-18 (PyTorch) on APTOS 2019 (3,662 images) for 5-class DR severity classification with cleaning, 256×256 resizing, augmentation, dropout, and early stopping over 50 epochs.',
        'Achieved 83.49% validation accuracy; analyzed confusion-matrix results to identify class-imbalance effects on severe stages.',
      ],
    },
  ] as ResumePublication[],
  achievements: [
    {
      title: '3rd International Conference on Futuristic Technologies',
      detail: 'INCOFT',
    },
    {
      title: 'Snowflake Badges',
      detail: 'Data Warehouse, Data Applications, Data Engineering',
    },
    {
      title: 'Generative AI with Large Language Models',
      detail: 'Coursera',
    },
  ] as ResumeAchievement[],
};
