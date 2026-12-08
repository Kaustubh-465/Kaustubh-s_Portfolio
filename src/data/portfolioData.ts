import {
  PersonalInfo,
  SkillCategory,
  Project,
  ProductItem,
  OpenSourceItem,
  ExperienceItem,
  ResumeFile,
} from '../types';

export const personalInfo: PersonalInfo = {
  brand: 'KD.dev',
  name: 'Kaustubh Divekar',
  handle: '@Kaustubh-465',
  location: 'Kolhapur, Maharashtra, India',
  email: 'divekarkaustubh492@gmail.com',
  phone: '+91 8624869304',
  linkedin: 'https://linkedin.com/in/kaustubh-d-divekar',
  github: 'https://github.com/Kaustubh-465',
  title: 'Data Analyst & Software Engineer',
  subTitle:
    'Building end-to-end AI pipelines, resilient backend tooling, and high-signal analytics systems — plus developer products and open-source software.',
  summary:
    'Detail-oriented Computer Science and Engineering student with a strong foundation in Python, SQL, Advanced Excel, Power BI, and data visualization. Experienced in building end-to-end data analytics applications, interactive dashboards, robust software architectures, and local AI/RAG workflows. Creating practical developer tools, commercial analytics kits, and open-source contributions.',
  education: [
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      institution:
        'Shivaji University (Tatyasaheb Kore Institute of Engineering and Technology)',
      location: 'Kolhapur, Maharashtra, India',
      year: '2023 – 2027',
      cgpa: '7.34 / 10.0',
      grades: [
        { label: 'CGPA', value: '7.34 / 10.0' },
        { label: 'HSC (12th)', value: '69.33%' },
        { label: 'SSC (10th)', value: '94.60%' },
      ],
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming (OOP)',
        'Computer Networks',
        'Database Management Systems (DBMS)',
      ],
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Programming Languages',
    code: 'SYS.LANG',
    skills: [
      { name: 'Python', isPrimary: true },
      { name: 'SQL', isPrimary: true },
      { name: 'C++', isPrimary: true },
      { name: 'Bash (Shell Scripting)', isPrimary: false },
      { name: 'JavaScript', isPrimary: false },
      { name: 'HTML/CSS', isPrimary: false },
    ],
  },
  {
    category: 'Data & Analytics',
    code: 'SYS.DATA',
    skills: [
      { name: 'Power BI (DAX)', isPrimary: true },
      { name: 'Advanced Excel (Pivot Tables, Power Query)', isPrimary: true },
      { name: 'Exploratory Data Analysis (EDA)', isPrimary: true },
      { name: 'Data Cleaning & Wrangling', isPrimary: true },
      { name: 'Data Visualization', isPrimary: true },
      { name: 'Statistical Tracking & Analysis', isPrimary: true },
    ],
  },
  {
    category: 'AI & Automation',
    code: 'SYS.AI_ML',
    skills: [
      { name: 'RAG Pipelines', isPrimary: true },
      { name: 'Vector DBs (ChromaDB)', isPrimary: true },
      { name: 'Ollama (Local LLMs)', isPrimary: true },
      { name: 'Agentic Workflows', isPrimary: true },
      { name: 'Generative AI', isPrimary: false },
    ],
  },
  {
    category: 'Core Computer Science',
    code: 'SYS.CORE',
    skills: [
      { name: 'Object-Oriented Programming (OOP)', isPrimary: true },
      { name: 'Data Structures & Algorithms', isPrimary: true },
      { name: 'TCP/IP Networking', isPrimary: true },
      { name: 'REST API Integration', isPrimary: true },
      { name: 'Multithreading & Socket Programming', isPrimary: false },
    ],
  },
  {
    category: 'Tools & Frameworks',
    code: 'SYS.TOOLS',
    skills: [
      { name: 'Streamlit', isPrimary: true },
      { name: 'PostgreSQL & MySQL', isPrimary: true },
      { name: 'Redis', isPrimary: false },
      { name: 'Docker', isPrimary: true },
      { name: 'Git / GitHub', isPrimary: true },
      { name: 'Linux (WSL)', isPrimary: true },
      { name: 'FastAPI', isPrimary: false },
      { name: 'LaTeX', isPrimary: false },
    ],
  },
];

