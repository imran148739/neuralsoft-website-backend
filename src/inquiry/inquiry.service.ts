import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inquiry, InquiryStatus } from './inquiry.entity';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { UpdateInquiryStatusDto } from './dto/update-inquiry-status.dto';

@Injectable()
export class InquiryService {
  constructor(
    @InjectRepository(Inquiry)
    private inquiryRepository: Repository<Inquiry>,
  ) {}

  async create(createInquiryDto: CreateInquiryDto): Promise<Inquiry> {
    const inquiry = this.inquiryRepository.create(createInquiryDto);
    return this.inquiryRepository.save(inquiry);
  }

  async findAll(): Promise<Inquiry[]> {
    return this.inquiryRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async updateStatus(id: number, updateDto: UpdateInquiryStatusDto): Promise<Inquiry> {
    const inquiry = await this.inquiryRepository.findOne({ where: { id } });
    if (!inquiry) {
      throw new NotFoundException(`Inquiry with ID ${id} not found`);
    }
    inquiry.status = updateDto.status as InquiryStatus;
    return this.inquiryRepository.save(inquiry);
  }

  async remove(id: number): Promise<void> {
    const result = await this.inquiryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Inquiry with ID ${id} not found`);
    }
  }

  async getCount(): Promise<number> {
    return this.inquiryRepository.count();
  }

  async getCountsByStatus(): Promise<Record<string, number>> {
    const inquiries = await this.inquiryRepository.find();
    const counts = { NEW: 0, CONTACTED: 0, RESOLVED: 0 };
    inquiries.forEach((inq) => {
      if (counts[inq.status] !== undefined) {
        counts[inq.status]++;
      }
    });
    return counts;
  }
}
