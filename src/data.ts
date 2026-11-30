import type { Engagement, Sponsor, TrackedItem } from './types';

export const ENGAGEMENTS: Engagement[] = ['Class project', 'Guest speaker', 'Case study', 'Site visit'];

export const REQUEST_STAGES = ['Submitted', 'In review', 'Sponsor contacted', 'Confirmed'];
export const SUBMISSION_STAGES = ['Submitted', 'In review', 'Approved', 'Listed'];

export const TERMS = ['Spring 2027', 'Summer 2027', 'Fall 2027'];

export const SPONSORS: Sponsor[] = [
  {
    id: 'acme',
    name: 'Acme Industries',
    industry: 'Manufacturing',
    location: 'Waltham, MA',
    size: '1,000–5,000',
    website: 'acme.example.com',
    availability: 'Available',
    engagement: ['Class project', 'Site visit', 'Guest speaker'],
    topics: ['Operations', 'Supply chain', 'Lean'],
    about:
      'Acme designs and builds industrial components for aerospace and medical devices. Their operations team has partnered with faculty on process-improvement projects for several years.',
    projectIdeas: [
      'Reduce changeover time on a high-mix production line',
      'Build a demand forecast for spare-parts inventory',
      'Evaluate nearshoring options for a key supplier',
    ],
    pastCourses: ['OM 310 Operations Management', 'GB 214 Business Analytics'],
    contact: { name: 'Dana Whitfield', title: 'Director, Operations Excellence', email: 'dana.w@acme.example.com' },
  },
  {
    id: 'blue-fluid',
    name: 'Blue Fluid Co.',
    industry: 'Consumer goods',
    location: 'Boston, MA',
    size: '200–500',
    website: 'bluefluid.example.com',
    availability: 'Limited',
    engagement: ['Class project', 'Case study'],
    topics: ['Marketing', 'Brand strategy', 'Consumer research'],
    about:
      'Blue Fluid is a fast-growing beverage brand selling direct-to-consumer and through regional grocers. Their marketing team is looking for fresh student perspective on Gen Z audiences.',
    projectIdeas: ['Launch plan for a new flavor line', 'Social campaign measurement framework'],
    pastCourses: ['MK 300 Marketing Strategy'],
    contact: { name: 'Priya Raman', title: 'Head of Brand', email: 'priya@bluefluid.example.com' },
  },
  {
    id: 'delta',
    name: 'Delta Inc.',
    industry: 'Technology',
    location: 'Cambridge, MA',
    size: '500–1,000',
    website: 'delta.example.com',
    availability: 'Available',
    engagement: ['Class project', 'Guest speaker'],
    topics: ['Data science', 'Product', 'UX research'],
    about:
      'Delta builds workflow software for mid-size finance teams. Product and data teams regularly host student projects and speak in analytics courses.',
    projectIdeas: ['Churn prediction model', 'Usability study of onboarding flow', 'Pricing page A/B test design'],
    pastCourses: ['CS 350 Machine Learning', 'IDCC 250 UX Design'],
    contact: { name: 'Marcus Lee', title: 'VP Product', email: 'marcus.lee@delta.example.com' },
  },
  {
    id: 'northwind',
    name: 'Northwind Analytics',
    industry: 'Technology',
    location: 'Remote',
    size: '50–200',
    website: 'northwind.example.com',
    availability: 'Limited',
    engagement: ['Case study', 'Guest speaker'],
    topics: ['Data visualization', 'BI', 'SQL'],
    about: 'Northwind is a boutique analytics consultancy helping nonprofits make sense of their data.',
    projectIdeas: ['Dashboard redesign for a food bank network'],
    pastCourses: ['CS 150 Intro to Data'],
    contact: { name: 'Elena Ortiz', title: 'Principal', email: 'elena@northwind.example.com' },
  },
  {
    id: 'harbor',
    name: 'Harbor Health Partners',
    industry: 'Healthcare',
    location: 'Worcester, MA',
    size: '5,000+',
    website: 'harborhealth.example.com',
    availability: 'Available',
    engagement: ['Class project', 'Site visit', 'Case study'],
    topics: ['Healthcare admin', 'Process improvement', 'Finance'],
    about:
      'Harbor Health operates community hospitals and clinics across central Massachusetts, with a strong focus on patient-experience improvements.',
    projectIdeas: ['Patient wait-time analysis', 'Cost model for telehealth expansion'],
    pastCourses: ['HS 320 Health Systems', 'FI 305 Corporate Finance'],
    contact: { name: 'Robert Chen', title: 'Chief Strategy Officer', email: 'rchen@harborhealth.example.com' },
  },
  {
    id: 'lumen',
    name: 'Lumen Retail Group',
    industry: 'Retail',
    location: 'Providence, RI',
    size: '1,000–5,000',
    website: 'lumenretail.example.com',
    availability: 'Unavailable',
    engagement: ['Guest speaker'],
    topics: ['Merchandising', 'E-commerce'],
    about: 'Lumen runs a portfolio of specialty home-goods stores. Currently at capacity for the coming term.',
    projectIdeas: ['Omnichannel inventory visibility'],
    pastCourses: ['MK 220 Retail Management'],
    contact: { name: 'Sasha Novak', title: 'Talent Partner', email: 'snovak@lumenretail.example.com' },
  },
  {
    id: 'summit',
    name: 'Summit Financial',
    industry: 'Financial services',
    location: 'Boston, MA',
    size: '5,000+',
    website: 'summitfin.example.com',
    availability: 'Available',
    engagement: ['Case study', 'Guest speaker', 'Class project'],
    topics: ['Fintech', 'Risk', 'Accounting'],
    about: 'Summit is a regional wealth-management firm investing heavily in digital advice tools.',
    projectIdeas: ['Robo-advisor feature benchmarking', 'Fraud signal exploration'],
    pastCourses: ['FI 410 Fintech', 'AC 340 Audit'],
    contact: { name: 'Gwen Adair', title: 'Campus Relations Lead', email: 'gadair@summitfin.example.com' },
  },
  {
    id: 'greenleaf',
    name: 'GreenLeaf Energy',
    industry: 'Energy',
    location: 'Lowell, MA',
    size: '200–500',
    website: 'greenleaf.example.com',
    availability: 'Available',
    engagement: ['Class project', 'Site visit'],
    topics: ['Sustainability', 'Policy', 'Finance'],
    about: 'GreenLeaf develops community solar projects and works with towns on clean-energy adoption.',
    projectIdeas: ['Community solar adoption survey', 'ESG reporting template'],
    pastCourses: ['NASC 330 Sustainability'],
    contact: { name: 'Tomás Rivera', title: 'Program Manager', email: 'trivera@greenleaf.example.com' },
  },
];

export const INDUSTRIES = [...new Set(SPONSORS.map((s) => s.industry))].sort();

export function seedItems(): TrackedItem[] {
  const d = (days: number) => new Date(Date.now() - days * 864e5).toISOString();
  return [
    {
      id: 'r-1001',
      kind: 'request',
      title: 'Acme Industries',
      sponsorId: 'acme',
      subtitle: 'OM 310 · Spring 2027 · Class project',
      createdAt: d(12),
      stage: 2,
      details: { Course: 'OM 310 Operations Management', Term: 'Spring 2027', Students: '32' },
    },
    {
      id: 's-2001',
      kind: 'submission',
      title: 'Pinecrest Robotics',
      subtitle: 'Technology · Contact: J. Alvarez',
      createdAt: d(6),
      stage: 1,
      details: { Industry: 'Technology', Contact: 'Jamie Alvarez' },
    },
    {
      id: 'r-1002',
      kind: 'request',
      title: 'Delta Inc.',
      sponsorId: 'delta',
      subtitle: 'CS 350 · Spring 2027 · Guest speaker',
      createdAt: d(2),
      stage: 0,
      details: { Course: 'CS 350 Machine Learning', Term: 'Spring 2027', Students: '24' },
    },
  ];
}
