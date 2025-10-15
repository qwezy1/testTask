import { IsOptional, IsString } from 'class-validator';

export class GetBookingsDto {
  @IsOptional()
  @IsString()
  user_id?: string;
}
