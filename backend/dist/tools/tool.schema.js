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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolSchema = exports.Tool = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let Tool = class Tool {
};
exports.Tool = Tool;
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true }),
    __metadata("design:type", String)
], Tool.prototype, "slug", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Tool.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, maxlength: 200 }),
    __metadata("design:type", String)
], Tool.prototype, "tagline", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: '' }),
    __metadata("design:type", String)
], Tool.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Tool.prototype, "category", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], Tool.prototype, "tags", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['free', 'freemium', 'paid'], required: true }),
    __metadata("design:type", String)
], Tool.prototype, "pricing", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tool.prototype, "pricingDetail", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Tool.prototype, "link", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tool.prototype, "logoUrl", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [String], default: [] }),
    __metadata("design:type", Array)
], Tool.prototype, "screenshots", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['trending', 'hot', 'new', null], default: null }),
    __metadata("design:type", String)
], Tool.prototype, "badge", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Tool.prototype, "featured", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], Tool.prototype, "approved", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tool.prototype, "submittedBy", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Tool.prototype, "viewCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Tool.prototype, "clickCount", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Tool.prototype, "upvotes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Tool.prototype, "trendingScore", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Tool.prototype, "externalMentions", void 0);
__decorate([
    (0, mongoose_1.Prop)({ enum: ['manual', 'product-hunt', 'hacker-news', 'reddit', 'scraper'], default: 'manual' }),
    __metadata("design:type", String)
], Tool.prototype, "source", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Tool.prototype, "sourceId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tool.prototype, "productHuntVotes", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], Tool.prototype, "githubStars", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Tool.prototype, "qualityScore", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], Tool.prototype, "enrichedAt", void 0);
exports.Tool = Tool = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true, collection: 'tools' })
], Tool);
exports.ToolSchema = mongoose_1.SchemaFactory.createForClass(Tool);
exports.ToolSchema.index({ category: 1, approved: 1 });
exports.ToolSchema.index({ trendingScore: -1 });
exports.ToolSchema.index({ upvotes: -1 });
exports.ToolSchema.index({ createdAt: -1 });
exports.ToolSchema.index({ name: 'text', tagline: 'text', tags: 'text' });
//# sourceMappingURL=tool.schema.js.map