export declare class GetToolsQueryDto {
    category?: string;
    pricing?: string;
    q?: string;
    badge?: string;
    sort?: string;
    page?: number;
    limit?: number;
}
export declare class SubmitToolDto {
    name: string;
    link: string;
    tagline: string;
    description?: string;
    category: string;
    pricing: string;
    pricingDetail?: string;
    submittedBy?: string;
}
