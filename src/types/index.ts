export interface SkillCategory {
  id: string;
  filterKey: 'Cloud' | 'Networking' | 'Linux' | 'ITSM' | 'Remote' | 'Security';
  title: string;
  subtitle: string;
  accent: string;
  iconName: 'cloud' | 'network' | 'terminal' | 'layers' | 'monitor' | 'shield';
  spanClass: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  status: 'ACTIVE' | 'COMPLETED';
  tag: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  code?: string;
  featured: boolean;
  description: string;
  badgeText: string;
}

export interface ToastMessage {
  id: number;
  title: string;
  description: string;
  tone: 'cyan' | 'emerald' | 'amber';
}

export interface BgTheme {
  id: string;
  name: string;
  mode: 'light' | 'dark';
  bg: string;
  panel: string;
  swatch: string;
  glowA: string;
  glowB: string;
}
