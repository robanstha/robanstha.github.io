export interface PortfolioContent {
  site: SiteContent;
  profile: ProfileContent;
  nav: NavItem[];
  hero: HeroContent;
  about: AboutContent;
  experience: ExperienceContent;
  skills: SkillsContent;
  work: WorkContent;
  education: EducationContent;
  recommendations: RecommendationsContent;
  contact: ContactContent;
  footer: FooterContent;
}

export interface SiteContent {
  title: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  theme: {
    default: 'dark' | 'light';
    allowToggle: boolean;
  };
  analytics?: AnalyticsContent;
}

export interface AnalyticsContent {
  provider: 'google' | string;
  measurementId?: string;
  trackLocal?: boolean;
}

export interface ProfileContent {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  role: string;
  headline: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  showPhone: boolean;
  photo: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'linkedin' | 'github' | 'email' | string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroContent {
  eyebrow: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  stats: StatItem[];
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface AboutContent {
  kicker: string;
  title: string;
  paragraphs: string[];
  principles: Principle[];
}

export interface Principle {
  title: string;
  body: string;
}

export interface ExperienceContent {
  kicker: string;
  title: string;
  intro: string;
  roles: Role[];
}

export interface Role {
  company: string;
  title: string;
  location: string;
  start: string;
  end: string;
  current: boolean;
  summary?: string;
  highlights?: string[];
  stack: string[];
}

export interface SkillsContent {
  kicker: string;
  title: string;
  groups: SkillGroup[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface WorkContent {
  kicker: string;
  title: string;
  intro: string;
  projects: Project[];
}

export interface Project {
  name: string;
  year: string;
  summary: string;
  href: string;
  tags: string[];
}

export interface EducationContent {
  kicker: string;
  title: string;
  schools: School[];
  certificates: Certificate[];
  languages: string[];
  volunteer: VolunteerItem[];
}

export interface School {
  school: string;
  credential: string;
  years: string;
  detail: string;
  location: string;
}

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
}

export interface VolunteerItem {
  role: string;
  org: string;
  years: string;
}

export interface RecommendationsContent {
  kicker: string;
  title: string;
  items: Recommendation[];
}

export interface Recommendation {
  quote: string;
  name: string;
  role: string;
}

export interface ContactContent {
  kicker: string;
  title: string;
  body: string;
  ctaLabel: string;
}

export interface FooterContent {
  note: string;
  copyright: string;
}
