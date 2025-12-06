import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'سكني' | 'تجاري' | 'طبي' | 'صناعي';
  image: string;
  location: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}