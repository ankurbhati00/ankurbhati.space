import { formatExperienceLabel } from "@/lib/dates";
import type {
  Education,
  Experience,
  NavLink,
  PersonalProject,
  Portfolio,
  Profile,
  SkillGroup,
  SocialLink,
} from "./types";

/*
 * Single source of truth for everything shown on the site. Update this file
 * when the resume changes; the UI components only read from it. Keep it
 * short: one line per highlight, one sentence per project.
 */

const CAREER_START = "2024-01";
const experienceLabel = formatExperienceLabel(CAREER_START);

const profile: Profile = {
  name: "Ankur Bhati",
  role: "Frontend Developer",
  company: "Intozi Tech",
  location: "Gurugram, India",
  email: { user: "ankurbhati9027", domain: "gmail.com" },
  phone: "+91 90275 54085",
  careerStart: CAREER_START,
  coreStack: ["React", "Next.js", "TypeScript"],
  headline: "Building real-time frontends for AI video analytics.",
  intro: `I've spent ${experienceLabel} building real-time, scalable interfaces with React, Next.js and TypeScript. Today I work on Ikshana, an AI video analytics platform, across its web apps, shared monorepo and SSO.`,
  contactNote: "Have a role or a project in mind? Email is the fastest way to reach me.",
  summary: `Ankur Bhati is a frontend developer in Gurugram, India with ${experienceLabel} of experience building scalable web and monorepo applications with React 19, Next.js and TypeScript, including real-time video interfaces, centralized SSO, manifest-driven RBAC routing and reusable UI design systems for the Ikshana AI video analytics platform at Intozi Tech.`,
};

const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/ankurbhati00" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/ankur-bhati",
  },
];

const navLinks: NavLink[] = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const experience: Experience[] = [
  {
    id: "intozi-tech",
    company: "Intozi Tech",
    role: "Frontend Developer",
    startDate: CAREER_START,
    endDate: null,
    highlights: [
      "Built a runtime component injection system that compiles cloud-hosted JSX with Babel and mounts it into predefined app slots, gated by license key with zero cross-client leakage, cutting rollouts from ~2 days to under 15 minutes.",
      "Led an incremental JavaScript-to-TypeScript migration of a 175K-line React 19 codebase, with strict compiler rules, Zod runtime validation, shared domain types and CI checks, reducing type and null-access bugs reaching QA by ~40%.",
      "Built the Ikshana Cloud Turborepo (4 apps, 6 shared packages) and a centralized SSO service and auth provider with redirect/popup login and token refresh, used across 3 apps, taking new-app auth from ~3 days to under 2 hours.",
      "Rebuilt routing as manifest-driven RBAC and license gating across 8 sections and 49 screens, and led the React 19, Tailwind v4 and design-token migrations.",
    ],
  },
];

const personalProjects: PersonalProject[] = [
  {
    id: "duck-duck-chat",
    name: "Duck Duck Chat",
    description:
      "Chat with your PDF and Word files: a RAG pipeline streams back answers with clickable citations that open the source in the app, and a one-click guest demo lets you try it.",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Vercel AI SDK",
      "OpenRouter",
      "Drizzle ORM",
      "Turso",
      "NextAuth",
      "Zustand",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    links: [
      {
        kind: "demo",
        label: "Live demo",
        href: "https://duck-duck-chat.vercel.app/",
      },
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ankurbhati00/duck-duck-chat",
      },
    ],
  },
];

const skills: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React 19",
      "Next.js",
      "React Native",
      "HTML5",
      "CSS3",
    ],
  },
  {
    id: "state",
    label: "State & data",
    skills: [
      "TanStack Query",
      "Zustand",
      "Redux Toolkit",
      "Context API",
      "REST APIs",
      "WebSockets",
      "SSO / OAuth2 / JWT",
      "RBAC",
    ],
  },
  {
    id: "ui",
    label: "UI",
    skills: [
      "Tailwind CSS v4",
      "shadcn/ui",
      "Ant Design",
      "Storybook",
      "React Flow",
      "Apache ECharts",
      "Responsive design",
    ],
  },
  {
    id: "tooling",
    label: "Tooling",
    skills: [
      "Turborepo",
      "Vitest",
      "React Testing Library",
      "Vite",
      "Webpack",
      "Babel",
      "Docker",
      "CI/CD",
      "Git",
      "GitHub",
      "Bitbucket",
    ],
  },
];

const education: Education[] = [
  {
    degree: "Master of Computer Applications",
    institution: "Dr. A.P.J. Abdul Kalam Technical University",
    endDate: null,
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Chaudhary Charan Singh University",
    location: "Meerut",
    startDate: "2018-06",
    endDate: "2021-08",
  },
];

export const portfolio: Portfolio = {
  profile,
  socialLinks,
  navLinks,
  experience,
  personalProjects,
  skills,
  education,
};
