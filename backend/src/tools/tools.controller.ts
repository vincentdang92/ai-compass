import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ToolsService } from './tools.service';
import { GetToolsQueryDto, SubmitToolDto } from './tools.dto';

@Controller('tools')
export class ToolsController {
  constructor(private readonly toolsService: ToolsService) {}

  /** GET /api/tools */
  @Get()
  findAll(@Query() query: GetToolsQueryDto) {
    return this.toolsService.findAll(query);
  }

  /** GET /api/categories */
  @Get('/categories')
  getCategories() {
    return this.toolsService.getCategories();
  }

  /** GET /api/tools/:slug */
  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.toolsService.findBySlug(slug);
  }

  /** POST /api/tools/submit */
  @Post('submit')
  @HttpCode(HttpStatus.CREATED)
  submit(@Body() dto: SubmitToolDto) {
    return this.toolsService.submit(dto);
  }

  /** POST /api/tools/:slug/upvote */
  @Post(':slug/upvote')
  @HttpCode(HttpStatus.OK)
  upvote(@Param('slug') slug: string) {
    return this.toolsService.upvote(slug);
  }

  /** POST /api/tools/:slug/view */
  @Post(':slug/view')
  @HttpCode(HttpStatus.NO_CONTENT)
  incrementView(@Param('slug') slug: string) {
    return this.toolsService.incrementView(slug);
  }
}
