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
  intro: `I've spent ${experienceLabel} building real-time, scalable interfaces with React, Next.js and TypeScript. Today I work on Ikshana, an AI video analytics platform, across its web app, monorepo and Android client.`,
  contactNote: "Have a role or a project in mind? Email is the fastest way to reach me.",
  summary: `Ankur Bhati is a frontend developer in Gurugram, India with ${experienceLabel} of experience building scalable React 19, Next.js and TypeScript applications, including real-time WebRTC video interfaces, centralized SSO and manifest-driven RBAC routing for the Ikshana AI video analytics platform at Intozi Tech.`,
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
      "Built a WebRTC stream manager that shares camera sessions across a tab, cutting duplicate connections by ~65% and making re-opens near-instant.",
      "Led the team's incremental JavaScript-to-TypeScript migration of a 175K-line React 19 codebase, with Zod validation and CI checks, reducing type bugs reaching QA by ~40%.",
      "Set up a Turborepo of 4 apps and 6 shared packages with centralized SSO, taking new-app auth from ~3 days to under 2 hours.",
      "Rebuilt routing as manifest-driven RBAC and license gating across 8 sections and 49 screens.",
      "Built the Android app with Expo and React Native, with live WebRTC feeds and push alerts that cut operator response time by ~50%.",
    ],
  },
];

const personalProjects: PersonalProject[] = [
  {
    id: "shalgam",
    name: "Shalgam",
    description:
      "An e-commerce storefront and admin console that share one component system, documented in Storybook.",
    technologies: [
      "React",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    links: [
      {
        kind: "storefront",
        label: "Storefront",
        href: "https://shalgam-app.vercel.app/",
      },
      {
        kind: "admin",
        label: "Admin",
        href: "https://shalgam-admin.vercel.app/",
      },
      {
        kind: "storybook",
        label: "Storybook",
        href: "https://shalgam-storybook.vercel.app/",
      },
      {
        kind: "github",
        label: "GitHub",
        href: "https://github.com/ankurbhati00/shalgam",
      },
    ],
  },
];

const skills: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: ["TypeScript", "React 19", "Next.js", "React Native", "Expo"],
  },
  {
    id: "state",
    label: "State & data",
    skills: ["TanStack Query", "Zustand", "Redux Toolkit", "WebRTC", "WebSockets"],
  },
  {
    id: "ui",
    label: "UI",
    skills: ["Tailwind CSS", "shadcn/ui", "Storybook", "React Flow", "ECharts"],
  },
  {
    id: "tooling",
    label: "Tooling",
    skills: ["Turborepo", "Vitest", "Vite", "Docker", "CI/CD"],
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
