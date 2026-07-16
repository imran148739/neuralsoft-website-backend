import { Injectable } from '@nestjs/common';
import { InquiryService } from '../inquiry/inquiry.service';
import { BlogService } from '../blog/blog.service';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly inquiryService: InquiryService,
    private readonly blogService: BlogService,
  ) {}

  async getDashboardMetrics() {
    const totalInquiries = await this.inquiryService.getCount();
    const inquiriesByStatus = await this.inquiryService.getCountsByStatus();
    const totalBlogs = await this.blogService.getCount();

    return {
      totalInquiries,
      inquiriesByStatus,
      totalBlogs,
    };
  }
}
