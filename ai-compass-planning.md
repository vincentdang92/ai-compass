# AI Compass — Planning Document
> Trang tổng hợp & phân loại AI tools cho cộng đồng  
> Stack: Next.js 16 (App Router) · Tailwind CSS · MongoDB · NestJS API

---

## 1. Tổng quan sản phẩm

**Mission:** Giúp người dùng Việt Nam và cộng đồng công nghệ nhanh chóng khám phá, lọc và so sánh các AI tools phù hợp với nhu cầu — thay thế việc phải tự tìm kiếm rải rác.

**Target users:**
- Developer, designer, marketer tìm tool phù hợp workflow
- Người mới bắt đầu với AI, cần định hướng
- Cộng đồng muốn share tool hay cho nhau

**Tên dự án:** `ai-compass`  
**Domain dự kiến:** `toolradar.vn` / `toolpick.vn` / `aidepot.vn` / `aipulse.vn` *(aicompass.* đã bị chiếm hết)*

---

## 2. Kiến trúc tổng thể

```
ai-compass/
├── frontend/          # Next.js 16 (App Router)
│   ├── app/
│   ├── components/
│   └── lib/
├── backend/           # NestJS API (optional phase 2)
│   └── src/
└── shared/            # Types, constants dùng chung
```

### Data flow (Phase 1 — Static + API)
```
MongoDB Atlas
    ↓
NestJS REST API  ←→  Next.js (Server Components + ISR)
                          ↓
                     Client (React)
```

### Data flow (Phase 2 — Dynamic)
```
Admin submit / Community submit
    ↓
NestJS API (validate, moderate)
    ↓
MongoDB Atlas
    ↓ (revalidate)
Next.js ISR cache refresh
```

### Data flow (Phase 3 — Crawler + Trending Engine)
```
Nguồn ngoài (Product Hunt API, HN, Reddit, Scrapers)
    ↓
Collector Service (NestJS + BullMQ queues)
    ↓
AI Enrichment (Claude API: classify, viết desc, dedup)
    ↓
Moderation Layer (auto-approve nếu score cao)
    ↓
MongoDB Atlas
    ↓
Trending Score Engine (cron mỗi 1h)
    ↓
Badge tự động (trending / hot / new)
    ↓ (revalidate)
Next.js ISR cache refresh
```

---

## 3. Sitemap & Pages

| Route | Mô tả | Priority |
|-------|-------|----------|
| `/` | Landing / Browse all tools | P0 |
| `/category/[slug]` | Tools theo category | P0 |
| `/tool/[slug]` | Detail page từng tool | P1 |
| `/submit` | Form submit tool mới | P1 |
| `/about` | Giới thiệu dự án | P2 |
| `/admin` | Dashboard tổng quan | P2 |
| `/admin/tools` | Quản lý toàn bộ tools |  P2 |
| `/admin/tools/pending` | Duyệt tools chờ approve | P2 |
| `/admin/crawler` | Monitor crawler + queue | P2 |
| `/admin/analytics` | Traffic, clicks, trending | P2 |
| `/admin/settings` | Cấu hình hệ thống, LLM provider | P2 |

---

## 4. Data Model

### Tool Schema (MongoDB)

```typescript
interface Tool {
  _id: ObjectId;
  slug: string;              // "midjourney", "runway-ml"
  name: string;
  tagline: string;           // Mô tả ngắn 1 dòng
  description: string;       // Mô tả đầy đủ (markdown)
  category: ToolCategory;
  tags: string[];
  pricing: 'free' | 'freemium' | 'paid';
  pricingDetail?: string;    // "Từ $10/tháng"
  link: string;
  logoUrl?: string;
  screenshots?: string[];
  badge?: 'trending' | 'hot' | 'new' | null;
  featured: boolean;
  approved: boolean;
  submittedBy?: string;      // email hoặc anonymous

  // Tracking signals
  viewCount: number;
  clickCount: number;        // Click "Visit tool"
  upvotes: number;
  trendingScore: number;     // Tính tự động, decay theo thời gian
  externalMentions: number;  // Số nguồn nhắc đến tool

  // Crawler metadata
  source: 'manual' | 'product-hunt' | 'hacker-news' | 'reddit' | 'scraper';
  sourceId?: string;         // ID gốc từ nguồn (PH post id, HN id...)
  productHuntVotes?: number;
  githubStars?: number;
  qualityScore: number;      // 0-100, Claude chấm khi enrich

  createdAt: Date;
  updatedAt: Date;
  enrichedAt?: Date;         // Lần cuối Claude enrichment
}

type ToolCategory =
  | 'image-video'
  | 'coding'
  | 'writing'
  | 'audio-music'
  | 'productivity'
  | 'design-ui'
  | 'data-analytics'
  | 'research'
  | 'other';
```

