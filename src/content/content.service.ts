import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageContent } from './content.entity';

@Injectable()
export class ContentService implements OnModuleInit {
  constructor(
    @InjectRepository(PageContent)
    private readonly contentRepository: Repository<PageContent>,
  ) {}

  // Seed default homepage content if database is empty on start
  async onModuleInit() {
    const homeContent = await this.contentRepository.findOne({ where: { page: 'home' } });
    if (!homeContent) {
      const defaultHomeData = {
        heroTitle: 'Automate Your Operations with Agentic Intelligence',
        heroSubtitle: 'NeuralSoft Technologies designs, builds, and deploys custom AI workflows and autonomous agents that free your team from tedious operations.',
        heroCtaText: 'Schedule Free Audit',
        heroCtaLink: '/contact',
        feature1Title: 'Hyper-Speed Execution',
        feature1Desc: 'Run background operations 10x faster than manual data transcription and verification.',
        feature2Title: 'Agentic Workflows',
        feature2Desc: 'Deploy AI agents that collaborate and solve multi-step problems autonomously.',
        feature3Title: '99.9% Extraction Accuracy',
        feature3Desc: 'Combine advanced LLM understanding with programmatic data validators to eliminate human error.',
        ctaTitle: 'Ready to eliminate your administrative bottlenecks?',
        ctaSubtitle: 'Get in touch with NeuralSoft Technologies today. Our specialists will design a tailor-made automation roadmap for your company.',
        ctaButtonText: 'Start Automating Now',
      };

      const newContent = this.contentRepository.create({
        page: 'home',
        data: defaultHomeData,
      });
      await this.contentRepository.save(newContent);
      console.log('seeded default homepage contents.');
    }
    
    const servicesContent = await this.contentRepository.findOne({ where: { page: 'services' } });
    if (!servicesContent) {
      const defaultServicesData = {
        pageTitle: 'Our AI Automation Solutions',
        pageSubtitle: 'From smart OCR processing to private LLM deployments, we develop end-to-end systems that eliminate operational drag and human errors.',
        service1Title: 'Workflow Automation',
        service1Desc: 'End-to-end robotic process automation combined with decision-making AI agents. Connect APIs, databases, legacy applications, and email clients seamlessly.',
        service1Cap1: 'API Integrations',
        service1Cap2: 'Legacy RPA Wrappers',
        service1Cap3: 'Error Recovery Triggers',
        service1Cap4: 'Multi-System Syncing',
        service2Title: 'AI Conversational Agents',
        service2Desc: 'Deploy advanced conversational agents powered by custom-tuned LLMs. Integrate with Slack, WhatsApp, email, or your web platform to provide context-rich instant replies.',
        service2Cap1: 'Context retention',
        service2Cap2: 'Multi-lingual support',
        service2Cap3: 'CRM data synchronization',
        service2Cap4: 'Automatic escalation policies',
        service3Title: 'Intelligent Document Processing (IDP)',
        service3Desc: 'Extract structured information from unstructured PDF files, images, emails, and cargo logs. Eliminate typing mistakes and cut down processing time by 90%.',
        service3Cap1: 'Invoice & Receipt Extraction',
        service3Cap2: 'Contract Analysis',
        service3Cap3: 'Multi-page classification',
        service3Cap4: 'Data cross-checking rules',
        service4Title: 'Custom AI & LLM Fine-Tuning',
        service4Desc: 'Train models on your company data or implement Retrieval-Augmented Generation (RAG) to build localized search engines that know everything about your operations.',
        service4Cap1: 'Local RAG Engines',
        service4Cap2: 'Private Host Deployments',
        service4Cap3: 'Vector database setup',
        service4Cap4: 'Model quantization & cost reduction',
        pipelineTitle: 'See How It Connects',
        pipelineDesc1: 'Our custom integrations link data extraction, verification databases, and third-party dashboards.',
        pipelineDesc2: 'Click the start button to watch a simulated Invoice Automation Pipeline run step-by-step.',
      };

      const newContent = this.contentRepository.create({
        page: 'services',
        data: defaultServicesData,
      });
      await this.contentRepository.save(newContent);
      console.log('seeded default services page contents.');
    }

    const blogContent = await this.contentRepository.findOne({ where: { page: 'blog' } });
    if (!blogContent) {
      const defaultBlogData = {
        pageTitle: 'Insights & Case Studies',
        pageSubtitle: 'Read about our latest research in agentic AI, implementation guides for document processing, and real-world efficiency success stories.',
        ctaHeading: 'Want similar efficiencies for your business?',
        ctaSubtext: 'Let us deploy these custom IDP pipelines and agent networks directly into your operations.',
        ctaButtonText: 'Get Free Consultation',
        ctaButtonLink: '/contact',
      };
      const newContent = this.contentRepository.create({ page: 'blog', data: defaultBlogData });
      await this.contentRepository.save(newContent);
      console.log('seeded default blog page contents.');
    }

    const contactContent = await this.contentRepository.findOne({ where: { page: 'contact' } });
    if (!contactContent) {
      const defaultContactData = {
        pageTitle: "Let's Build Something Smart",
        pageSubtitle: 'Ready to streamline your operational processes? Get in touch with our engineers. We respond to all inquiries within 24 business hours.',
        address: '100 AI Boulevard, Suite 500\nInnovation District, Boston, MA',
        phone: '+1 (800) 555-0199',
        email: 'hello@neuralsoft.ai',
        faqSectionTitle: 'Frequently Asked Questions',
        faq1Q: 'How long does a typical automation project take to implement?',
        faq1A: 'A simple IDP or chatbot project can be deployed in 2 to 4 weeks. Complex multi-agent workflow automations that sync with legacy databases typically take 6 to 12 weeks, including rigorous validation testing.',
        faq2Q: 'Do you deploy solutions on-premise or in the cloud?',
        faq2A: 'We support both configurations. For finance, healthcare, or government operations with strict compliance, we can deploy open-source models (like LLaMA or Mistral) on your private on-premise GPU servers.',
        faq3Q: 'What legacy software systems are you able to integrate with?',
        faq3A: 'We can automate workflows with SAP, Salesforce, Microsoft Dynamics, HubSpot, as well as legacy desktop apps using customized RPA scripting that interacts directly with user interfaces if API endpoints are not available.',
        faq4Q: 'What is your billing model?',
        faq4A: 'We charge an initial design and setup fee for creating your custom workflows, followed by a monthly support fee which covers model maintenance, monitoring pipelines, and adapting to target UI changes.',
      };
      const newContent = this.contentRepository.create({ page: 'contact', data: defaultContactData });
      await this.contentRepository.save(newContent);
      console.log('seeded default contact page contents.');
    }

    const aboutContent = await this.contentRepository.findOne({ where: { page: 'about' } });
    if (!aboutContent) {
      const defaultAboutData = {
        pageTitle: 'Pioneering the Era of Autonomous Business',
        pageSubtitle1: 'Founded in 2023, NeuralSoft Technologies was born from a simple thesis: human intelligence is too valuable to spend copying fields across spreadsheet columns.',
        pageSubtitle2: 'We engineer intelligent networks of AI agents that integrate with your existing APIs, emails, and legacy systems to get work done with absolute precision.',
        stat1Value: '20M+',
        stat1Label: 'Fields Parsed',
        stat2Value: '45k+',
        stat2Label: 'Hours Saved',
        stat3Value: '99.9%',
        stat3Label: 'Accuracy',
        stat4Value: '24/7',
        stat4Label: 'Autopilot Uptime',
        principlesTitle: 'Our Core Principles',
        principlesSubtitle: 'The values that dictate how we write code, structure database interactions, and handle client security.',
        principle1Title: 'Precision First',
        principle1Desc: 'We believe automation is useless without extreme accuracy. We build verification checks into every AI loop.',
        principle2Title: 'Radical Transparency',
        principle2Desc: 'We model exactly how our agents make decisions. No black boxes. Log files, metrics, and audits are front and center.',
        principle3Title: 'Secure & Compliant',
        principle3Desc: 'We prioritize data hygiene. Whether deploying locally or on-premise, your core enterprise files remain yours alone.',
        principle4Title: 'Human-in-the-Loop',
        principle4Desc: 'Our automations assist humans, not replace them. We design triggers that route edge cases to human specialists.',
        team1Name: 'Dr. Evelyn Carter',
        team1Role: 'CEO & Founder',
        team1Bio: 'Former AI Research Lead with 12+ years of experience in enterprise systems and neural language parsing.',
        team2Name: 'Marcus Vance',
        team2Role: 'Chief AI Architect',
        team2Bio: 'Expert in local RAG architectures, model fine-tuning, and setting up high-performance semantic search structures.',
        team3Name: 'Sarah Chen',
        team3Role: 'Lead Workflow Automation Engineer',
        team3Bio: 'Specialist in bridging modern LLMs with legacy ERP databases and building zero-downtime RPA agents.',
        milestonesTitle: 'Milestone Journey',
        milestonesSubtitle: 'Our growth and expansion over the years as we push the envelope in intelligent automation.',
        milestone1Year: '2023',
        milestone1Title: 'NeuralSoft Founded',
        milestone1Desc: 'Started with a core team of three researchers in Boston, building advanced OCR pipelines.',
        milestone2Year: '2024',
        milestone2Title: 'v1.0 Agent Launch',
        milestone2Desc: 'Released our proprietary agentic orchestration platform, executing multi-system tasks.',
        milestone3Year: '2025',
        milestone3Title: 'Enterprise RAG Tuning',
        milestone3Desc: 'Successfully deployed locally-hosted, private LLMs for Fortune 500 financial clients.',
      };

      const newContent = this.contentRepository.create({
        page: 'about',
        data: defaultAboutData,
      });
      await this.contentRepository.save(newContent);
      console.log('seeded default about page contents.');
    }
  }

  async getPageContent(page: string): Promise<Record<string, any>> {
    const record = await this.contentRepository.findOne({ where: { page } });
    return record ? record.data : {};
  }

  async updatePageContent(page: string, data: Record<string, any>): Promise<Record<string, any>> {
    let record = await this.contentRepository.findOne({ where: { page } });
    if (!record) {
      record = this.contentRepository.create({ page, data });
    } else {
      record.data = { ...record.data, ...data };
    }
    const saved = await this.contentRepository.save(record);
    return saved.data;
  }
}
