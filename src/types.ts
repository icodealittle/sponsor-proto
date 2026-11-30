export type Availability = 'Available' | 'Limited' | 'Unavailable';
export type Engagement = 'Class project' | 'Guest speaker' | 'Case study' | 'Site visit';

export interface Sponsor {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  website: string;
  availability: Availability;
  engagement: Engagement[];
  topics: string[];
  about: string;
  projectIdeas: string[];
  pastCourses: string[];
  contact: { name: string; title: string; email: string };
}

export type ItemKind = 'request' | 'submission';

export interface TrackedItem {
  id: string;
  kind: ItemKind;
  title: string;
  sponsorId?: string;
  subtitle: string;
  createdAt: string; // ISO
  stage: number; // index into stages
  cancelled?: boolean;
  details: Record<string, string>;
}

export interface Filters {
  q: string;
  industries: string[];
  availability: Availability[];
  engagement: Engagement[];
  sort: 'name' | 'availability';
}

export interface User {
  name: string;
  email: string;
}

export interface AppState {
  user: User | null;
  items: TrackedItem[];
  view: 'table' | 'grid';
  filters: Filters;
}

export interface Route {
  path: string[];
  query: URLSearchParams;
}