### Category Meta

```typescript
interface CategoryMeta {
  slug: ToolCategory;
  label: string;         // "Image & Video"
  labelVi: string;       // "Ảnh & Video"
  emoji: string;         // "🎨"
  description: string;
}
```

---

## 5. Component Architecture

### Layout
```
RootLayout
└── Navbar
└── {children}
└── Footer
```

### Trang chủ `/`
```
HomePage
├── HeroSection
│   ├── Headline + tagline
│   ├── SearchBar (client component)
│   └── Stats (X tools · Y categories)
├── FilterBar (client component)
│   ├── CategoryPills
│   └── PricingFilter
├── FeaturedSection (optional)
│   └── FeaturedToolCard[]
└── ToolGrid (server component, ISR)
    └── ToolCard[]
        ├── LogoAvatar
        ├── Name + Category badge
        ├── Tagline
        ├── Tags
        ├── PricingBadge
        └── StatusBadge (trending/hot/new)
```

### Tool Detail `/tool/[slug]`
```
ToolDetailPage
├── ToolHeader
│   ├── Logo + Name + Tagline
│   ├── CategoryBadge + PricingBadge
│   └── CTAButton (Visit tool)
├── ToolDescription (markdown rendered)
├── ToolMeta (pricing detail, tags)
├── ScreenshotGallery (optional)
├── UpvoteButton (client)
└── RelatedTools
```

### Submit `/submit`
```
SubmitPage
└── SubmitForm (client)
    ├── name, link, category (required)
    ├── tagline, description
    ├── pricing, tags
    └── submitterEmail (optional)
```

---

## 6. API Endpoints (NestJS)

### Public

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/tools` | List tools (filter, search, paginate) |
| GET | `/tools/:slug` | Tool detail |
| GET | `/categories` | List categories + count |
| POST | `/tools/:slug/upvote` | Upvote tool |
| POST | `/tools/submit` | Submit tool mới |

### Query params cho `GET /tools`

```
?category=coding
&pricing=freemium
&q=video+generation
&badge=trending
&featured=true
&page=1
&limit=24
&sort=upvotes|createdAt|viewCount|trendingScore
```

### Admin (protected bằng JWT)

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | `/admin/dashboard` | Stats tổng quan (counts, revenue, crawler status) |
| GET | `/admin/tools` | List tất cả tools (kể cả pending/rejected) |
| GET | `/admin/tools/pending` | Tools chờ duyệt |
| POST | `/admin/tools` | Tạo tool mới thủ công |
| PATCH | `/admin/tools/:id` | Sửa tool |
| PATCH | `/admin/tools/:id/approve` | Duyệt tool |
| PATCH | `/admin/tools/:id/reject` | Từ chối + lý do |
| PATCH | `/admin/tools/:id/feature` | Toggle featured |
| DELETE | `/admin/tools/:id` | Xóa tool |
| POST | `/admin/tools/bulk-approve` | Duyệt nhiều tools cùng lúc |
| POST | `/admin/tools/bulk-delete` | Xóa nhiều tools |
| POST | `/admin/tools/:id/re-enrich` | Chạy lại AI enrichment cho 1 tool |
| GET | `/admin/crawler/status` | Trạng thái các queue + scheduler |
| POST | `/admin/crawler/run/:source` | Trigger crawl thủ công 1 nguồn |
| GET | `/admin/crawler/logs` | Log lịch sử crawl (filter theo nguồn, status) |
| GET | `/admin/analytics/overview` | Traffic, clicks, upvotes theo thời gian |
| GET | `/admin/analytics/top-tools` | Top tools theo view/click/upvote |
| GET | `/admin/analytics/llm-usage` | Cost tracking theo provider |
| GET | `/admin/settings` | Lấy config hệ thống |
| PATCH | `/admin/settings` | Cập nhật config (LLM provider, thresholds...) |

---

## 6b. Admin UI — Chi tiết các màn hình

### Dashboard `/admin`
```
AdminDashboard
├── StatsRow
│   ├── Tổng tools (approved / pending / rejected)
│   ├── Tools mới hôm nay
│   ├── Lượt click 7 ngày
│   └── LLM cost tháng này ($)
├── CrawlerStatusWidget
│   ├── Queue size (enrichment / collector)
│   ├── Last run mỗi nguồn + status (✅ / ❌)
│   └── Button: Trigger crawl thủ công
├── PendingToolsPreview (top 5 chờ duyệt)
│   └── QuickApprove / QuickReject buttons
└── TrendingChart (view/click 7 ngày)
```

### Quản lý Tools `/admin/tools`
```
AdminToolsPage
├── FilterBar (category, pricing, source, status, badge)
├── SearchInput
├── BulkActionBar (khi chọn nhiều)
│   ├── Bulk Approve
│   ├── Bulk Delete
│   └── Bulk Re-enrich
└── ToolsTable
    ├── Columns: Logo | Name | Category | Source | Status | QualityScore | CreatedAt | Actions
    ├── Row actions: Edit | Approve | Reject | Feature | Delete | Re-enrich
    └── Inline edit: badge, featured toggle
