"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = require("mongoose");
const MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/ai_compass';
const toolSchema = new mongoose_1.default.Schema({
    slug: { type: String, required: true, unique: true },
    name: String,
    tagline: String,
    description: String,
    category: String,
    tags: [String],
    pricing: String,
    pricingDetail: String,
    link: String,
    logoUrl: String,
    badge: String,
    featured: Boolean,
    approved: Boolean,
    viewCount: Number,
    clickCount: Number,
    upvotes: Number,
    trendingScore: Number,
    externalMentions: Number,
    source: String,
    qualityScore: Number,
}, { timestamps: true, collection: 'tools' });
const ToolModel = mongoose_1.default.model('Tool', toolSchema);
const SEED_TOOLS = [
    {
        slug: 'chatgpt',
        name: 'ChatGPT',
        tagline: 'Mô hình ngôn ngữ tiên tiến nhất từ OpenAI cho đàm thoại và phân tích',
        description: 'ChatGPT là một trợ lý AI hội thoại do OpenAI phát triển, dựa trên nền tảng kiến trúc GPT-4. Nó có thể viết code, sáng tác nội dung, tóm tắt tài liệu và phân tích dữ liệu.',
        category: 'productivity',
        tags: ['chatbot', 'assistant', 'writing', 'coding'],
        pricing: 'freemium', pricingDetail: 'Free / $20/month',
        link: 'https://chat.openai.com',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
        badge: 'hot', featured: true, approved: true,
        viewCount: 15400, clickCount: 8200, upvotes: 2150,
        trendingScore: 95.5, externalMentions: 120, source: 'manual', qualityScore: 98,
    },
    {
        slug: 'midjourney',
        name: 'Midjourney',
        tagline: 'Trí tuệ nhân tạo tạo sinh hình ảnh đỉnh cao qua Discord',
        description: 'Midjourney là một phòng thí nghiệm độc lập sản xuất chương trình AI phân tích văn bản để kết xuất hình ảnh nghệ thuật chất lượng cao thông qua Discord.',
        category: 'image-video',
        tags: ['image-generation', 'art', 'design'],
        pricing: 'paid', pricingDetail: 'Từ $10/tháng',
        link: 'https://www.midjourney.com',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Midjourney_Emblem.png',
        badge: 'trending', featured: true, approved: true,
        viewCount: 12100, clickCount: 6500, upvotes: 1845,
        trendingScore: 89.2, externalMentions: 85, source: 'manual', qualityScore: 95,
    },
    {
        slug: 'cursor',
        name: 'Cursor',
        tagline: 'AI Code Editor định nghĩa lại cách lập trình',
        description: 'Cursor là một IDE được thiết kế chuyên biệt tích hợp AI mạnh mẽ. Nó giúp developer viết mã nhanh hơn với dự đoán thông minh, chat cùng codebase và debug tự động.',
        category: 'coding',
        tags: ['ide', 'editor', 'copilot', 'vscode'],
        pricing: 'freemium', pricingDetail: 'Free / $20/month',
        link: 'https://cursor.com',
        badge: 'new', featured: true, approved: true,
        viewCount: 8900, clickCount: 4200, upvotes: 1205,
        trendingScore: 78.4, externalMentions: 40, source: 'manual', qualityScore: 92,
    },
    {
        slug: 'runway-gen-2',
        name: 'Runway Gen-2',
        tagline: 'Tạo video ma thuật từ văn bản, hình ảnh, hoặc video clip',
        description: 'Runway cung cấp bộ công cụ biên tập video trực tuyến AI. Gen-2 cho phép tạo Text-to-Video với độ ổn định cao, phong cách điện ảnh, chi phí thấp.',
        category: 'image-video',
        tags: ['video-generation', 'synthesis', 'editing'],
        pricing: 'freemium', pricingDetail: 'Free trial / $15/month',
        link: 'https://runwayml.com',
        badge: null, featured: false, approved: true,
        viewCount: 6540, clickCount: 3100, upvotes: 892,
        trendingScore: 65.1, externalMentions: 35, source: 'manual', qualityScore: 88,
    },
    {
        slug: 'v0-dev',
        name: 'v0.dev',
        tagline: 'UI Engineering thông minh từ Vercel tạo React component từ Text',
        description: 'v0.dev sử dụng AI tạo sinh để chuyển đổi text prompt thành mã UI (React, Tailwind CSS, Shadcn) theo thời gian thực, phù hợp với chuẩn nghiệp vụ.',
        category: 'design-ui',
        tags: ['react', 'tailwind', 'ui-generator', 'vercel'],
        pricing: 'freemium', pricingDetail: 'Free / $20/month',
        link: 'https://v0.dev',
        badge: 'trending', featured: true, approved: true,
        viewCount: 11020, clickCount: 5200, upvotes: 1450,
        trendingScore: 80.5, externalMentions: 55, source: 'manual', qualityScore: 94,
    },
    {
        slug: 'claude',
        name: 'Claude',
        tagline: 'Trợ lý AI an toàn và thông minh từ Anthropic',
        description: 'Claude là mô hình ngôn ngữ lớn do Anthropic phát triển với phương pháp Constitutional AI để đảm bảo an toàn. Claude 3 có khả năng suy luận, phân tích dài và viết code xuất sắc.',
        category: 'productivity',
        tags: ['chatbot', 'assistant', 'writing', 'analysis'],
        pricing: 'freemium', pricingDetail: 'Free / $20/month',
        link: 'https://claude.ai',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Claude_AI_logo.svg',
        badge: 'hot', featured: true, approved: true,
        viewCount: 9800, clickCount: 5500, upvotes: 1650,
        trendingScore: 85.3, externalMentions: 90, source: 'manual', qualityScore: 96,
    },
    {
        slug: 'perplexity',
        name: 'Perplexity AI',
        tagline: 'Search engine thông minh kết hợp AI để tìm kiếm và tóm tắt thông tin',
        description: 'Perplexity AI là công cụ tìm kiếm thế hệ mới sử dụng AI để tổng hợp thông tin từ nhiều nguồn, đưa ra câu trả lời chi tiết kèm trích dẫn rõ ràng.',
        category: 'research',
        tags: ['search', 'research', 'synthesis'],
        pricing: 'freemium', pricingDetail: 'Free / $20/month',
        link: 'https://perplexity.ai',
        badge: 'trending', featured: false, approved: true,
        viewCount: 7200, clickCount: 3900, upvotes: 1102,
        trendingScore: 72.8, externalMentions: 60, source: 'manual', qualityScore: 90,
    },
    {
        slug: 'suno',
        name: 'Suno',
        tagline: 'Tạo nhạc hoàn chỉnh từ văn bản với giọng ca và nhạc cụ',
        description: 'Suno cho phép tạo ra các bài hát hoàn chỉnh chỉ từ một text prompt, bao gồm giọng ca, nhạc cụ và lời bài hát. Chất lượng âm thanh ấn tượng, phù hợp nhiều thể loại.',
        category: 'audio-music',
        tags: ['music-generation', 'audio', 'creative'],
        pricing: 'freemium', pricingDetail: 'Free / $10/month',
        link: 'https://suno.com',
        badge: 'new', featured: false, approved: true,
        viewCount: 5500, clickCount: 2800, upvotes: 820,
        trendingScore: 68.4, externalMentions: 30, source: 'manual', qualityScore: 86,
    },
    {
        slug: 'github-copilot',
        name: 'GitHub Copilot',
        tagline: 'Trợ lý lập trình AI nằm ngay trong IDE của bạn',
        description: 'GitHub Copilot là công cụ AI pair-programming được phát triển bởi GitHub và OpenAI. Nó đề xuất code, viết hàm hoàn chỉnh và hỗ trợ hầu hết ngôn ngữ lập trình.',
        category: 'coding',
        tags: ['coding', 'autocomplete', 'github', 'vscode'],
        pricing: 'paid', pricingDetail: '$10/month',
        link: 'https://github.com/features/copilot',
        badge: null, featured: false, approved: true,
        viewCount: 14200, clickCount: 7800, upvotes: 1920,
        trendingScore: 82.1, externalMentions: 110, source: 'manual', qualityScore: 93,
    },
    {
        slug: 'elevenlabs',
        name: 'ElevenLabs',
        tagline: 'Text-to-Speech AI với giọng đọc tự nhiên nhất thế giới',
        description: 'ElevenLabs cung cấp công nghệ tổng hợp giọng nói AI tiên tiến, cho phép clone giọng nói và tạo audio với chất lượng cực cao bằng 29 ngôn ngữ.',
        category: 'audio-music',
        tags: ['tts', 'voice', 'audio', 'podcast'],
        pricing: 'freemium', pricingDetail: 'Free / $5/month',
        link: 'https://elevenlabs.io',
        badge: 'trending', featured: false, approved: true,
        viewCount: 8100, clickCount: 4100, upvotes: 1150,
        trendingScore: 74.6, externalMentions: 50, source: 'manual', qualityScore: 91,
    },
];
async function seed() {
    console.log('🌱 Connecting to MongoDB...');
    await mongoose_1.default.connect(MONGODB_URI);
    console.log('✅ Connected.');
    for (const tool of SEED_TOOLS) {
        await ToolModel.findOneAndUpdate({ slug: tool.slug }, { $set: tool }, { upsert: true, new: true });
        console.log(`  ✓ ${tool.name}`);
    }
    console.log(`\n🎉 Seeded ${SEED_TOOLS.length} tools successfully!`);
    await mongoose_1.default.disconnect();
}
seed().catch((err) => {
    console.error('❌ Seed failed:', err);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map