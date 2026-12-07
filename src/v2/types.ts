export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  datePublishedISO?: string;
  dateModifiedISO?: string;
  image?: string;
  areaServed?: string[];
  category: string;
  excerpt: string;
  publishDate: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
    credentials?: string;
    id?: string;
    url?: string;
    profileUrl?: string;
    profileLabel?: string;
    sameAs?: string[];
    avatar: string;
  };
  coAuthors?: Array<{
    name: string;
    role: string;
    credentials?: string;
    url?: string;
    avatar: string;
  }>;
  content: string;
}

export interface DiagnosticPattern {
  id: string;
  title: string;
  industry: string;
  profile: string;
  challenge: string;
  approach: string;
  signals: {
    focus: string;
    wasteArea: string;
    recordsUsed: string;
    comparisonMetric: string;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type AppRoute =
  | '/'
  | '/platform/'
  | '/solutions/'
  | '/solutions/plant-managers/'
  | '/solutions/ci-engineers/'
  | '/solutions/operations-directors/'
  | '/industries/'
  | '/case-studies/'
  | '/resources/'
  | '/about/'
  | '/contact/'
  | '/privacy/'
  | '/terms/'
  | `/resources/${string}/`;
