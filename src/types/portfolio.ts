/**
 * Core identity and academic telemetry for the portfolio owner.
 */
export interface IdentityProfile {
  /** Full display name (e.g., "S Nithish"). */
  name: string;
  /** Primary handle or callsign (e.g., "Nithish-00810"). */
  handle: string;
  /** Current role or primary discipline headline. */
  role: string;
  /** Operational availability or HUD status indicator. */
  status: string;
  /** Institution or university name. */
  university: string;
  /** Current academic year or graduation cohort. */
  year: string;
  /** Concise operator bio / mission statement. */
  bio: string;
  /** Key technical domains and focus areas. */
  focusAreas: string[];
}

/**
 * Individual technical capability entry within a skill group.
 */
export interface SkillItem {
  /** Skill, tool, language, or framework name. */
  name: string;
  /** Short classification tag or HUD badge label. */
  tag: string;
  /** Proficiency or readiness status label (e.g., "CORE", "ACTIVE", "EXPLORING"). */
  status: string;
}

/**
 * Categorized group of related technical skills.
 */
export interface SkillGroup {
  /** Unique identifier for the skill group. */
  id: string;
  /** Human-readable category heading. */
  category: string;
  /** Optional monospace HUD index or module label. */
  code?: string;
  /** Ordered list of skills belonging to this category. */
  items: SkillItem[];
}

/**
 * Portfolio project dossier entry.
 */
export interface ProjectEntry {
  /** Unique identifier for the project. */
  id: string;
  /** Monospace HUD codename or operation identifier. */
  codeName: string;
  /** Display title of the project. */
  title: string;
  /** Project classification or domain category. */
  category: string;
  /** Concise technical summary of the project. */
  summary: string;
  /** Key architectural highlights, features, or outcomes. */
  highlights: string[];
  /** Primary technologies, languages, and tools used. */
  techStack: string[];
  /** Source repository URL. */
  repoUrl: string;
  /** Optional live deployment or demo URL. */
  liveUrl?: string;
  /** Project lifecycle status (e.g., "DEPLOYED", "ACTIVE", "ARCHIVED"). */
  status: string;
}

/**
 * External communications or social channel link.
 */
export interface SocialLink {
  /** Display label for the channel. */
  label: string;
  /** Username, handle, or display identifier. */
  handle: string;
  /** Destination URL. */
  url: string;
  /** Optional platform key for icon mapping. */
  platform?: string;
}

/**
 * Direct contact and external channel telemetry.
 */
export interface CommsProfile {
  /** Primary contact email address. */
  email: string;
  /** GitHub username handle. */
  githubHandle: string;
  /** Full GitHub profile URL. */
  githubUrl: string;
  /** Additional social or professional links. */
  socials: SocialLink[];
}

/**
 * Root portfolio telemetry contract consumed across HUD views.
 */
export interface PortfolioData {
  /** Operator identity and academic profile. */
  identity: IdentityProfile;
  /** Categorized technical skill matrices. */
  skills: SkillGroup[];
  /** Project dossiers and build artifacts. */
  projects: ProjectEntry[];
  /** Communications and external links. */
  comms: CommsProfile;
}
