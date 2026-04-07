import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tool, ToolDocument } from './tool.schema';
import { GetToolsQueryDto, SubmitToolDto } from './tools.dto';
import { CATEGORIES } from '../constants/categories';

@Injectable()
export class ToolsService {
  constructor(@InjectModel(Tool.name) private toolModel: Model<ToolDocument>) {}

  async findAll(query: GetToolsQueryDto) {
    const {
      category,
      pricing,
      q,
      badge,
      sort = 'trendingScore',
      page = 1,
      limit = 24,
    } = query;

    const filter: Record<string, unknown> = { approved: true };

    if (category && category !== 'all') filter.category = category;
    if (pricing && pricing !== 'all') filter.pricing = pricing;
    if (badge) filter.badge = badge;

    if (q) {
      filter.$text = { $search: q };
    }

    const sortMap: Record<string, string> = {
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

  async findBySlug(slug: string): Promise<ToolDocument> {
    const tool = await this.toolModel.findOne({ slug, approved: true }).lean();
    if (!tool) throw new NotFoundException(`Tool '${slug}' not found`);
    return tool as ToolDocument;
  }

  async upvote(slug: string) {
    const tool = await this.toolModel.findOneAndUpdate(
      { slug, approved: true },
      { $inc: { upvotes: 1 } },
      { new: true },
    );
    if (!tool) throw new NotFoundException(`Tool '${slug}' not found`);
    return { upvotes: tool.upvotes };
  }

  async incrementView(slug: string) {
    await this.toolModel.updateOne({ slug }, { $inc: { viewCount: 1 } });
  }

  async incrementClick(slug: string) {
    await this.toolModel.updateOne({ slug }, { $inc: { clickCount: 1 } });
  }

  async submit(dto: SubmitToolDto): Promise<Tool> {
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

    const countMap: Record<string, number> = {};
    for (const c of counts) countMap[c._id] = c.count;

    return CATEGORIES.map((cat) => ({
      ...cat,
      count: countMap[cat.slug] ?? 0,
    }));
  }
}
