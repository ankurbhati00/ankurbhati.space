export type SocialId = "github" | "linkedin" | "mail";

export interface SocialLink {
  id: SocialId;
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: `#${string}`;
}

export interface Profile {
  name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  /** Kept for completeness; not rendered by default. */
  phone: string;
  /** "YYYY-MM" of the first professional role. Drives the experience figure. */
  careerStart: string;
  coreStack: string[];
  /** Short status shown above the hero headline. */
  status: string;
  headline: string;
  intro: string;
  about: string[];
  contactNote: string;
  /** Used for the SEO description. */
  summary: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface ProfessionalProject {
  id: string;
  name: string;
  category: string;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export interface Experience {
  id: string;
  company: string;
  companyShort: string;
  role: string;
  location: string;
  /** "YYYY-MM" */
  startDate: string;
  /** "YYYY-MM", or null while ongoing. */
  endDate: string | null;
  summary: string;
  highlights: string[];
  projects: ProfessionalProject[];
}

export type ProjectLinkKind = "storefront" | "admin" | "storybook" | "github";

export interface ProjectLink {
  kind: ProjectLinkKind;
  label: string;
  href: string;
}

export interface PersonalProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  links: ProjectLink[];
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  /** "YYYY-MM" */
  startDate: string;
  /** "YYYY-MM" */
  endDate: string;
}

export type ApproachIcon =
  | "components"
  | "server-state"
  | "client-state"
  | "rendering"
  | "responsive"
  | "monorepo";

export interface ApproachItem {
  id: string;
  icon: ApproachIcon;
  title: string;
  description: string;
}

export interface Portfolio {
  profile: Profile;
  socialLinks: SocialLink[];
  navLinks: NavLink[];
  quickFacts: QuickFact[];
  experience: Experience[];
  personalProjects: PersonalProject[];
  skills: SkillGroup[];
  approach: ApproachItem[];
  education: Education[];
}
