import { PersonalInfo, SkillCategory, Project, ExperienceItem, ResumeFile } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Kaustubh Divekar",
  location: "Kolhapur, Maharashtra, India",
  email: "divekarkaustubh492@gmail.com",
  phone: "+91 8624869304",
  linkedin: "https://linkedin.com/in/kaustubh-d-divekar",
  github: "https://github.com/Kaustubh-465",
  title: {
    swe: "Software Engineer & AI Systems Developer",
    data: "Data Analyst & Insights Engineer"
  },
  subTitle: {
    swe: "Building robust software architectures, LLM workflows, RAG pipelines & high-performance APIs.",
    data: "Transforming complex datasets into actionable business insights through interactive dashboards & EDA."
  },
  summary: {
    swe: "Motivated final-year Computer Science and Engineering student with a strong foundation in Python, C++, Object-Oriented Programming (OOP), and Linux. Passionate about building robust software architectures and scalable AI systems, with expertise in LLM workflows and Retrieval-Augmented Generation (RAG). Demonstrated ability to rapidly prototype full-stack applications, optimize codebases, and integrate complex workflows.",
    data: "Detail-oriented Computer Science and Engineering student with a strong foundation in Python, SQL, and data visualization. Passionate about transforming complex datasets into actionable insights through interactive dashboards. Seeking to leverage analytical problem-solving and software development skills in a Data Analyst position."
  },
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
    trackTarget: "all",
    skills: [
      { name: "Python", isPrimary: true },
      { name: "C++", isPrimary: true },
      { name: "SQL", isPrimary: true },
      { name: "JavaScript", isPrimary: true },
      { name: "Bash Scripting", isPrimary: false },
      { name: "HTML/CSS", isPrimary: false }
    ]
  },
  {
    category: "AI & Automation",
    trackTarget: "swe",
    skills: [
      { name: "RAG Pipelines", isPrimary: true },
      { name: "Vector DBs (ChromaDB)", isPrimary: true },
      { name: "Ollama (Local LLMs)", isPrimary: true },
      { name: "Agentic Workflows", isPrimary: true },
      { name: "Generative AI", isPrimary: true }
    ]
  },
  {
    category: "Data & Analytics",
    trackTarget: "data",
    skills: [
      { name: "Exploratory Data Analysis (EDA)", isPrimary: true },
      { name: "Data Cleaning Pipelines", isPrimary: true },
      { name: "Data Visualization", isPrimary: true },
      { name: "Statistical Tracking", isPrimary: true },
      { name: "Market Intelligence Metrics", isPrimary: true }
    ]
  },
  {
    category: "Core Computer Science",
    trackTarget: "all",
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
    trackTarget: "all",
    skills: [
      { name: "FastAPI", isPrimary: true },
      { name: "Streamlit", isPrimary: true },
      { name: "Docker", isPrimary: true },
      { name: "Linux (WSL)", isPrimary: true },
      { name: "PostgreSQL & MySQL", isPrimary: true },
      { name: "Redis", isPrimary: false },
      { name: "Git / GitHub", isPrimary: true },
      { name: "OSINT Tools", isPrimary: false },
      { name: "CI/CD & LaTeX", isPrimary: false }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "rag-chatbot",
    title: "Contextual AI Chatbot & RAG Pipeline",
    tracks: ["swe"],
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
    id: "ecommerce-analytics",
    title: "E-commerce Market Intelligence Dashboard",
    tracks: ["data"],
    technologies: ["Python", "Streamlit", "Data Analysis", "Data Cleaning", "Pandas"],
    description: "Interactive data dashboard built to analyze, visualize, and identify critical e-commerce consumer trends and revenue metrics.",
    highlights: [
      "Processed and structured raw multi-source sales datasets to deliver actionable consumer behavior insights.",
      "Optimized real-time filtering algorithms and dynamic chart generation in Streamlit for frictionless data exploration.",
      "Engineered automated data cleaning pipelines ensuring zero missing value anomalies during peak filter operations."
    ],
    liveUrl: "https://ecommercemarketintelligence.streamlit.app/",
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "football-analyser",
    title: "Football Analyser & Player Metrics App",
    tracks: ["data"],
    technologies: ["Python", "Streamlit", "Data Visualization", "EDA", "Statistics"],
    description: "Comprehensive sports analytics application designed to track, compare, and visualize complex football player statistics and team performance.",
    highlights: [
      "Developed custom data transformation pipelines to convert raw match events into easy-to-read statistical visual cards.",
      "Designed interactive multi-metric comparison matrices allowing scouts to benchmark player performances across seasons.",
      "Delivered clean visual storytelling through customized graphical layouts without technical friction."
    ],
    liveUrl: "https://football-analyser-8xawk7iseds53soddbjg3b.streamlit.app/",
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "media-downloader",
    title: "Media Downloader Application (API & Multithreading)",
    tracks: ["swe", "data"],
    technologies: ["Python", "HTTP", "Regex", "Multithreading", "Automation"],
    description: "High-performance media stream extraction and automated downloading utility using multi-threaded chunked data transfer.",
    highlights: [
      "Engineered regex-based URL parsing engine to resolve dynamic media endpoints across multiple target platforms.",
      "Implemented chunked I/O data streaming and multithreading, reducing download completion times significantly.",
      "Architected robust error recovery handling for unsteady network requests and rate-limited API connections."
    ],
    githubUrl: "https://github.com/Kaustubh-465",
    featured: true
  },
  {
    id: "tcp-server",
    title: "Custom TCP Server & Networking Architecture",
    tracks: ["swe"],
    technologies: ["Python", "Socket Programming", "TCP/IP", "Networking"],
    description: "Low-level TCP server built from scratch in Python to handle concurrent client sockets and data packet transmission.",
    highlights: [
      "Architected socket handling logic implementing custom byte framing and message boundary detection.",
      "Tested connection stability under simulated network latency and high client socket connection spikes.",
      "Mastered low-level network protocol design and buffer management."
    ],
    githubUrl: "https://github.com/Kaustubh-465",
    featured: false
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
