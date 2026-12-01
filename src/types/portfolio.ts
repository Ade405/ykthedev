export type CardTheme = 'cream' | 'sage' | 'cobalt' | 'sand';

export type SkillCategory =
  | 'Programming Languages'
  | 'Frameworks & Libraries'
  | 'Databases & Backend'
  | 'Other Technical Skills'
  | 'Areas of Strength'
  | 'Development Tools';

export interface ProfileContent {
  fullName: string;
  firstName: string;
  lastName: string;
  badgeCode: string;
  title: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSupporting: string;
  primaryCta: string;
  secondaryCta: string;
  location: string;
  availability: string;
  portraitUrl: string;
  cvUrl: string;
  cvLabel: string;
  email: string;
  phone: string;
  whatsapp: string;
  github: string;
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  clientTrackRecord: string;
  positioningHighlights: string[];
}

export interface ProjectFeatureGroup {
  group: string;
  items: string[];
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  storage_path: string | null;
  caption: string;
  alt_text: string;
  is_primary: boolean;
  sort_order: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  code_number: string;
  title: string;
  classification: string;
  project_type: string;
  institution_or_client: string | null;
  short_description: string;
  editorial_tagline: string;
  problem_solved: string;
  role_title: string;
  contributions: string[];
  technologies: string[];
  features: ProjectFeatureGroup[];
  technical_details: string[];
  live_url: string | null;
  github_url: string | null;
  status: string;
  card_theme: CardTheme;
  cover_image_url: string | null;
  is_placeholder_visual: boolean;
  placeholder_note: string | null;
  featured: boolean;
  sort_order: number;
  images?: ProjectImage[];
}

export interface SkillItem {
  id: string;
  category: SkillCategory;
  name: string;
  level_label: string | null;
  sort_order: number;
}

export interface ServiceItem {
  id: string;
  service_group: 'software_development' | 'digital_marketing';
  title: string;
  description: string;
  deliverables: string[];
  quotation_note: string;
  is_active: boolean;
  sort_order: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  period_label: string;
  track_note: string | null;
  responsibilities: string[];
  is_primary_software_role: boolean;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  short_name: string | null;
  qualification: string;
  completion_year: string;
  grade: string | null;
  cgpa: string | null;
  notes: string | null;
  certificate_url: string | null;
  sort_order: number;
}

export interface EngineeringChallenge {
  id: string;
  code: string;
  projectContext: string;
  title: string;
  problem: string;
  approach: string;
  solution: string;
  tags: string[];
}

export interface ProcessStage {
  number: string;
  eyebrow: string;
  verb: string;
  subtitle: string;
  stageTitle: string;
  description: string;
  pillars: string[];
  tint: 'cream' | 'sage' | 'lavender' | 'peach' | 'sand';
}

export interface AnalyticsEventRecord {
  id: string;
  page_path: string;
  section_id: string | null;
  visitor_session_hash: string;
  referrer_host: string | null;
  device_category: 'desktop' | 'tablet' | 'mobile';
  created_at: string;
}

export interface PortfolioState {
  profile: ProfileContent;
  about: AboutContent;
  projects: ProjectItem[];
  skills: SkillItem[];
  services: ServiceItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  dbConnected: boolean;
  schemaReady: boolean;
}