```

### Duyệt Tools `/admin/tools/pending`
```
PendingToolsPage
├── Stats: X tools chờ duyệt
└── PendingCard[] (layout dạng card thay vì table, dễ review)
    ├── Tool info: name, link, logo, category, tags, description
    ├── AI enrichment info: qualityScore, source, enrichedAt
    ├── Preview link (mở tool trong tab mới)
    └── ActionBar
        ├── ✅ Approve (+ chọn badge nếu muốn)
        ├── ✏️ Edit trước khi approve
        └── ❌ Reject (nhập lý do)
```

### Crawler Monitor `/admin/crawler`
```
CrawlerPage
├── SchedulerStatus
│   └── Bảng: Nguồn | Tần suất | Last run | Next run | Status | Số tools lấy được
├── QueueMetrics (realtime via SSE hoặc polling)
│   ├── collector.queue: waiting / active / completed / failed
│   └── enrichment.queue: waiting / active / completed / failed
├── ManualTrigger
│   └── Buttons: Run Product Hunt | Run HN | Run Reddit | Run All
├── CrawlLogs
│   ├── Filter: nguồn, status (success/error), date range
│   └── LogTable: timestamp | source | tool name | status | error message
└── FailedJobs
    └── Retry button cho từng failed job
```

### Analytics `/admin/analytics`
```
AnalyticsPage
├── DateRangePicker
├── OverviewMetrics
│   ├── Total views / clicks / upvotes trong kỳ
│   └── So sánh với kỳ trước (% tăng/giảm)
├── TrafficChart (line chart: views + clicks theo ngày)
├── TopToolsTable (sort by view/click/upvote/trending)
├── CategoryBreakdown (pie chart)
├── SearchQueriesTable (top 20 từ khóa user tìm)
└── LLMCostTable
    ├── Provider | Số lần gọi | Tokens | Chi phí | Thời gian TB
    └── Tổng cost tháng này vs tháng trước
```

### Settings `/admin/settings`
```
SettingsPage
├── LLMProviderConfig
│   ├── Primary provider (dropdown)
│   ├── Fallback chain (drag-drop reorder)
│   └── Test connection button cho mỗi provider
├── CrawlerConfig
│   ├── Toggle bật/tắt từng nguồn
│   ├── Tần suất crawl (cron expression)
│   └── Rate limit (delay ms giữa requests)
├── TrendingConfig
│   ├── Gravity factor (default 1.8)
│   ├── Trending threshold (top X%)
│   └── Badge duration (trending giữ mấy ngày)
├── ModerationConfig
│   ├── Auto-approve threshold (qualityScore > X)
│   ├── Auto-reject threshold (qualityScore < X)
│   └── Notification email khi có tool pending
└── SiteConfig
    ├── Site name, tagline
    ├── Social links
    └── Feature flags (toggle tính năng)
```

---

## 7. Next.js Implementation Notes

### Fetching strategy

```typescript
// app/page.tsx — Server Component với ISR
export const revalidate = 3600; // revalidate mỗi 1 giờ

async function getTools(params) {
  const res = await fetch(`${API_URL}/tools?${params}`, {
    next: { revalidate: 3600 }
  });
  return res.json();
}
```

### Search & Filter (Client-side routing)

```typescript
// Dùng useSearchParams + router.push để update URL
// URL: /?category=coding&pricing=freemium&q=cursor
// → Giữ được state khi share link
```

### Metadata & SEO

```typescript
// app/tool/[slug]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const tool = await getTool(params.slug);
  return {
    title: `${tool.name} — AI Compass`,
    description: tool.tagline,
    openGraph: {
      images: [tool.logoUrl || '/og-default.png'],
    }
  };
}

