import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export type InquiryStatus = 'NEW' | 'CONTACTED' | 'RESOLVED';

@Entity('inquiries')
export class Inquiry {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  company: string;

  @Column({ nullable: true })
  phone: string;

  @Column('text')
  message: string;

  @Column({
    type: 'varchar',
    default: 'NEW',
  })
  status: InquiryStatus;

  @CreateDateColumn()
  createdAt: Date;
}
