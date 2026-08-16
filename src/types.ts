export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  highlights: string[];
  skills: string[];
  metrics: { label: string; value: string }[];
  description: string;
}

export interface ReelItem {
  id: string;
  brand: string;
  campaign: string;
  description: string;
  reelUrl: string;
  videoUrl?: string;
  posterUrl: string;
  views?: string;
  category?: string;
}

export interface ToolItem {
  name: string;
  category: string;
  proficiency: number; // percentage
  iconName: string;
  logoUrl?: string;
  useCase: string;
  color: string;
}