// Digital Products (Pre-Launch / Early Access)
export const products: ProductItem[] = [
  {
    id: 'kd-local-rag-kit',
    sku: 'PRD-001',
    title: 'LocalRAG Core — Private Document AI Starter Kit',
    category: 'ai-kits',
    tagline: 'Production-ready FastAPI + ChromaDB + Ollama RAG boilerplate with zero cloud lock-in.',
    description:
      'Deploy a private, sub-second document Q&A engine on your own hardware or VPS. Includes modular text-chunking pipelines, ChromaDB vector indexing, streaming FastAPI endpoints, and custom persona prompt templates.',
    status: 'coming-soon',
    version: 'v1.2.0',
    technologies: ['Python', 'FastAPI', 'ChromaDB', 'Ollama', 'Docker'],
    deliverables: [
      'Complete FastAPI + ChromaDB backend & responsive web client',
      'Configurable chunking, embedding & reranking pipeline scripts',
      'Docker Compose setup for local & self-hosted deployment',
      'Architecture documentation & prompt engineering presets',
    ],
    featured: true,
  },
  {
    id: 'kd-supply-chain-bi-pack',
    sku: 'PRD-002',
    title: 'SupplyChain BI — Power BI & MySQL Analytics Suite',
    category: 'analytics',
    tagline: 'Executive logistics KPI template with MySQL views, DAX measures catalog & synthetic data engine.',
    description:
      'Built from the ground up for operations & analytics teams. Includes a normalized MySQL warehouse schema, analytical SQL views for hub-carrier benchmarking, and a reusable DAX measures catalog for delivery and cost KPIs.',
    status: 'coming-soon',
    version: 'v1.0.4',
    technologies: ['Power BI', 'DAX', 'MySQL', 'Python', 'Excel'],
    deliverables: [
      'Power BI (.pbix) dashboard layout & theme file',
      '25+ documented DAX measures (OTD%, freight ratio, delay risk)',
      'MySQL schema, analytical views & Python synthetic data generator',
      'KPI dictionary & customization guide',
    ],
    featured: true,
  },
  {
    id: 'kd-stream-extractor-cli',
    sku: 'PRD-003',
    title: 'ChunkStream CLI — Multi-Threaded Media & API Downloader',
    category: 'dev-tools',
    tagline: 'High-throughput Python chunked I/O utility with regex resolver and resilient retry queues.',
    description:
      'A developer utility engineered for fast, multi-threaded media and asset extraction. Features pluggable regex endpoint resolvers, concurrent byte-range chunking, rate-limit backoff, and structured JSON logging.',
    status: 'early-access',
    version: 'v0.9.5',
    technologies: ['Python', 'Multithreading', 'HTTP/Range', 'Regex', 'CLI'],
    deliverables: [
      'Modular Python CLI package with typed configuration',
      'Concurrent chunked I/O engine & exponential backoff handler',
      'Pluggable URL parser & custom hook examples',
      'Unit test suite & packaging scripts',
    ],
    featured: false,
  },
];

