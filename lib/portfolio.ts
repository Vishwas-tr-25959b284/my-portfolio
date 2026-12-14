export type ProjectCategory = "AI systems" | "Web platforms" | "Automation";

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  category: ProjectCategory;
  description: string;
  tags: string[];
  sourceUrl?: string;
  isPrivate?: boolean;
  client?: string;
  role?: string;
  location?: string;
  technologies?: string[];
  brief: string;
  architecture: string;
  challenge: string;
  reportedOutcome: string;
  future: string;
};

export const portfolio = {
  name: "Vishwas T R",
  title: "Founder of DK GEN LABS",
  location: "Bengaluru, Karnataka, India",
  email: "Vishwast259@gmail.com",
  phone: "+91 8105615747",
  whatsapp: "https://wa.me/918105615747",
  github: "https://github.com/Vi-hu1717",
  linkedin: "https://www.linkedin.com/in/vishwas-tr-25959b284",
  instagram: "https://www.instagram.com/mr_vishwas_tr",
  youtube: "https://youtube.com/@vishwasvishu2524",
  portrait: "/images/vishwas-portrait.png",
  monochromePortrait: "/images/vishwas-portrait-monochrome.png",
};

export const projects: Project[] = [
  {
    slug: "biometric-attendance-factory-erp",
    title: "Biometric Attendance & Factory ERP",
    eyebrow: "DK GEN LABS",
    category: "Web platforms",
    description:
      "I built an attendance and payroll management system for D.K. Thermal Tech Engineering in Shivamogga to replace manual registers and spreadsheet-based payroll.",
    tags: ["Next.js", "TypeScript", "Face-API", "Supabase", "PostgreSQL"],
    client: "D.K. Thermal Tech Engineering",
    role: "Full-Stack & Edge AI Engineer",
    location: "Shivamogga, Karnataka",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Face-API", "Dexie.js", "IndexedDB", "Supabase", "PostgreSQL", "Vercel"],
    sourceUrl: "https://github.com/Vi-hu1717/dktte-smart-attendance-showcase",
    isPrivate: true,
    brief:
      "Replace manual attendance registers and spreadsheet payroll work at a manufacturing facility.",
    architecture:
      "Browser-based facial recognition runs at a worker kiosk. Three-angle enrollment and blink-based liveness checks support check-ins. Attendance is queued in IndexedDB and synchronized after network recovery through token-authenticated APIs.",
    challenge:
      "The system combines attendance capture, offline operation, payroll rules and printable records. Supabase Auth and Row-Level Security protect data access.",
    reportedOutcome:
      "The system calculates attendance-based salary, overtime and Sunday eligibility, PF, ESI, PT and TDS deductions, salary advances and print-ready A4 payslips.",
    future:
      "Continue improving the responsive worker and administrator experience on mobile and desktop.",
  },
  {
    slug: "sentinel-guard",
    title: "Sentinel Guard",
    eyebrow: "AI AUTOMATION",
    category: "AI systems",
    description:
      "A Telegram bot that uses large language models to identify suspicious messages and generate alerts.",
    tags: ["LLMs", "Telegram Bot", "API Integration"],
    brief:
      "Identify suspicious Telegram messages and generate alerts.",
    architecture:
      "A Telegram bot forwards messages to an LLM integration for classification and uses the result to trigger an alert.",
    challenge:
      "The project explores prompt-based classification and alert generation.",
    reportedOutcome:
      "No measured performance or production usage statistics are shown.",
    future:
      "Document evaluation examples and refine handling of uncertain classifications.",
  },
  {
    slug: "plant-disease-detection",
    title: "AI Plant Disease Detection",
    eyebrow: "COMPUTER VISION",
    category: "AI systems",
    description:
      "An image classification project that identifies plant diseases from images. I explored image preprocessing and model tuning while developing it.",
    tags: ["Computer Vision", "Image Preprocessing", "Model Tuning"],
    brief:
      "Identify plant diseases from images.",
    architecture:
      "The project accepts an image, applies preprocessing and produces a disease classification.",
    challenge:
      "I explored preprocessing choices and model tuning during development.",
    reportedOutcome:
      "No accuracy percentages are shown because a verified evaluation result was not supplied.",
    future:
      "Document the dataset and evaluation process when they are available.",
  },
  {
    slug: "edtech-learning-platform",
    title: "Structured Tech Learning Platform",
    eyebrow: "WEB PLATFORM",
    category: "Web platforms",
    description:
      "A web platform that organizes technical learning resources into structured roadmaps for developers.",
    tags: ["Next.js", "Learning Roadmaps", "Web Development"],
    brief:
      "Organize technical learning resources into structured roadmaps.",
    architecture:
      "The platform presents learning topics and roadmap paths in a web interface.",
    challenge:
      "Keep the structure clear enough for developers to understand what to learn next.",
    reportedOutcome:
      "No active-user or learner-count statistics are shown.",
    future:
      "Continue organizing and improving the learning paths.",
  },
  {
    slug: "ai-automation-workflows",
    title: "AI Automation Workflows",
    eyebrow: "WORKFLOW AUTOMATION",
    category: "Automation",
    description:
      "A collection of automation workflows built using n8n and AI APIs to connect services and automate repetitive tasks.",
    tags: ["n8n", "Gemini API", "Hugging Face"],
    brief:
      "Connect services and automate repetitive tasks.",
    architecture:
      "n8n workflows coordinate API calls to Gemini and Hugging Face services.",
    challenge:
      "The project explores chaining AI and service integrations into repeatable workflows.",
    reportedOutcome:
      "No efficiency or deployment claims are shown.",
    future:
      "Build and document more workflows as they are completed.",
  },
];

