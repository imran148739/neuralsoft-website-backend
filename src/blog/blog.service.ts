import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BlogPost } from './blog.entity';
import { CreateBlogDto } from './dto/create-blog.dto';

@Injectable()
export class BlogService implements OnModuleInit {
  constructor(
    @InjectRepository(BlogPost)
    private blogRepository: Repository<BlogPost>,
  ) {}

  async onModuleInit() {
    try {
      const blogCount = await this.blogRepository.count();
      if (blogCount === 0) {
        const posts = [
          {
            title: 'The Future of AI Automation in 2026',
            slug: 'the-future-of-ai-automation-in-2026',
            excerpt: 'Explore how agentic AI and automated workflows are transforming corporate environments and maximizing output.',
            content: `The business landscape is changing at an unprecedented pace. In 2026, AI is no longer a simple chatbot answering queries; it is a workforce multiplier that automates complex processes end-to-end.

At NeuralSoft Technologies, we believe that AI Automation is the key to unlocking true enterprise efficiency. Agentic workflows allow multiple specialized models to coordinate, execute, and verify tasks autonomously. From reading invoices to scheduling shipping logs, AI can accomplish in minutes what took human operators hours.

### Key Drivers of 2026 AI Automation:
1. **Agentic Workflows**: Autonomous agents executing actions based on loose instructions.
2. **Vision-Language Models**: Extracting data from unstructured diagrams, designs, and videos.
3. **Hyper-Personalization**: Automating customer interactions at scale without losing the human touch.

By adopting AI Automation, companies can reduce operational costs by up to 40% and eliminate mundane data entry errors altogether.`,
            category: 'AI Trends',
            imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
            readTime: '5 min read',
          },
          {
            title: 'How RPA is Streamlining Office Operations',
            slug: 'how-rpa-is-streamlining-office-operations',
            excerpt: 'Learn how Robotic Process Automation removes bottlenecks in accounts payable, HR onboarding, and system syncing.',
            content: `Robotic Process Automation (RPA) combined with AI is creating "Intelligent Automation." Simple scripts are being replaced by adaptive, self-learning systems that can handle deviations without breaking down.

Consider a standard finance team processing invoices. Traditionally, someone downloads attachments, transcribes fields, matches purchase orders, and uploads them to ERP software. With modern AI-driven RPA, this whole pipeline is run in the background.

### Real World Impact:
- **Finance**: Invoice validation and automated ledger balancing.
- **HR**: Automatically sending contracts, checking IDs, and provisioning laptop software.
- **Logistics**: Instantly parsing cargo manifests and routing trucks based on traffic patterns.

NeuralSoft Technologies designs and builds customized RPA solutions that bridge your legacy systems with cutting-edge AI pipelines.`,
            category: 'Case Studies',
            imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
            readTime: '4 min read',
          },
          {
            title: 'Implementing Intelligent Document Processing',
            slug: 'implementing-intelligent-document-processing',
            excerpt: 'A comprehensive guide on leveraging LLMs and OCR to extract information from PDFs, scans, and emails.',
            content: `Unstructured data is the biggest bottleneck in enterprise operations. Over 80% of business documents are in PDF, scan, or email form. Intelligent Document Processing (IDP) resolves this by converting raw text and images into structured databases.

Unlike legacy OCR which relies on fixed coordinates, modern IDP uses Large Language Models (LLMs) to understand context. It does not matter if an invoice changes layout; the AI understands what "Total Due" means wherever it appears on the page.

### The IDP Pipeline:
1. **Ingestion**: Fetching documents from email attachments, cloud storage, or APIs.
2. **Extraction**: Reading fields using vision-capable LLMs.
3. **Validation**: Double-checking figures (e.g., verifying that Subtotal + Tax = Total).
4. **Integration**: Writing the verified data to your database, SAP, or Salesforce.

Our clients have seen up to a 90% reduction in processing time after integrating NeuralSoft's IDP system. Contact us today to see a custom demo.`,
            category: 'Automation Guides',
            imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
            readTime: '6 min read',
          },
        ];

        for (const post of posts) {
          const blog = this.blogRepository.create(post);
          await this.blogRepository.save(blog);
        }
        console.log('Seeded 3 sample blog posts.');
      }
    } catch (err) {
      console.error('Failed to seed blog posts:', err);
    }
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '') // remove special chars
      .replace(/[\s_]+/g, '-')       // replace spaces and underscores with hyphens
      .replace(/-+/g, '-');         // remove duplicate hyphens
  }

  async create(createBlogDto: CreateBlogDto): Promise<BlogPost> {
    const blog = this.blogRepository.create(createBlogDto);
    blog.slug = this.generateSlug(createBlogDto.title);
    
    // Check if slug is unique, adjust if needed
    let slugExists = await this.blogRepository.findOne({ where: { slug: blog.slug } });
    let count = 1;
    const baseSlug = blog.slug;
    while (slugExists) {
      blog.slug = `${baseSlug}-${count}`;
      slugExists = await this.blogRepository.findOne({ where: { slug: blog.slug } });
      count++;
    }
    
    return this.blogRepository.save(blog);
  }

  async findAll(): Promise<BlogPost[]> {
    return this.blogRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<BlogPost> {
    const post = await this.blogRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException(`Blog post with ID ${id} not found`);
    }
    return post;
  }

  async findBySlug(slug: string): Promise<BlogPost> {
    const post = await this.blogRepository.findOne({ where: { slug } });
    if (!post) {
      throw new NotFoundException(`Blog post with slug "${slug}" not found`);
    }
    return post;
  }

  async update(id: number, updateBlogDto: CreateBlogDto): Promise<BlogPost> {
    const blog = await this.findOne(id);
    
    // Update slug if title changed
    if (blog.title !== updateBlogDto.title) {
      blog.slug = this.generateSlug(updateBlogDto.title);
      let slugExists = await this.blogRepository.findOne({ where: { slug: blog.slug } });
      let count = 1;
      const baseSlug = blog.slug;
      while (slugExists && slugExists.id !== id) {
        blog.slug = `${baseSlug}-${count}`;
        slugExists = await this.blogRepository.findOne({ where: { slug: blog.slug } });
        count++;
      }
    }

    Object.assign(blog, updateBlogDto);
    return this.blogRepository.save(blog);
  }

  async remove(id: number): Promise<void> {
    const result = await this.blogRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Blog post with ID ${id} not found`);
    }
  }

  async getCount(): Promise<number> {
    return this.blogRepository.count();
  }
}