// Sitemap tự động
// app/sitemap.ts → generate từ tất cả tools
```

### Static Generation cho tool pages

```typescript
// generateStaticParams cho /tool/[slug]
export async function generateStaticParams() {
  const tools = await getAllToolSlugs();
  return tools.map(t => ({ slug: t.slug }));
}
```

---

## 8. UI/UX Design Specs

### Design system

| Token | Value |
|-------|-------|
| Background | `#0a0a0f` |
| Surface | `#111118` |
| Border | `#1e1e2e` |
| Primary | `#6c5ce7` |
| Primary light | `#a29bfe` |
| Text primary | `#e8e6f0` |
| Text muted | `#666` |
| Success (New) | `#00c896` |
| Warning (Hot) | `#f5a623` |
| Danger (Trending) | `#ff4d2e` |

### Typography
- Display/Hero: **Syne** (700, 800) — Google Fonts
- Body: **DM Sans** (300, 500, 700) — Google Fonts

### Responsive breakpoints (Tailwind)
- Mobile: `< 640px` — 1 cột
- Tablet: `640–1024px` — 2 cột
- Desktop: `> 1024px` — 3–4 cột

### Animations
- Hero: fade-up on mount
- Cards: staggered fade-up (delay 30ms/card)
- Card hover: `translateY(-3px)` + border glow
- Filter change: smooth re-render (không flash)

---

## 9. Phân chia Phase

### Phase 1 — MVP (2–3 tuần)
- [ ] Setup Next.js 16 + Tailwind + shadcn/ui
- [ ] Seed data JSON tĩnh (28+ tools)
- [ ] Trang chủ: Hero + Search + Filter + ToolGrid
- [ ] Category pages `/category/[slug]`
- [ ] Tool detail `/tool/[slug]` (basic)
- [ ] Responsive mobile
- [ ] SEO metadata + sitemap
- [ ] Deploy lên Vercel

### Phase 2 — Backend (2–3 tuần tiếp)
- [ ] Setup NestJS + MongoDB Atlas
- [ ] Import seed data vào DB
- [ ] API `/tools`, `/categories`
- [ ] Next.js fetch từ API + ISR
- [ ] Submit form `/submit` + email notification
- [ ] Admin approve UI (simple)

### Phase 3 — Community features
- [ ] Upvote system (local storage → auth)
- [ ] User auth (NextAuth.js / Clerk)
- [ ] Bookmark / danh sách cá nhân
- [ ] Comment / review tool
- [ ] "Tuần này mới" newsletter digest
- [ ] Claude API tự động generate description khi submit URL

### Phase 4 — Crawler + Trending Engine
- [ ] **Collector Service** — NestJS module độc lập
  - [ ] Product Hunt API collector (mỗi 6h)
  - [ ] Hacker News Algolia API collector (mỗi 12h, filter "Show HN: AI")
  - [ ] Reddit API collector (r/artificial, r/MachineLearning, mỗi 12h)
  - [ ] Scraper Playwright cho theresanaiforthat.com, futuretools.io (mỗi 24h)
- [ ] **BullMQ queues** — mỗi nguồn 1 queue riêng, rate-limit tránh bị block
- [ ] **AI Enrichment worker**
  - [ ] Gọi Claude API: classify category, viết tagline + description tiếng Việt
  - [ ] Dedup detection (so sánh URL normalized + tên tool)
  - [ ] Quality score 0–100 (auto-approve nếu > 70)
- [ ] **Trending Score Engine** — cron job mỗi 1h
  - [ ] Công thức HN-style: `signals / (ageHours + 2) ^ gravity`
  - [ ] Signals: upvotes × 3 + viewCount × 1 + clickCount × 2 + externalMentions × 5
  - [ ] Gravity = 1.8 (decay nhanh sau 48h)
  - [ ] Tự động gắn badge `trending` nếu score > threshold
  - [ ] Tự động gắn badge `new` nếu `createdAt` < 14 ngày
- [ ] **Admin crawler dashboard** — log crawl, pending queue, approve batch

---

## 10. Tech Stack