// Open Source Contributions & Public Repositories
// Add external PRs or new open-source repositories here.
export const openSourceContributions: OpenSourceItem[] = [
  {
    id: 'oss-krishi-rakshak',
    repo: 'Team-Nova-77/KrishiRakshak-AI',
    owner: 'Team-Nova-77',
    category: 'collaboration',
    role: 'Core Contributor',
    status: 'Active',
    license: 'Open Source',
    language: 'TypeScript',
    prOrReleaseLabel: 'Multimodal AI Engine',
    summary:
      'AI-driven agricultural diagnostics and advisory web platform built with React, TypeScript, Vite, and Gemini multimodal inference for crop disease detection.',
    contributions: [
      'Integrated Gemini multimodal image-analysis workflow for leaf disease diagnostics.',
      'Structured responsive diagnostic UI and localized treatment recommendation flows.',
      'Built modular TypeScript frontend components styled with Tailwind CSS.',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'Gemini API', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Team-Nova-77/KrishiRakshak-AI.git',
  },
  {
    id: 'oss-supply-chain',
    repo: 'Kaustubh-465/supply-chain-analytics',
    owner: 'Kaustubh-465',
    category: 'maintained',
    role: 'Maintainer',
    status: 'Public',
    license: 'MIT',
    language: 'Python / SQL',
    prOrReleaseLabel: '25K+ Records Pipeline',
    summary:
      'Open-source end-to-end supply chain telemetry generator, MySQL analytical schema, and Power BI DAX reference implementation.',
    contributions: [
      'Published reproducible Python synthetic shipment generator covering 25,000+ records.',
      'Authored open SQL analytical views for hub-carrier latency and fulfillment risk.',
      'Shared reusable DAX measures catalog for logistics analysts.',
    ],
    technologies: ['Python', 'MySQL', 'Power BI', 'DAX'],
    repoUrl: 'https://github.com/Kaustubh-465',
  },
  {
    id: 'oss-ecommerce-intel',
    repo: 'Kaustubh-465/ecommerce-market-intelligence',
    owner: 'Kaustubh-465',
    category: 'tooling',
    role: 'Author',
    status: 'Active',
    license: 'MIT',
    language: 'Python',
    prOrReleaseLabel: 'Live Streamlit App',
    summary:
      'Open Streamlit analytics dashboard starter for transforming raw retail CSVs into real-time consumer trend and cohort visualizations.',
    contributions: [
      'Open-sourced Pandas data cleaning and outlier-handling pipeline.',
      'Built interactive multi-filter Streamlit components for instant KPI exploration.',
      'Deployed public live demo for community testing and forks.',
    ],
    technologies: ['Python', 'Streamlit', 'Pandas', 'EDA'],
    repoUrl: 'https://github.com/Kaustubh-465',
  },
  {
    id: 'oss-football-analyser',
    repo: 'Kaustubh-465/football-analyser',
    owner: 'Kaustubh-465',
    category: 'tooling',
    role: 'Author',
    status: 'Public',
    license: 'MIT',
    language: 'Python',
    prOrReleaseLabel: 'Sports EDA Toolkit',
    summary:
      'Interactive sports analytics toolkit for comparing player performance metrics, per-90 statistics, and team efficiency.',
    contributions: [
      'Implemented automated sports dataset normalization and metric aggregation.',
      'Created comparative visual charts for low-friction tactical scouting.',
    ],
    technologies: ['Python', 'Streamlit', 'Data Visualization', 'Statistics'],
    repoUrl: 'https://github.com/Kaustubh-465',
  },
];

export const projects: Project[] = [
  {
    id: 'supply-chain-analytics',
    title: 'Supply Chain Analytics Dashboard',
    category: 'data',
    technologies: ['Python', 'MySQL', 'Power BI', 'DAX', 'Excel', 'Data Analysis'],
    description:
      'End-to-end supply chain analytics application monitoring delivery performance, carrier cost efficiency, and logistics hub operations across 25,000 shipment records.',
    highlights: [
      'Built an end-to-end supply chain analytics application to monitor delivery performance, carrier cost efficiency, and logistics hub operations across 25,000 shipment records.',
      'Engineered a Python synthetic data generator and MySQL database schema with analytical SQL views to surface hub-carrier performance, monthly delivery trends, and customer fulfillment risk.',
      'Authored a DAX measures catalog powering an interactive Power BI dashboard, calculating on-time delivery rate, freight cost percentage of revenue, and delay risk indicators.',
    ],
    githubUrl: 'https://github.com/Kaustubh-465',
    featured: true,
  },
  {
    id: 'ecommerce-analytics',
    title: 'E-commerce Market Intelligence Dashboard',
    category: 'data',
    technologies: ['Python', 'Streamlit', 'Data Analysis', 'Data Cleaning', 'Pandas'],
    description:
      'Interactive data dashboard built to analyze, visualize, and identify critical e-commerce consumer trends and revenue metrics.',
    highlights: [
      'Engineered an interactive data dashboard to analyze and visualize critical e-commerce business metrics.',
      'Processed and structured raw sales datasets to identify consumer trends, delivering actionable market insights in a clean, user-friendly interface.',
      'Optimized data handling workflows to ensure seamless, real-time filtering and graphical representation for end-users.',
    ],
    liveUrl: 'https://ecommercemarketintelligence.streamlit.app/',
    githubUrl: 'https://github.com/Kaustubh-465',
    featured: true,
  },
  {
    id: 'football-analyser',
    title: 'Football Analyser & Player Metrics App',
    category: 'data',
    technologies: ['Python', 'Streamlit', 'Data Visualization', 'EDA', 'Statistics'],
    description:
      'Comprehensive sports analytics application designed to track, compare, and visualize complex football player statistics and team performance.',
    highlights: [
      'Developed a comprehensive web application designed to track, compare, and visualize complex football statistics and team performance metrics.',
      'Implemented efficient data cleaning pipelines to transform raw sports data into structured, easy-to-read visual insights.',
      'Designed an intuitive frontend layout, enabling users to dynamically explore player analytics without technical friction.',
    ],
    liveUrl: 'https://football-analyser-8xawk7iseds53soddbjg3b.streamlit.app/',
    githubUrl: 'https://github.com/Kaustubh-465',
    featured: true,
  },
  {
    id: 'rag-chatbot',
    title: 'Contextual AI Chatbot & RAG Pipeline',
    category: 'swe',
    technologies: ['Python', 'FastAPI', 'ChromaDB', 'Ollama', 'HTML/CSS/JS'],
    description:
      'Full-stack AI application featuring a custom Retrieval-Augmented Generation system for localized document querying with sub-second API latency.',
    highlights: [
      'Engineered custom text-chunking and vectorization pipelines from scratch using ChromaDB for high-precision document indexing.',
      'Integrated local LLM inference via Ollama with tailored system prompts to model dynamic AI personas.',
      'Built a high-throughput FastAPI backend linked with a modern responsive frontend UI.',
    ],
    githubUrl: 'https://github.com/Kaustubh-465',
    featured: true,
  },
  {
    id: 'media-downloader',
    title: 'Media Downloader Application (API & Multithreading)',
    category: 'swe',
    technologies: ['Python', 'HTTP', 'Regex', 'Multithreading', 'Automation'],
    description:
      'High-performance media stream extraction and automated downloading utility using multi-threaded chunked data transfer.',
    highlights: [
      'Engineered regex-based URL parsing engine to resolve dynamic media endpoints across multiple target platforms.',
      'Implemented chunked I/O data streaming and multithreading, reducing download completion times significantly.',
      'Architected robust error recovery handling for unsteady network requests and rate-limited API connections.',
    ],
    githubUrl: 'https://github.com/Kaustubh-465',
    featured: false,
  },
  {
    id: 'krishi-rakshak-ai',
    title: 'KrishiRakshak AI — Crop Disease & Advisory Platform',
    category: 'swe',
    technologies: ['React', 'TypeScript', 'Vite', 'Gemini API', 'Tailwind CSS'],
    description:
      'AI-driven agricultural assistant for real-time crop disease diagnosis, soil health management, and intelligent farming advisory.',
    highlights: [
      'Integrated Google Gemini multimodal API for instantaneous crop leaf image processing and disease detection.',
      'Engineered an intuitive farmer-centric UI with localized agricultural recommendations and actionable remedy guides.',
      'Built a modern web architecture using Vite, TypeScript, and Tailwind CSS for rapid AI inference.',
    ],
    githubUrl: 'https://github.com/Team-Nova-77/KrishiRakshak-AI.git',
    featured: true,
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: 'Data Visualisation: Empowering Business with Effective Insights',
    company: 'Tata Consultancy Services (TCS)',
    platform: 'Forage Virtual Experience',
    period: 'Aug 2026',
    highlights: [
      'Completed a job simulation creating data visualizations for Tata Consultancy Services.',
      'Prepared questions for a meeting with client senior leadership to define reporting needs.',
      'Created executive-ready visuals to support data-driven business decision-making.',
    ],
  },
  {
    role: 'Software Engineering Virtual Experience',
    company: 'Electronic Arts (EA)',
    platform: 'Forage',
    period: 'Dec 2025',
    highlights: [
      'Authored a detailed technical Feature Proposal document for EA Sports College Football, balancing technical performance constraints with player engagement goals.',
      'Designed object-oriented C++ class diagrams and header definitions for core game object representations.',
      'Patched bug issues and optimized internal data structures to enhance runtime efficiency.',
    ],
  },
];

export const resumeFiles: ResumeFile[] = [
  {
    track: 'data-ai',
    badge: 'Data & AI Systems',
    title: 'Data Analytics & AI Systems Resume',
    filename: 'Kaustubh_Divekar_Data_AI_Resume.html',
    downloadUrl: '/resumes/Kaustubh_Divekar_Data_AI_Resume.html',
    summary:
      'SQL, Power BI/DAX, scikit-learn ML models (R² = 0.94, 99.7% anomaly detection), Doremon Multi-Provider AI Agent, and KrishiRakshak AI.',
  },
  {
    track: 'data',
    badge: 'Data Analytics',
    title: 'Data Analyst Resume (TCS Forage)',
    filename: 'Kaustubh_Divekar_Data_Analyst_Resume.html',
    downloadUrl: '/resumes/Kaustubh_Divekar_Data_Analyst_Resume.html',
    summary:
      'Focused on Exploratory Data Analysis, SQL, Power BI (DAX), Advanced Excel, Streamlit, and Tata Data Visualisation simulation.',
  },
  {
    track: 'gamedev',
    badge: 'Game Dev (C++ / Unity / Godot)',
    title: 'Game Developer Intern Resume',
    filename: 'Kaustubh_Divekar_Game_Developer_Resume.html',
    downloadUrl: '/resumes/Kaustubh_Divekar_Game_Developer_Resume.html',
    summary:
      'Engine systems in C++ (SDL3, Raylib, EnTT ECS) and gameplay prototypes in Unity (C#) & Godot 4 (GDScript), plus NPTEL VR & AI.',
  },
  {
    track: 'swe',
    badge: 'Software & AI',
    title: 'Software Engineer & AI Resume',
    filename: 'Kaustubh_Divekar_Software_Engineer_Resume.html',
    downloadUrl: '/resumes/Kaustubh_Divekar_Software_Engineer_Resume.html',
    summary:
      'Focused on AI Workflows, RAG Pipelines, Python, C++, FastAPI, ChromaDB, and Systems Engineering.',
  },
];
