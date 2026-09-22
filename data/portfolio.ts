import { formatExperienceLabel } from "@/lib/dates";
import type {
  ApproachItem,
  Education,
  Experience,
  NavLink,
  PersonalProject,
  Portfolio,
  Profile,
  QuickFact,
  SkillGroup,
  SocialLink,
} from "./types";

/*
 * Single source of truth for everything shown on the site. Update this file
 * when the resume changes; the UI components only read from it.
 */

const CAREER_START = "2024-01";
const experienceLabel = formatExperienceLabel(CAREER_START);

const profile: Profile = {
  name: "Ankur Bhati",
  role: "Frontend Developer",
  company: "Intozi Tech",
  location: "Gurugram, India",
  email: "ankurbhati9027@gmail.com",
  phone: "+91 90275 54085",
  careerStart: CAREER_START,
  coreStack: ["React", "Next.js", "TypeScript"],
  status: "Frontend Developer at Intozi Tech",
  headline: "Building scalable frontends for AI and ML platforms.",
  intro: `I'm Ankur Bhati, a frontend developer with ${experienceLabel} of experience. At Intozi Tech I build the interfaces for Ikshana, an AI video analytics platform, an MLOps platform for model training, and a centralized SSO system, with React, Next.js and TypeScript.`,
  about: [
    "I'm a frontend developer based in Gurugram, India. Since January 2024 I've worked at Intozi Tech, building and maintaining the frontends for Ikshana, an AI video analytics platform; MLOps, a platform for training and managing machine-learning models; and Intozi Auth, the centralized SSO system used across the company's internal applications.",
    "My work centres on React, Next.js and TypeScript: reusable component architecture, server-state management with TanStack Query, and interfaces that stay responsive as products grow. Outside work I built Shalgam, an e-commerce storefront and admin dashboard that applies the same architecture end to end.",
  ],
  contactNote:
    "I'm based in Gurugram, India. Whether it's a frontend role, a product you're building, or a question about how any of the work above was put together, email is the fastest way to reach me.",
  summary: `Ankur Bhati is a frontend developer in Gurugram, India with ${experienceLabel} of experience building scalable React, Next.js and TypeScript applications, including AI video analytics, MLOps and SSO platforms at Intozi Tech.`,
};

const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/ankurbhati00" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/ankur-bhati",
  },
  { id: "mail", label: "Email", href: `mailto:${profile.email}` },
];

const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const quickFacts: QuickFact[] = [
  { label: "Experience", value: experienceLabel },
  { label: "Primary focus", value: "Frontend engineering" },
  { label: "Core stack", value: profile.coreStack.join(" · ") },
  { label: "Location", value: profile.location },
];

const experience: Experience[] = [
  {
    id: "intozi-tech",
    company: "Intozi Tech Pvt. Ltd.",
    companyShort: "Intozi Tech",
    role: "Frontend Developer",
    location: "Sector 49, Gurugram, Haryana",
    startDate: CAREER_START,
    endDate: null,
    summary:
      "Building and maintaining the frontends for three internal products: Ikshana, an AI video analytics platform; MLOps, a platform for training and managing machine-learning models; and Intozi Auth, the centralized SSO system that connects them.",
    highlights: [],
    projects: [
      {
        id: "ikshana",
        name: "Ikshana",
        category: "AI video analytics platform",
        summary:
          "Enterprise video analytics platform where I built the interactive workflow configuration and monitoring experience.",
        contributions: [
          "Developed interactive workflow configuration and monitoring features with React Flow.",
          "Built and maintained the application frontend with React.js, TypeScript and Tailwind CSS.",
          "Optimized data fetching and caching with TanStack Query to keep the interface responsive.",
        ],
        technologies: [
          "React.js",
          "TypeScript",
          "React Flow",
          "TanStack Query",
          "Tailwind CSS",
        ],
      },
      {
        id: "mlops",
        name: "MLOps",
        category: "Machine-learning operations platform",
        summary:
          "Production web app for the machine-learning model lifecycle, built with Next.js and server-side rendering.",
        contributions: [
          "Built the frontend interfaces for model training and management.",
          "Implemented SSR and ISR with Next.js and TypeScript for a production-grade web app.",
          "Designed reusable, modular UI components aligned with a scalable frontend architecture.",
        ],
        technologies: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "SSR / ISR",
        ],
      },
      {
        id: "intozi-auth",
        name: "Intozi Auth",
        category: "Centralized authentication",
        summary:
          "Centralized authentication system providing Single Sign-On across Intozi's internal applications.",
        contributions: [
          "Developed the centralized SSO authentication system with React and TypeScript.",
          "Enabled authentication across Ikshana, MLOps and other internal applications.",
          "Integrated the apps within a monorepo with shared authentication and reusable components.",
        ],
        technologies: ["React.js", "TypeScript", "shadcn/ui", "SSO"],
      },
    ],
  },
];

