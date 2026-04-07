import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ToolDocument = HydratedDocument<Tool>;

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

@Schema({ timestamps: true, collection: 'tools' })
export class Tool {
  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, maxlength: 200 })
  tagline: string;

  @Prop({ default: '' })
  description: string;

  @Prop({ required: true })
  category: ToolCategory;

  @Prop({ type: [String], default: [] })
  tags: string[];

  @Prop({ enum: ['free', 'freemium', 'paid'], required: true })
  pricing: string;

  @Prop()
  pricingDetail?: string;

  @Prop({ required: true })
  link: string;

  @Prop()
  logoUrl?: string;

  @Prop({ type: [String], default: [] })
  screenshots: string[];

  @Prop({ enum: ['trending', 'hot', 'new', null], default: null })
  badge?: string | null;

  @Prop({ default: false })
  featured: boolean;

  @Prop({ default: false })
  approved: boolean;

  @Prop()
  submittedBy?: string;

  // Tracking signals
  @Prop({ default: 0 })
  viewCount: number;

  @Prop({ default: 0 })
  clickCount: number;

  @Prop({ default: 0 })
  upvotes: number;

  @Prop({ default: 0 })
  trendingScore: number;

  @Prop({ default: 0 })
  externalMentions: number;

  // Crawler metadata
  @Prop({ enum: ['manual', 'product-hunt', 'hacker-news', 'reddit', 'scraper'], default: 'manual' })
  source: string;

  @Prop()
  sourceId?: string;

  @Prop()
  productHuntVotes?: number;

  @Prop()
  githubStars?: number;

  @Prop({ default: 0 })
  qualityScore: number;

  @Prop()
  enrichedAt?: Date;
}

export const ToolSchema = SchemaFactory.createForClass(Tool);

// Indexes
ToolSchema.index({ category: 1, approved: 1 });
ToolSchema.index({ trendingScore: -1 });
ToolSchema.index({ upvotes: -1 });
ToolSchema.index({ createdAt: -1 });
ToolSchema.index({ name: 'text', tagline: 'text', tags: 'text' });
