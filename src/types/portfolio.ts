export interface ProfileInfo {
  name: string;
  title: string;
  headline: string;
  bio: string;
  availabilityStatus: 'available' | 'limited' | 'booked';
  availabilityText: string;
  location: string;
  timezone: string;
  yearsExperience: number;
  organizationsSupported: number;
  industriesCovered: number;
  keySystems: string;
  avatarUrl: string;
  email: string;
  phone: string;
  address: string;
  linkedinUrl: string;
  noticePeriod: string;
  workAuthorization: string;
  openToRelocate: boolean;
  clientNameTarget?: string; // Personalizes the portfolio for a specific employer/recruiter
}

export interface ProjectMetric {
  label: string;
  value: string;
  description: string;
}

export interface ProjectDeliverable {
  name: string;
  detail: string;
}

/** A role held during Edgar's career, presented as a case study */
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  clientName: string;
  clientLogoText: string;
  year: string;
  category: string;
  tags: string[];
  coverImage: string;
  employmentType: string;
  location: string;
  problem: string;
  solution: string;
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  deliverables: ProjectDeliverable[];
  techStack: { name: string; role: string; category: 'leadership' | 'analytics' | 'operations' | 'commercial' }[];
  beforeAfter?: {
    title: string;
    beforeText: string;
    beforeMetric: string;
    afterText: string;
    afterMetric: string;
  };
  featured: boolean;
}

/** A core professional capability Edgar brings to an employer */
export interface CapabilityArea {
  id: string;
  title: string;
  tagline: string;
  iconName: string;
  proficiency: 'Expert' | 'Advanced' | 'Proficient';
  yearsApplied: number;
  toolsUsed: string;
  idealFor: string;
  deliverables: string[];
  popular?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  company: string;
  period: string;
  metricHighlight: string;
  description: string;
  category: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Availability' | 'Experience' | 'Work Style' | 'Logistics';
}

export interface ProcessStep {
  step: number;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
  clientCommitment: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    years: number;
    highlight: string;
  }[];
}

export interface EducationItem {
  school: string;
  location: string;
  credential: string;
  period: string;
  focus: string;
}
