import { PersonalInfo, SkillCategory, Project, ExperienceItem, ResumeFile } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Kaustubh Divekar",
  location: "Kolhapur, Maharashtra, India",
  email: "divekarkaustubh492@gmail.com",
  phone: "+91 8624869304",
  linkedin: "https://linkedin.com/in/kaustubh-d-divekar",
  github: "https://github.com/Kaustubh-465",
  title: "Data Analyst & Software Engineer",
  subTitle: "Transforming complex datasets into actionable business insights through interactive dashboards & building robust software architectures.",
  summary: "Detail-oriented Computer Science and Engineering student with a strong foundation in Python, SQL, Power BI, and data visualization. Experienced in building end-to-end data analytics applications, interactive dashboards, robust software architectures, and AI workflows. Seeking to leverage analytical problem-solving and software development skills in Data Analyst and Software Engineering roles.",
  education: [
    {
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "Tatyasaheb Kore Institute of Engineering and Technology, Shivaji University",
      location: "Warananagar, Kolhapur, Maharashtra, India",
      year: "2023 – Expected 2027",
      cgpa: "7.34 / 10.0",
      grades: [
        { label: "CGPA", value: "7.34 / 10.0" },
        { label: "HSC (12th)", value: "69.33%" },
        { label: "SSC (10th)", value: "94.60%" }
      ],
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Computer Networks",
        "Database Management Systems (DBMS)"
      ]
    }
  ]
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", isPrimary: true },
      { name: "SQL", isPrimary: true },
      { name: "C++", isPrimary: true },
      { name: "Bash (Shell Scripting)", isPrimary: false },
      { name: "JavaScript", isPrimary: false },
      { name: "HTML/CSS", isPrimary: false }
    ]
  },
  {
    category: "Data & Analytics",
    skills: [
      { name: "Power BI & DAX", isPrimary: true },
      { name: "Exploratory Data Analysis (EDA)", isPrimary: true },
      { name: "Data Cleaning Pipelines", isPrimary: true },
      { name: "Data Visualization", isPrimary: true },
      { name: "Statistical Tracking", isPrimary: true },
      { name: "Market Intelligence Metrics", isPrimary: false }
    ]
  },
  {
    category: "AI & Automation",
    skills: [
      { name: "RAG Pipelines", isPrimary: true },
      { name: "Vector DBs (ChromaDB)", isPrimary: true },
      { name: "Ollama (Local LLMs)", isPrimary: true },
      { name: "Agentic Workflows", isPrimary: true },
      { name: "Generative AI", isPrimary: false }
    ]
  },
  {
    category: "Core Computer Science",
    skills: [
      { name: "Object-Oriented Programming (OOP)", isPrimary: true },
      { name: "Data Structures & Algorithms", isPrimary: true },
      { name: "TCP/IP Networking", isPrimary: true },
      { name: "REST API Integration", isPrimary: true },
      { name: "Multithreading & Socket Programming", isPrimary: false }
    ]
  },
  {
    category: "Tools & Frameworks",
    skills: [
      { name: "Streamlit", isPrimary: true },
      { name: "PostgreSQL & MySQL", isPrimary: true },
      { name: "Redis", isPrimary: false },
      { name: "Docker", isPrimary: true },
      { name: "Git / GitHub", isPrimary: true },
      { name: "Linux (WSL)", isPrimary: true },
      { name: "FastAPI", isPrimary: false },
      { name: "LaTeX", isPrimary: false }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "supply-chain-analytics",
    title: "Supply Chain Analytics Dashboard",
    category: "data",
    technologies: ["Python", "MySQL", "Power BI", "DAX", "Data Analysis"],
    description: "End-to-end supply chain analytics application monitoring delivery performance, carrier cost efficiency, and logistics hub operations across 25,000 shipment records.",
    highlights: [
      "Built an end-to-end supply chain analytics application to monitor delivery performance, carrier cost efficiency, and logistics hub operations across 25,000 shipment records.",
      "Engineered a Python synthetic data generator and MySQL database schema with analytical SQL views to surface hub-carrier performance, monthly delivery trends, and customer fulfillment risk.",
      "Authored a DAX measures catalog powering an interactive Power BI dashboard, calculating on-time delivery rate, freight cost percentage of revenue, and delay risk indicators."
    ],
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "ecommerce-analytics",
    title: "E-commerce Market Intelligence Dashboard",
    category: "data",
    technologies: ["Python", "Streamlit", "Data Analysis", "Data Cleaning", "Pandas"],
    description: "Interactive data dashboard built to analyze, visualize, and identify critical e-commerce consumer trends and revenue metrics.",
    highlights: [
      "Engineered an interactive data dashboard to analyze and visualize critical e-commerce business metrics.",
      "Processed and structured raw sales datasets to identify consumer trends, delivering actionable market insights in a clean, user-friendly interface.",
      "Optimized data handling workflows to ensure seamless, real-time filtering and graphical representation for end-users."
    ],
    liveUrl: "https://ecommercemarketintelligence.streamlit.app/",
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "football-analyser",
    title: "Football Analyser & Player Metrics App",
    category: "data",
    technologies: ["Python", "Streamlit", "Data Visualization", "EDA", "Statistics"],
    description: "Comprehensive sports analytics application designed to track, compare, and visualize complex football player statistics and team performance.",
    highlights: [
      "Developed a comprehensive web application designed to track, compare, and visualize complex football statistics and team performance metrics.",
      "Implemented efficient data cleaning pipelines to transform raw sports data into structured, easy-to-read visual insights.",
      "Designed an intuitive frontend layout, enabling users to dynamically explore player analytics without technical friction."
    ],
    liveUrl: "https://football-analyser-8xawk7iseds53soddbjg3b.streamlit.app/",
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "rag-chatbot",
    title: "Contextual AI Chatbot & RAG Pipeline",
    category: "swe",
    technologies: ["Python", "FastAPI", "ChromaDB", "Ollama", "HTML/CSS/JS"],
    description: "Full-stack AI application featuring a custom Retrieval-Augmented Generation system for localized document querying with sub-second API latency.",
    highlights: [
      "Engineered custom text-chunking and vectorization pipelines from scratch using ChromaDB for high-precision document indexing.",
      "Integrated local LLM inference via Ollama with tailored system prompts to model dynamic AI personas.",
      "Built a high-throughput FastAPI backend linked with a modern responsive frontend UI."
    ],
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "media-downloader",
    title: "Media Downloader Application (API & Multithreading)",
    category: "swe",
    technologies: ["Python", "HTTP", "Regex", "Multithreading", "Automation"],
    description: "High-performance media stream extraction and automated downloading utility using multi-threaded chunked data transfer.",
    highlights: [
      "Engineered regex-based URL parsing engine to resolve dynamic media endpoints across multiple target platforms.",
      "Implemented chunked I/O data streaming and multithreading, reducing download completion times significantly.",
      "Architected robust error recovery handling for unsteady network requests and rate-limited API connections."
    ],
    githubUrl: "https://github.com/Kaustubh-465",
    featured: false
  },
  {
    id: "krishi-rakshak-ai",
    title: "KrishiRakshak AI — Crop Disease & Advisory Platform",
    category: "swe",
    technologies: ["React", "TypeScript", "Vite", "Gemini API", "Tailwind CSS"],
    description: "AI-driven agricultural assistant for real-time crop disease diagnosis, soil health management, and intelligent farming advisory.",
    highlights: [
      "Integrated Google Gemini multimodal API for instantaneous crop leaf image processing and disease detection.",
      "Engineered an intuitive farmer-centric UI with localized agricultural recommendations and actionable remedy guides.",
      "Built a modern serverless architecture with Vite & Tailwind CSS, deployed live on Vercel."
    ],
    liveUrl: "https://project-voblj.vercel.app",
    githubUrl: "https://github.com/Team-Nova-77/KrishiRakshak-AI.git",
    featured: true
  }
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Software Engineering Virtual Experience",
    company: "Electronic Arts (EA)",
    platform: "Forage",
    period: "Dec 2025",
    highlights: [
      "Authored a detailed technical Feature Proposal document for EA Sports College Football, balancing technical performance constraints with player engagement goals.",
      "Designed object-oriented C++ class diagrams and header definitions for core game object representations.",
      "Patched bug issues and optimized internal data structures to enhance runtime efficiency."
    ]
  }
];

export const resumeFiles: ResumeFile[] = [
  {
    track: "swe",
    title: "Software Engineer & AI Resume",
    filename: "Kaustubh_Divekar_Software_Engineer_Resume.pdf",
    downloadUrl: "/resumes/Kaustubh_Divekar_Software_Engineer_Resume.pdf",
    summary: "Focused on AI Workflows, RAG Pipelines, Python, C++, FastAPI, ChromaDB, and Systems Engineering."
  },
  {
    track: "data",
    title: "Data Analyst Resume",
    filename: "Kaustubh_Divekar_Data_Analyst_Resume.pdf",
    downloadUrl: "/resumes/Kaustubh_Divekar_Data_Analyst_Resume.pdf",
    summary: "Focused on Exploratory Data Analysis, SQL, Data Visualization, Streamlit, and E-commerce/Sports Analytics."
  }
];