| Hạng mục | Công nghệ |
|---------|-----------|
| Frontend | Next.js 16 (App Router) |
| Styling | Tailwind CSS + shadcn/ui |
| Fonts | Google Fonts (Syne + DM Sans) |
| Icons | Lucide React |
| Backend | NestJS (Node.js) |
| Database | MongoDB Atlas + Mongoose |
| Queue | BullMQ + Redis |
| Crawler | Playwright (scraper) + Axios (APIs) |
| LLM Primary | DeepSeek Chat (classify, rẻ) |
| LLM Quality | Claude Sonnet (desc tiếng Việt) |
| LLM Local | Ollama + Gemma (offline / dev) |
| Auth | Clerk hoặc NextAuth.js |
| Deploy FE | Vercel |
| Deploy BE | Railway hoặc Render |
| Image CDN | Cloudinary hoặc Vercel Blob |
| Analytics | Vercel Analytics + Umami |

---

## 11. Folder Structure (Next.js)

```
src/
├── app/
│   ├── layout.tsx              # Root layout + fonts
│   ├── page.tsx                # Trang chủ
│   ├── category/
│   │   └── [slug]/page.tsx
│   ├── tool/
│   │   └── [slug]/page.tsx
│   ├── submit/
│   │   └── page.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── FilterBar.tsx       # 'use client'
│   │   └── ToolGrid.tsx
│   ├── tool/
│   │   ├── ToolCard.tsx
│   │   └── ToolDetail.tsx
│   └── ui/                     # shadcn components
├── lib/
│   ├── api.ts                  # fetch helpers
│   ├── data.ts                 # seed data (phase 1)
│   └── utils.ts
├── types/
│   └── tool.ts
└── constants/
    └── categories.ts
```

**NestJS backend folder structure (phase 3+):**
```
src/
├── tools/                      # CRUD tools module
├── categories/
├── crawler/
│   ├── crawler.module.ts
│   ├── collectors/
│   │   ├── product-hunt.collector.ts
│   │   ├── hacker-news.collector.ts
│   │   ├── reddit.collector.ts
│   │   └── scraper.collector.ts
│   ├── enrichment/
│   │   ├── claude-enrichment.service.ts
│   │   └── dedup.service.ts
│   └── trending/
│       └── trending-score.service.ts
├── queues/                     # BullMQ queue definitions
└── admin/                      # Admin endpoints
```

---

## 12. SEO — Triển khai đầy đủ

### 12.1 Metadata theo từng page

```typescript
// lib/seo.ts — helper dùng chung
export const defaultMeta = {
  siteName: 'AI Compass',
  siteUrl: 'https://toolradar.vn',
  defaultTitle: 'AI Compass — Khám phá AI tools tốt nhất',
  defaultDescription: 'Tổng hợp và phân loại hơn 500 AI tools chất lượng cao, cập nhật liên tục từ cộng đồng.',
  defaultOgImage: 'https://toolradar.vn/og-default.png',
  twitterHandle: '@aicompassvn',
};

// app/layout.tsx — root metadata
export const metadata: Metadata = {
  metadataBase: new URL(defaultMeta.siteUrl),
  title: { default: defaultMeta.defaultTitle, template: '%s — AI Compass' },
  description: defaultMeta.defaultDescription,
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: defaultMeta.siteName,
  },
  twitter: { card: 'summary_large_image', site: defaultMeta.twitterHandle },
  robots: { index: true, follow: true },
};

// app/tool/[slug]/page.tsx — tool detail metadata
export async function generateMetadata({ params }): Promise<Metadata> {
  const tool = await getTool(params.slug);
  const ogImage = `${defaultMeta.siteUrl}/api/og?name=${tool.name}&category=${tool.category}&logo=${tool.logoUrl}`;
  return {
    title: `${tool.name} — ${tool.tagline}`,
    description: tool.description.slice(0, 160),
    keywords: [tool.name, ...tool.tags, tool.category, 'AI tool', 'công cụ AI'],
    alternates: { canonical: `${defaultMeta.siteUrl}/tool/${tool.slug}` },
    openGraph: {
      title: tool.name,
      description: tool.tagline,
      url: `${defaultMeta.siteUrl}/tool/${tool.slug}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: tool.name }],
    },
    twitter: { card: 'summary_large_image', title: tool.name, description: tool.tagline, images: [ogImage] },
  };
}