export const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "Java", "C++", "TypeScript", "JavaScript", "HTML"],
  },
  {
    title: "Web development",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "AI",
    items: ["AI/ML", "Generative AI", "LLMs", "Prompt Engineering", "Hugging Face", "Gemini", "Computer Vision", "Face-API"],
  },
  {
    title: "Backend and databases",
    items: ["Supabase", "PostgreSQL", "IndexedDB", "APIs", "Full-stack Development", "Data Structures & Algorithms"],
  },
  {
    title: "Automation",
    items: ["n8n", "Dexie.js", "Automation Workflows"],
  },
  {
    title: "Developer tools",
    items: ["Git", "GitHub", "Vercel"],
  },
];

export const experience = [
  {
    role: "Founder",
    organization: "DK GEN LABS",
    date: "",
    summary: "I explore technology, work on projects and contribute to technical learning.",
    verification: "",
  },
  {
    role: "Research Coordinator",
    organization: "Professional Ethics Community / Institutional Tech Labs",
    date: "Jul 2024 – Present",
    summary: "Collaborating with PhD holders and M.Tech faculty on research and academic methodologies.",
    verification: "",
  },
  {
    role: "Technical Lead",
    organization: "AWS CloudNova RLJIT",
    date: "Nov 2026 – Present",
    summary: "Serving as technical lead in a student-led cloud computing community.",
    verification: "",
  },
  {
    role: "Member",
    organization: "GDG on Campus",
    date: "Mar 2026 – Present",
    summary: "Participating in campus technology community activities.",
    verification: "",
  },
  {
    role: "Student Representative",
    organization: "",
    date: "Sep 2024 – Oct 2024",
    summary: "Worked with senior mentors and master's students on technology outreach programs.",
    verification: "",
  },
];

export const education = {
  institution: "R.L. Jalappa Institute of Technology",
  degree: "B.Tech — Computer Science Engineering",
};

export const certifications = [
  {
    title: "Introduction to Prompt Engineering for Generative AI",
    issuer: "LinkedIn Learning Community",
    date: "Mar 2026",
  },
  {
    title: "ALTRONIX INNOVATEX 4.0",
    issuer: "Presidency University Bangalore",
    date: "Apr 2026",
    detail: "Hackathon participant",
  },
  {
    title: "Google Cloud Innovator Community",
    issuer: "Google",
    date: "",
    detail: "Community member",
  },
];

