import { HydratedDocument } from 'mongoose';
export type ToolDocument = HydratedDocument<Tool>;
export type ToolCategory = 'image-video' | 'coding' | 'writing' | 'audio-music' | 'productivity' | 'design-ui' | 'data-analytics' | 'research' | 'other';
export declare class Tool {
    slug: string;
    name: string;
    tagline: string;
    description: string;
    category: ToolCategory;
    tags: string[];
    pricing: string;
    pricingDetail?: string;
    link: string;
    logoUrl?: string;
    screenshots: string[];
    badge?: string | null;
    featured: boolean;
    approved: boolean;
    submittedBy?: string;
    viewCount: number;
    clickCount: number;
    upvotes: number;
    trendingScore: number;
    externalMentions: number;
    source: string;
    sourceId?: string;
    productHuntVotes?: number;
    githubStars?: number;
    qualityScore: number;
    enrichedAt?: Date;
}
export declare const ToolSchema: import("mongoose").Schema<Tool, import("mongoose").Model<Tool, any, any, any, import("mongoose").Document<unknown, any, Tool, any, {}> & Tool & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Tool, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Tool>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Tool> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
