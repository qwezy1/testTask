import { IsInt, IsString, Min } from 'class-validator';

export class ReserveBookingDto {
  @IsInt()
  @Min(1)
  event_id: number;

  @IsString()
  user_id: string;
}
