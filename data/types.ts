export type SocialId = "github" | "linkedin";

/**
 * Stored in two parts so the full address never appears in the source or the
 * page HTML; it is put together in the browser only when a visitor uses it.
 */
export interface EmailAddress {
  user: string;
  domain: string;
}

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
  email: EmailAddress;
  /** Kept for completeness; not rendered by default. */
  phone: string;
  /** "YYYY-MM" of the first professional role. Drives the experience figure. */
  careerStart: string;
  /** Shown as pills on the Open Graph image. */
  coreStack: string[];
  /** Used on the Open Graph image. */
  headline: string;
  intro: string;
  contactNote: string;
  /** Used for the SEO description. */
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  /** "YYYY-MM" */
  startDate: string;
  /** "YYYY-MM", or null while ongoing. */
  endDate: string | null;
  /** One line each; lead with what was built, end with the result. */
  highlights: string[];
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
  /** One sentence. */
  description: string;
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
  location?: string;
  /** "YYYY-MM". Omit to show only the status (e.g. a degree in progress). */
  startDate?: string;
  /** "YYYY-MM", or null while in progress. */
  endDate: string | null;
}

export interface Portfolio {
  profile: Profile;
  socialLinks: SocialLink[];
  navLinks: NavLink[];
  experience: Experience[];
  personalProjects: PersonalProject[];
  skills: SkillGroup[];
  education: Education[];
}
