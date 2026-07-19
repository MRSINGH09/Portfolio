import {
  Award,
  BadgeCheck,
  BookOpen,
  Brain,
  Code2,
  Database,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Rocket,
  Server,
  Sparkles,
  TerminalSquare,
  Trophy,
  Wrench,
} from "lucide-react";

export const socials = [
  { label: "GitHub", href: "https://github.com/MRSINGH09", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-singh-199ba6190/", icon: Linkedin },
  { label: "Email", href: "abhisheksingh3586@gmail.com", icon: Mail },
];

export const stats = [
  { value: 20, suffix: "+", label: "Production-ready builds" },
  { value: 12, suffix: "+", label: "Core technologies" },
  { value: 95, suffix: "+", label: "Performance mindset" },
];

export const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Analyttica Datalab",
    period: "March 2025 - Present",
    detail:
      "Building responsive product interfaces, API-led features, and developer-focused workflows with React, Next.js, TypeScript, and Node.js.",
  },
  {
    role: "Full-Stack Developer",
    company: "Mountblue Technologies",
    period: "Nov 2024 - Feb 2025",
    detail:
      "Shipped portfolio-grade apps with authentication, dashboards, real-time flows, database modeling, and polished UI systems.",
  },
  {
    role: "Open Source Learner",
    company: "Community & Practice",
    period: "Ongoing",
    detail:
      "Exploring better architecture, accessibility, testing, API contracts, and performance habits through hands-on work.",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    icon: Layers3,
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Material UI", "Redux Toolkit"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "Hono", "REST APIs", "JWT Authentication", "WebSockets"],
  },
  {
    title: "Database",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "Prisma", "Firebase"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Linux", "VS Code", "npm", "OpenAPI", "Swagger", "Jest"],
  },
];

export const projects = [
  {
    title: "Realtime Collaboration Dashboard",
    tag: "Full-stack product",
    description:
      "A polished team dashboard with live activity streams, role-aware UI, analytics cards, and clean API boundaries.",
    stack: ["Next.js", "WebSockets", "Prisma", "PostgreSQL"],
    icon: Rocket,
  },
  {
    title: "Developer API Console",
    tag: "DX platform",
    description:
      "Interactive REST playground with OpenAPI-driven docs, auth flows, request history, and keyboard-first navigation.",
    stack: ["React", "OpenAPI", "JWT", "Tailwind"],
    icon: TerminalSquare,
  },
  {
    title: "AI Learning Tracker",
    tag: "Personal system",
    description:
      "A focused learning OS for tracking goals, notes, streaks, and project-based progress across modern web topics.",
    stack: ["TypeScript", "Firebase", "Zod", "Framer"],
    icon: Brain,
  },
];

export const learning = [
  { title: "System Design", detail: "Scalable APIs, caching, background jobs, and operational thinking.", icon: Code2 },
  { title: "Advanced Next.js", detail: "Server Components, streaming, metadata, and high-performance routing.", icon: Sparkles },
  { title: "Testing Depth", detail: "Jest, integration coverage, accessibility checks, and robust form validation.", icon: BookOpen },
];

export const achievements = [
  { title: "Production Quality", detail: "Designing apps with accessibility, SEO, responsiveness, and performance as defaults.", icon: BadgeCheck },
  { title: "Consistent Builder", detail: "Turning learning into shipped interfaces, APIs, and reusable implementation patterns.", icon: Trophy },
  { title: "Modern Stack Fluency", detail: "Comfortable across React, Next.js, Node.js, databases, and developer tooling.", icon: Award },
];
