import { Module } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { InquiryModule } from '../inquiry/inquiry.module';
import { BlogModule } from '../blog/blog.module';

@Module({
  imports: [InquiryModule, BlogModule],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
