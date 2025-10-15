import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { ReserveBookingDto } from './dto/reserve-booking.dto';
import { plainToInstance } from 'class-transformer';
import { validateOrReject } from 'class-validator';
import { Get, Query } from '@nestjs/common';
import { GetBookingsDto } from './dto/get-bookings.dto';

@Controller('api/bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post('reserve')
  async reserve(@Body() body: ReserveBookingDto) {
    const dto = plainToInstance(ReserveBookingDto, body);
    await validateOrReject(dto).catch(errors => {
     
      throw { status: HttpStatus.BAD_REQUEST, message: errors };
    });

    const result = await this.bookingsService.reserve(dto);
    return result;
  }

  @Get()
    async getBookings(@Query() query: GetBookingsDto) {
        return this.bookingsService.findAll(query.user_id);
    }

}


