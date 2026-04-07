import { IsOptional, IsString, IsIn, IsNumberString } from 'class-validator';
import { Transform } from 'class-transformer';

export class GetToolsQueryDto {
  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsIn(['free', 'freemium', 'paid'])
  pricing?: string;

  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @IsIn(['trending', 'hot', 'new'])
  badge?: string;

  @IsOptional()
  @IsIn(['upvotes', 'createdAt', 'viewCount', 'trendingScore'])
  sort?: string;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  page?: number = 1;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  limit?: number = 24;
}

export class SubmitToolDto {
  @IsString()
  name: string;

  @IsString()
  link: string;

  @IsString()
  tagline: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  category: string;

  @IsIn(['free', 'freemium', 'paid'])
  pricing: string;

  @IsOptional()
  @IsString()
  pricingDetail?: string;

  @IsOptional()
  @IsString()
  submittedBy?: string;
}
