export const portfolioData = {
  name: "Naji Ullah",
  title: "Full Stack Software Engineer",
  tagline: "1.5 years building SaaS, BaaS, CRM & AI-integrated products",
  about: `Full Stack Software Engineer with 1.5 years of experience building production-ready applications 
across SaaS, BaaS, CRM, and AI integrations. Core stack: Python (Django/FastAPI), Firebase, 
and React (Next.js). Hands-on with AWS DevOps, Three.js 3D rendering, and serverless architecture. 
Currently at Devflovv as Associate Software Engineer since Feb 2025.`,

  skills: [
    { name: "React.js / Next.js", level: 92, color: "#3b82f6" },
    { name: "TypeScript / JavaScript", level: 88, color: "#8b5cf6" },
    { name: "Django / DRF / FastAPI", level: 85, color: "#06b6d4" },
    { name: "Firebase (Firestore, Auth, Functions)", level: 87, color: "#f59e0b" },
    { name: "Redux Toolkit / Redux Saga", level: 82, color: "#a78bfa" },
    { name: "PostgreSQL / Firestore", level: 80, color: "#10b981" },
    { name: "Three.js / WebGL", level: 78, color: "#ef4444" },
    { name: "AWS EC2 / DevOps", level: 72, color: "#fb923c" },
  ],

  projects: [
    {
      id: 1,
      title: "Lamppost.io",
      description: "SaaS platform with Redux Saga for async ops, school org charts, and scalable global API handling. Optimized Lighthouse scores and refactored to DRY pure components.",
      tech: ["React", "Redux Saga", "REST APIs", "TypeScript"],
      color: "#3b82f6",
      role: "Front-end Engineer",
    },
    {
      id: 2,
      title: "BlendGenAI",
      description: "AI-powered 3D model generation platform with Three.js viewer for real-time rendering, Meshy AI for model generation, and OpenAI for prompt refinement.",
      tech: ["React", "Three.js", "Meshy AI", "OpenAI API"],
      color: "#8b5cf6",
      role: "Full Stack Engineer",
    },
    {
      id: 3,
      title: "SciMedics",
      description: "Medical SaaS platform built with Next.js and Django. Backend-focused: survey workflows, automated report generation via Puppeteer, DRF APIs.",
      tech: ["Next.js", "Django", "DRF", "PostgreSQL"],
      color: "#06b6d4",
      role: "Backend Engineer",
    },
    {
      id: 4,
      title: "MarketSmart — Pursuit Data",
      description: "Next.js + Firebase platform scraping business data from 5 sites. Integrated Stripe, Algolia search, SendGrid email, role-aware dashboards with Redux Toolkit.",
      tech: ["Next.js", "Firebase", "Algolia", "Stripe"],
      color: "#10b981",
      role: "Full Stack Engineer",
    },
  ],

  contact: {
    email: "najiu1836@gmail.com",
    phone: "+92 342 497 6549",
    linkedin: "linkedin.com/in/najiullah",
    github: "github.com/najiullah",
  },

  experience: [
    {
      company: "Devflovv",
      role: "Associate Software Engineer",
      years: "Feb 2025 – Present",
    },
    {
      company: "BlendGenAI",
      role: "Full Stack Engineer",
      years: "2024 – 2025",
    },
    {
      company: "SciMedics",
      role: "Backend Engineer",
      years: "2024",
    },
    {
      company: "Fence & Deck / Ryan Homes",
      role: "Full Stack Engineer",
      years: "2024",
    },
  ],

  education: "Bachelors in Software Engineering – COMSATS University Lahore",
};