// app/category/[slug]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const cat = getCategoryMeta(params.slug);
  return {
    title: `${cat.emoji} ${cat.label} AI Tools`,
    description: `Tổng hợp các AI tools tốt nhất cho ${cat.labelVi} — cập nhật liên tục từ cộng đồng.`,
    alternates: { canonical: `${defaultMeta.siteUrl}/category/${params.slug}` },
  };
}
```

### 12.2 OG Image tự động generate

```typescript
// app/api/og/route.tsx — Next.js ImageResponse
import { ImageResponse } from 'next/og';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const name     = searchParams.get('name') ?? 'AI Tool';
  const category = searchParams.get('category') ?? '';
  const logo     = searchParams.get('logo') ?? '';

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%',
        background: '#0a0a0f', color: '#e8e6f0', padding: '60px',
        fontFamily: 'sans-serif', alignItems: 'center', gap: '40px' }}>
        {logo && <img src={logo} width={120} height={120} style={{ borderRadius: 24 }} />}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span style={{ fontSize: 18, color: '#6c5ce7', textTransform: 'uppercase' }}>{category}</span>
          <span style={{ fontSize: 56, fontWeight: 800 }}>{name}</span>
          <span style={{ fontSize: 24, color: '#888' }}>toolradar.vn</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
```

### 12.3 JSON-LD Structured Data

```typescript
// components/tool/ToolJsonLd.tsx
export function ToolJsonLd({ tool }: { tool: Tool }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.description,
    url: tool.link,
    applicationCategory: 'AIApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: tool.pricing === 'free' ? '0' : undefined,
      priceCurrency: 'USD',
      availability: 'https://schema.org/OnlineOnly',
    },
    aggregateRating: tool.upvotes > 0 ? {
      '@type': 'AggregateRating',
      ratingValue: Math.min(5, 3 + tool.upvotes / 100).toFixed(1),
      reviewCount: tool.upvotes,
    } : undefined,
  };

  return (
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}

// BreadcrumbList cho tool detail page
export function BreadcrumbJsonLd({ tool }: { tool: Tool }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://toolradar.vn' },
        { '@type': 'ListItem', position: 2, name: tool.category, item: `https://toolradar.vn/category/${tool.category}` },
        { '@type': 'ListItem', position: 3, name: tool.name, item: `https://toolradar.vn/tool/${tool.slug}` },
      ],
    })}} />
  );
}
```

### 12.4 Sitemap động

```typescript
// app/sitemap.ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tools = await getAllTools();
  const categories = getAllCategories();

  const staticPages = [
    { url: 'https://toolradar.vn', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: 'https://toolradar.vn/submit', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: 'https://toolradar.vn/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
  ];

  const categoryPages = categories.map(cat => ({
    url: `https://toolradar.vn/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  const toolPages = tools.map(tool => ({
    url: `https://toolradar.vn/tool/${tool.slug}`,
    lastModified: tool.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: tool.featured ? 0.9 : 0.7,
  }));

  return [...staticPages, ...categoryPages, ...toolPages];
}
```

### 12.5 robots.txt

```typescript
// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
      { userAgent: 'Googlebot', allow: '/' },
    ],
    sitemap: 'https://toolradar.vn/sitemap.xml',
  };
}
```

### 12.6 SEO Checklist

**On-page:**
- [ ] `<title>` + `<meta description>` đúng cho mọi page
- [ ] OG image tự động generate qua `/api/og`
- [ ] Twitter Card `summary_large_image`
- [ ] JSON-LD `SoftwareApplication` cho tool pages
- [ ] JSON-LD `BreadcrumbList` cho tool + category
- [ ] Canonical URL cho mọi page
- [ ] `keywords` meta theo category + tags
- [ ] Heading hierarchy đúng (H1 → H2 → H3)

**Technical:**
- [ ] `sitemap.xml` động, cập nhật khi có tool mới
- [ ] `robots.txt` block `/admin`, `/api`
- [ ] ISR revalidate hợp lý (trang chủ 1h, tool detail 24h)
- [ ] Image `alt` text đầy đủ
- [ ] `loading="lazy"` cho ảnh dưới fold

**Performance (Core Web Vitals):**
- [ ] LCP < 2.5s — ưu tiên load logo tools, dùng `next/image`
- [ ] CLS < 0.1 — đặt kích thước cố định cho card grid
- [ ] FID / INP < 200ms — tránh JS nặng ở above-the-fold
- [ ] Font preload: `<link rel="preload">` cho Syne + DM Sans

**Content SEO:**
- [ ] Mô tả song ngữ (Việt + English) cho tool description
- [ ] Category page có intro text (≥ 100 words) để Google index
- [ ] Internal linking: tool detail → related tools + category
- [ ] Slug thân thiện: `/tool/cursor-ai` thay vì `/tool/123`

---

## 13. Ghi chú bổ sung

- **Ngôn ngữ:** Mô tả song ngữ (Việt + English) cho tool descriptions để SEO tốt hơn
- **Anti-spam submit:** Honeypot field + rate limiting (NestJS Throttler)
- **Logo tools:** Dùng Clearbit Logo API (`https://logo.clearbit.com/{domain}`) hoặc tự host
- **Badge logic tự động:**
  - `new` → `createdAt` < 14 ngày
  - `trending` → `trendingScore` > threshold động (top 10% trong 48h)
  - `hot` → `upvotes` tăng nhanh bất thường trong 24h
