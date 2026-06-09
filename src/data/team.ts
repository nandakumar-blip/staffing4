import { TeamMember, TimelineEvent } from '@/types';

export const team: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CEO & Founder',
    bio: 'With 20+ years in talent acquisition, Sarah founded ProTalent to bridge the gap between exceptional talent and forward-thinking companies. She has built a network spanning Fortune 500s and high-growth startups.',
    initials: 'SC',
    avatarGradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '2',
    name: 'Marcus Johnson',
    role: 'Head of Talent Acquisition',
    bio: 'Marcus brings 15 years of executive search experience with a specialization in technology and engineering roles. He has personally placed over 300 professionals at leading tech companies.',
    initials: 'MJ',
    avatarGradient: 'linear-gradient(135deg, #10b981, #059669)',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Client Relations Director',
    bio: 'Emily oversees all client partnerships and ensures every engagement delivers measurable ROI. Her background in HR consulting helps her design custom talent strategies for complex organizations.',
    initials: 'ER',
    avatarGradient: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
    linkedin: 'https://linkedin.com',
  },
  {
    id: '4',
    name: 'David Park',
    role: 'Technology Practice Lead',
    bio: 'A former software engineer turned recruiter, David understands technical talent from the inside. His deep domain knowledge enables him to evaluate candidates with precision that generalist recruiters can\'t match.',
    initials: 'DP',
    avatarGradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
    linkedin: 'https://linkedin.com',
  },
];

export const timeline: TimelineEvent[] = [
  {
    year: '2009',
    title: 'Founded in New York',
    description: 'Sarah Chen launches ProTalent with a simple mission: make hiring human again, matching people to roles where they truly belong.',
  },
  {
    year: '2013',
    title: 'Expanded to Tech Sector',
    description: 'Opened our dedicated technology practice and made 500+ placements in the first year, becoming a trusted partner for Silicon Valley firms.',
  },
  {
    year: '2017',
    title: 'National Footprint',
    description: 'Opened offices in San Francisco, Chicago, and Austin, growing to a team of 80 specialists serving clients across the United States.',
  },
  {
    year: '2020',
    title: 'Remote Staffing Launch',
    description: 'Pioneered remote-first recruitment practices, helping over 200 companies build distributed teams during the shift to remote work.',
  },
  {
    year: '2024',
    title: '5,000 Placements Milestone',
    description: 'Celebrated placing our 5,000th candidate — a milestone that represents thousands of careers transformed and companies strengthened.',
  },
];
