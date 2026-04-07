import { ToolsService } from './tools.service';
import { GetToolsQueryDto, SubmitToolDto } from './tools.dto';
export declare class ToolsController {
    private readonly toolsService;
    constructor(toolsService: ToolsService);
    findAll(query: GetToolsQueryDto): Promise<{
        data: (import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, import("./tool.schema").Tool, {}, {}> & import("./tool.schema").Tool & {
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
    getCategories(): Promise<{
        count: number;
        slug: string;
        label: string;
        labelVi: string;
        emoji: string;
        description: string;
    }[]>;
    findOne(slug: string): Promise<import("mongoose").Document<unknown, {}, import("./tool.schema").Tool, {}, {}> & import("./tool.schema").Tool & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
    submit(dto: SubmitToolDto): Promise<import("./tool.schema").Tool>;
    upvote(slug: string): Promise<{
        upvotes: number;
    }>;
    incrementView(slug: string): Promise<void>;
}
