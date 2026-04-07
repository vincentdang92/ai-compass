export type ToolCategory =
  | 'image-video'
  | 'coding'
  | 'writing'
  | 'audio-music'
  | 'productivity'
  | 'design-ui'
  | 'data-analytics'
  | 'research'
  | 'other';

export interface Tool {
  _id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  tags: string[];
  pricing: 'free' | 'freemium' | 'paid';
  pricingDetail?: string;
  link: string;
  logoUrl?: string;
  screenshots?: string[];
  badge?: 'trending' | 'hot' | 'new' | null;
  featured: boolean;
  approved: boolean;
  submittedBy?: string;

  // Tracking signals
  viewCount: number;
  clickCount: number;
  upvotes: number;
  trendingScore: number;
  externalMentions: number;

  // Crawler metadata
  source: 'manual' | 'product-hunt' | 'hacker-news' | 'reddit' | 'scraper';
  sourceId?: string;
  productHuntVotes?: number;
  githubStars?: number;
  qualityScore: number;

  createdAt: Date;
  updatedAt: Date;
  enrichedAt?: Date;
}

export interface CategoryMeta {
  slug: ToolCategory;
  label: string;
  labelVi: string;
  emoji: string;
  description: string;
}
