export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Hybrid';
  category: string;
  categoryColor: string;
  description: string;
  posted: string;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  type: 'employer' | 'candidate';
  rating: number;
  initials: string;
  avatarColor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  avatarGradient: string;
  linkedin?: string;
}

export interface JobCategory {
  id: string;
  name: string;
  count: number;
  icon: string;
  accentColor: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}
