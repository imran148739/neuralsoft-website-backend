import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('page_contents')
export class PageContent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  page: string; // e.g. 'home'

  @Column('simple-json')
  data: Record<string, any>;
}
