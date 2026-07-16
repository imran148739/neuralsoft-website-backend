import { IsIn, IsNotEmpty, IsString } from 'class-validator';

export class UpdateInquiryStatusDto {
  @IsNotEmpty()
  @IsString()
  @IsIn(['NEW', 'CONTACTED', 'RESOLVED'])
  status: string;
}
