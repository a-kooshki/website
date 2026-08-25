// Stone Types
export type StoneCategory = 
  | 'marble'
  | 'travertine'
  | 'granite'
  | 'limestone'
  | 'onyx'
  | 'custom';

export interface Stone {
  id: string;
  name: string;
  category: StoneCategory;
  origin: string;
  description: string;
  colors: string[];
  finishes: string[];
  formats: string[];
  applications: string[];
  technicalSpecs: Record<string, string>;
  images: string[];
  featured: boolean;
}

// Project Types
export type ProjectCategory = 
  | 'residences'
  | 'hotels'
  | 'commercial'
  | 'government'
  | 'religious'
  | 'interior'
  | 'landscaping';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  architect: string;
  stoneUsed: string[];
  quantity: string;
  application: string;
  description: string;
  images: string[];
  year: number;
}

// Process Types
export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  order: number;
}

// Export Types
export interface ExportRegion {
  id: string;
  name: string;
  countries: string[];
  coordinates: { lat: number; lng: number };
}

// Form Types
export interface QuoteRequest {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  stoneType: StoneCategory | string;
  quantity: string;
  projectType: ProjectCategory | string;
  message: string;
  file?: File;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// Statistics Types
export interface Statistic {
  id: string;
  value: number | string;
  label: string;
  suffix?: string;
  prefix?: string;
}

// SEO Types
export interface SEOData {
  title: string;
  description: string;
  keywords: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
}