- **Trending score formula** (HN-style decay):
  ```
  score = (upvotes×3 + views×1 + clicks×2 + mentions×5) / (ageHours + 2)^1.8
  ```
- **Crawler rate limit:** Mỗi collector có delay giữa requests, tránh bị block IP
- **Dedup strategy:** Normalize URL (bỏ `www`, trailing slash, params) + tên tool lowercase → check trùng trước khi insert
- **LLM enrichment cost:** DeepSeek ~$0.0002/tool, Claude ~$0.002/tool → dùng DeepSeek primary, Claude cho desc chất lượng cao
- **Nguồn crawl ưu tiên:** Product Hunt API (chính thống, free) > HN Algolia > Reddit > Scraper
- **Analytics events:** Track filter click, tool click, search query, upvote → feed lại trending engine

---

---

## 14. Crawler & Trending Engine — Chi tiết kỹ thuật

### Nguồn data

| Nguồn | Cách lấy | Tần suất | Chất lượng |
|-------|----------|----------|-----------|
| **Product Hunt** | Official API (free) | Mỗi 6h | ⭐⭐⭐⭐⭐ |
| **Hacker News** | Algolia API + filter "Show HN: AI" | Mỗi 12h | ⭐⭐⭐⭐ |
| **Reddit** | Reddit API (r/artificial, r/MachineLearning) | Mỗi 12h | ⭐⭐⭐ |
| **theresanaiforthat.com** | Playwright scraper | Mỗi 24h | ⭐⭐⭐⭐ |
| **futuretools.io** | Playwright scraper | Mỗi 24h | ⭐⭐⭐ |

### AI Enrichment prompt (dùng chung cho mọi provider)

```typescript
// enrichment/prompt.builder.ts — 1 prompt, tất cả provider đều dùng
export function buildPrompt(raw: RawTool): string {
  return `
    Analyze this AI tool and return ONLY valid JSON, no markdown:
    Name: ${raw.name}
    URL: ${raw.link}
    Raw description: ${raw.rawDesc}

    Return:
    {
      "category": "image-video|coding|writing|audio-music|productivity|design-ui|data-analytics|research|other",
      "tagline": "1 câu tiếng Việt, tối đa 100 ký tự",
      "description": "2-3 câu tiếng Việt mô tả đầy đủ",
      "tags": ["tag1", "tag2", "tag3"],
      "pricing": "free|freemium|paid",
      "qualityScore": 0-100,
      "isDuplicate": false,
      "duplicateOf": null
    }
  `;
}
// qualityScore < 50 → reject, 50–70 → pending, > 70 → auto-approve
```

### Trending Score Engine

```typescript
// Chạy cron mỗi 1h, cập nhật trendingScore toàn bộ collection
function calcTrendingScore(tool: Tool): number {
  const ageHours = (Date.now() - tool.createdAt.getTime()) / 3_600_000;
  const gravity = 1.8;

  const signals =
    tool.upvotes          * 3 +
    tool.viewCount        * 1 +
    tool.clickCount       * 2 +
    tool.externalMentions * 5 +
    (tool.productHuntVotes ?? 0) * 4;

  return signals / Math.pow(ageHours + 2, gravity);
}

// Badge assignment sau khi recalc
// top 10% score trong 48h gần nhất → badge: 'trending'
// createdAt < 14 ngày → badge: 'new'
// upvote tăng > 200% trong 24h → badge: 'hot'
```

### BullMQ Queue structure

```
queues/
├── collector.queue     # Job từ mỗi nguồn đưa vào
├── enrichment.queue    # Raw tool → Claude enrichment
├── trending.queue      # Recalculate trending scores
└── notification.queue  # Email/webhook khi tool mới approved
```

---

## 15. LLM Provider — Pluggable Architecture

Enrichment service dùng **Strategy Pattern** — swap LLM như thay pin, không cần deploy lại, chỉ đổi env.

### Interface chung

```typescript
// enrichment/llm-provider.interface.ts
export interface LLMProvider {
  name: string;
  enrich(raw: RawTool): Promise<EnrichedData>;
}
```

### Implement từng provider

