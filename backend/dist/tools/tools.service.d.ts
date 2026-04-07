import { Model } from 'mongoose';
import { Tool, ToolDocument } from './tool.schema';
import { GetToolsQueryDto, SubmitToolDto } from './tools.dto';
export declare class ToolsService {
    private toolModel;
    constructor(toolModel: Model<ToolDocument>);
    findAll(query: GetToolsQueryDto): Promise<{
        data: (import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, Tool, {}, {}> & Tool & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }>)[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findBySlug(slug: string): Promise<ToolDocument>;
    upvote(slug: string): Promise<{
        upvotes: number;
    }>;
    incrementView(slug: string): Promise<void>;
    incrementClick(slug: string): Promise<void>;
    submit(dto: SubmitToolDto): Promise<Tool>;
    getCategories(): Promise<{
        count: number;
        slug: string;
        label: string;
        labelVi: string;
        emoji: string;
        description: string;
    }[]>;
}
