import { Controller, Get, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ContentService } from './content.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('content')
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get(':page')
  async getPageContent(@Param('page') page: string) {
    return this.contentService.getPageContent(page);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':page')
  async updatePageContent(
    @Param('page') page: string,
    @Body() data: Record<string, any>,
  ) {
    return this.contentService.updatePageContent(page, data);
  }
}