```typescript
// providers/claude.provider.ts
export class ClaudeProvider implements LLMProvider {
  name = 'claude';
  async enrich(raw: RawTool) {
    const res = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      messages: [{ role: 'user', content: buildPrompt(raw) }],
      max_tokens: 1000,
    });
    return parseJSON(res.content[0].text);
  }
}

// providers/deepseek.provider.ts
// DeepSeek compatible hoàn toàn với OpenAI SDK — chỉ đổi baseURL
export class DeepSeekProvider implements LLMProvider {
  name = 'deepseek';
  private client = new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey: process.env.DEEPSEEK_API_KEY,
  });
  async enrich(raw: RawTool) {
    const res = await this.client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: buildPrompt(raw) }],
    });
    return parseJSON(res.choices[0].message.content);
  }
}

// providers/openai.provider.ts
export class OpenAIProvider implements LLMProvider {
  name = 'openai';
  async enrich(raw: RawTool) {
    const res = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: buildPrompt(raw) }],
    });
    return parseJSON(res.choices[0].message.content);
  }
}

// providers/ollama.provider.ts — Gemma local của bro chạy offline
export class OllamaProvider implements LLMProvider {
  name = 'ollama';
  async enrich(raw: RawTool) {
    const res = await fetch(
      `${process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434'}/api/generate`,
      {
        method: 'POST',
        body: JSON.stringify({
          model: process.env.OLLAMA_MODEL ?? 'gemma3',
          prompt: buildPrompt(raw),
          stream: false,
        }),
      }
    );
    const data = await res.json();
    return parseJSON(data.response);
  }
}
```

### EnrichmentService — tự động fallback chain

```typescript
@Injectable()
export class EnrichmentService {
  private providers: LLMProvider[];

  constructor(private readonly logger: Logger) {
    const primary = process.env.LLM_PROVIDER ?? 'deepseek';
    const fallbacks = (process.env.LLM_FALLBACK ?? 'claude,ollama').split(',');

    this.providers = [primary, ...fallbacks].map(createProvider);
  }

  async enrich(raw: RawTool): Promise<EnrichedData> {
    for (const provider of this.providers) {
      try {
        const result = await provider.enrich(raw);
        await this.logProviderUsage(provider.name, raw._id); // track cost
        return result;
      } catch (err) {
        this.logger.warn(`[${provider.name}] failed: ${err.message}, trying next...`);
      }
    }
    throw new Error('All LLM providers exhausted');
  }
}

// provider.factory.ts
export function createProvider(name: string): LLMProvider {
  const map: Record<string, () => LLMProvider> = {
    claude:   () => new ClaudeProvider(),
    openai:   () => new OpenAIProvider(),
    deepseek: () => new DeepSeekProvider(),
    ollama:   () => new OllamaProvider(),
  };
  return map[name]?.() ?? new DeepSeekProvider();
}
```

### Config qua .env — đổi provider không cần deploy lại

```bash
# .env
LLM_PROVIDER=deepseek             # primary: claude | openai | deepseek | ollama
LLM_FALLBACK=claude,ollama        # fallback chain theo thứ tự

ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
DEEPSEEK_API_KEY=sk-...
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=gemma3:12b           # hoặc gemma3:4b tùy RAM
```

### So sánh providers cho use case classify tool

| Provider | Tốc độ | Chất lượng classify | Chi phí / 1000 tools | Ghi chú |
|---|---|---|---|---|
| **DeepSeek Chat** | ⚡ Nhanh | ⭐⭐⭐⭐ | ~$0.20 | **Primary recommend** — rẻ 10x, đủ tốt |
| **Claude Sonnet** | Trung bình | ⭐⭐⭐⭐⭐ | ~$2.00 | Dùng cho desc tiếng Việt cần chất lượng cao |
| **GPT-4o mini** | ⚡ Nhanh | ⭐⭐⭐⭐ | ~$0.60 | Fallback ổn, quen thuộc |
| **Gemma 4 local** | ⚡ Nhanh | ⭐⭐⭐ | $0 | Free, offline, cần tune prompt kỹ hơn |

**Chiến lược đề xuất:**
- `classify + tags + pricing` → **DeepSeek** (nhanh, rẻ, đủ dùng)
- `tagline + description tiếng Việt` → **Claude** (chất lượng cao hơn hẳn)
- Offline / dev local → **Ollama + Gemma** (free, không cần internet)

---

*Tài liệu này là living document — cập nhật theo từng phase.*  
*Tạo bởi: AI Compass Team · v1.3 · 2026*
