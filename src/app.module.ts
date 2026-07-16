import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { InquiryModule } from './inquiry/inquiry.module';
import { BlogModule } from './blog/blog.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { User } from './auth/user.entity';
import { Inquiry } from './inquiry/inquiry.entity';
import { BlogPost } from './blog/blog.entity';
import { PageContent } from './content/content.entity';
import { ContentModule } from './content/content.module';

@Module({
  imports: [
    // Load .env globally so all modules can use ConfigService
    ConfigModule.forRoot({ isGlobal: true }),

    // Database connection — reads values from .env
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',

        // 🚀 Cloud Database URL (Adaptable will automatically inject this)
        url: config.get<string>('DATABASE_URL'),

        // 💻 Local Machine Fallbacks (Used if DATABASE_URL is not found)
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.get<string>('DB_USERNAME', 'root'),
        password: config.get<string>('DB_PASSWORD', ''),
        database: config.get<string>('DB_NAME', 'neuralsoft_db'),

        entities: [User, Inquiry, BlogPost, PageContent],
        synchronize: true, // Auto-creates tables based on entities for development
      }),
    }),

    AuthModule,
    InquiryModule,
    BlogModule,
    AnalyticsModule,
    ContentModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