const personalProjects: PersonalProject[] = [
  {
    id: "shalgam",
    name: "Shalgam",
    tagline: "E-commerce Storefront & Admin Dashboard",
    description:
      "A responsive e-commerce storefront and a companion admin dashboard, built as a personal project to apply a production-style frontend architecture end to end: reusable React and TypeScript components, TanStack Query for server state and Zustand for client state, shared across both applications.",
    highlights: [
      "Responsive storefront with reusable React/TypeScript components and structured product, cart and shopping workflows.",
      "Admin dashboard with reusable interfaces for managing products, categories, orders and storefront operations.",
      "TanStack Query for server-state management: API caching, mutations, loading states and error handling, with the architecture prepared for backend integration.",
      "Zustand for client state and shared UI primitives that keep behaviour and design consistent across the storefront and admin.",
      "Shared component library documented in Storybook.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Zustand",
      "TanStack Query",
      "shadcn/ui",
      "Tailwind CSS",
      "Storybook",
    ],
    links: [
      {
        kind: "storefront",
        label: "Storefront",
        href: "https://shalgam-app.vercel.app/",
      },
      {
        kind: "admin",
        label: "Admin panel",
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
    id: "languages",
    label: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    id: "frameworks",
    label: "Frameworks",
    skills: ["React.js", "Next.js", "React Native", "Expo"],
  },
  {
    id: "state",
    label: "State & Data",
    skills: ["TanStack Query", "Zustand", "Redux Toolkit", "React Context API"],
  },
  {
    id: "ui",
    label: "UI",
    skills: ["Tailwind CSS", "shadcn/ui", "Ant Design", "Storybook"],
  },
  {
    id: "visualization",
    label: "Visualization",
    skills: ["React Flow", "Apache ECharts"],
  },
  {
    id: "tools",
    label: "Developer Tools",
    skills: ["Git", "GitHub", "Version Control"],
  },
];

const approach: ApproachItem[] = [
  {
    id: "components",
    icon: "components",
    title: "Reusable components",
    description:
      "Modular UI components designed to be shared across applications, so new screens compose existing pieces instead of rebuilding them.",
  },
  {
    id: "server-state",
    icon: "server-state",
    title: "Server state, handled deliberately",
    description:
      "TanStack Query for fetching, caching, mutations, loading and error states, cutting unnecessary network requests and keeping the UI responsive.",
  },
  {
    id: "client-state",
    icon: "client-state",
    title: "Predictable client state",
    description:
      "Zustand, Redux Toolkit and React Context for client state, kept separate from server data so each piece has a clear owner.",
  },
  {
    id: "rendering",
    icon: "rendering",
    title: "Rendering and performance",
    description:
      "Next.js with SSR and ISR where they fit, and careful API usage, so production apps load fast and stay fast.",
  },
  {
    id: "responsive",
    icon: "responsive",
    title: "Responsive by default",
    description:
      "Interfaces built with Tailwind CSS and shadcn/ui that hold up across screen sizes, from operations dashboards to phones.",
  },
  {
    id: "monorepo",
    icon: "monorepo",
    title: "Shared architecture",
    description:
      "Monorepo setups that integrate multiple applications with shared authentication and common components.",
  },
];

const education: Education[] = [
  {
    degree: "Bachelor of Computer Application (BCA)",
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
  quickFacts,
  experience,
  personalProjects,
  skills,
  approach,
  education,
};
