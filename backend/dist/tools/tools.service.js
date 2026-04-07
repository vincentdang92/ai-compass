"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tool_schema_1 = require("./tool.schema");
const categories_1 = require("../constants/categories");
let ToolsService = class ToolsService {
    constructor(toolModel) {
        this.toolModel = toolModel;
    }
    async findAll(query) {
        const { category, pricing, q, badge, sort = 'trendingScore', page = 1, limit = 24, } = query;
        const filter = { approved: true };
        if (category && category !== 'all')
            filter.category = category;
        if (pricing && pricing !== 'all')
            filter.pricing = pricing;
        if (badge)
            filter.badge = badge;
        if (q) {
            filter.$text = { $search: q };
        }
        const sortMap = {
            upvotes: '-upvotes',
            createdAt: '-createdAt',
            viewCount: '-viewCount',
            trendingScore: '-trendingScore',
        };
        const sortField = sortMap[sort] ?? '-trendingScore';
        const skip = (page - 1) * limit;
        const [tools, total] = await Promise.all([
            this.toolModel
                .find(filter)
                .sort(sortField)
                .skip(skip)
                .limit(limit)
                .lean(),
            this.toolModel.countDocuments(filter),
        ]);
        return {
            data: tools,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findBySlug(slug) {
        const tool = await this.toolModel.findOne({ slug, approved: true }).lean();
        if (!tool)
            throw new common_1.NotFoundException(`Tool '${slug}' not found`);
        return tool;
    }
    async upvote(slug) {
        const tool = await this.toolModel.findOneAndUpdate({ slug, approved: true }, { $inc: { upvotes: 1 } }, { new: true });
        if (!tool)
            throw new common_1.NotFoundException(`Tool '${slug}' not found`);
        return { upvotes: tool.upvotes };
    }
    async incrementView(slug) {
        await this.toolModel.updateOne({ slug }, { $inc: { viewCount: 1 } });
    }
    async incrementClick(slug) {
        await this.toolModel.updateOne({ slug }, { $inc: { clickCount: 1 } });
    }
    async submit(dto) {
        const slug = dto.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
        const tool = new this.toolModel({
            ...dto,
            slug,
            approved: false,
            source: 'manual',
            qualityScore: 0,
        });
        return tool.save();
    }
    async getCategories() {
        const counts = await this.toolModel.aggregate([
            { $match: { approved: true } },
            { $group: { _id: '$category', count: { $sum: 1 } } },
        ]);
        const countMap = {};
        for (const c of counts)
            countMap[c._id] = c.count;
        return categories_1.CATEGORIES.map((cat) => ({
            ...cat,
            count: countMap[cat.slug] ?? 0,
        }));
    }
};
exports.ToolsService = ToolsService;
exports.ToolsService = ToolsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tool_schema_1.Tool.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ToolsService);
//# sourceMappingURL=tools.service.js.map