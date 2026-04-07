import type { Tool, ToolCategory, CategoryMeta } from '@/types/tool';

// Server-side: use internal Docker network (fast, no NAT)
// Client-side: use NEXT_PUBLIC_API_URL (accessible from browser)
const API_URL =
  typeof window === 'undefined'
    ? (process.env.API_URL ?? 'http://backend:3005/api')
    : (process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3005/api');

export interface ToolsResponse {
  data: Tool[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface GetToolsParams {
  category?: ToolCategory | 'all';
  pricing?: 'free' | 'freemium' | 'paid' | 'all';
  q?: string;
  badge?: 'trending' | 'hot' | 'new';
  sort?: 'upvotes' | 'createdAt' | 'viewCount' | 'trendingScore';
  page?: number;
  limit?: number;
}

function buildQuery(params: GetToolsParams): string {
  const p = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value && value !== 'all') p.set(key, String(value));
  }
  return p.toString();
}

export async function fetchTools(params: GetToolsParams = {}): Promise<ToolsResponse> {
  const qs = buildQuery(params);
  const res = await fetch(`${API_URL}/tools${qs ? `?${qs}` : ''}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function fetchToolBySlug(slug: string): Promise<Tool> {
  const res = await fetch(`${API_URL}/tools/${slug}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Tool not found: ${slug}`);
  return res.json();
}

export async function fetchCategories(): Promise<(CategoryMeta & { count: number })[]> {
  const res = await fetch(`${API_URL}/tools/categories`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function submitTool(data: {
  name: string;
  link: string;
  tagline: string;
  description?: string;
  category: string;
  pricing: string;
  pricingDetail?: string;
  submittedBy?: string;
}): Promise<Tool> {
  const res = await fetch(`${API_URL}/tools/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? 'Submit failed');
  }
  return res.json();
}

export async function upvoteTool(slug: string): Promise<{ upvotes: number }> {
  const res = await fetch(`${API_URL}/tools/${slug}/upvote`, {
    method: 'POST',
  });
  if (!res.ok) throw new Error('Upvote failed');
  return res.json();
}
