import { Injectable, ConflictException, NotFoundException, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ReserveBookingDto } from './dto/reserve-booking.dto';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

//бронь
  async reserve(dto: ReserveBookingDto) {
    const { event_id, user_id } = dto;

    
    const event = await this.prisma.event.findUnique({ where: { id: event_id } });
    if (!event) {
      throw new NotFoundException({ message: 'Event not found' });
    }

    try {
      return await this.prisma.$transaction(async (tx) => {
        const booked = await tx.booking.count({ where: { eventId: event_id } });

        if (booked >= event.totalSeats) {
          throw new BadRequestException({ message: 'No seats available' });
        }

        try {
          const booking = await tx.booking.create({
            data: {
              event: { connect: { id: event_id } },
              userId: user_id,
            },
          });

          return { message: 'Бронирование успешно создано', booking };
        } catch (err: any) {
          if (err.code === 'P2002') {
            throw new ConflictException({ message: 'User already booked this event' });
          }
          throw err;
        }
      });
    } catch (err: any) {
      console.error('Reservation error full details:', err);

      if (err instanceof NotFoundException || err instanceof BadRequestException || err instanceof ConflictException) {
        throw err;
      }

      throw new InternalServerErrorException({ message: 'Reservation failed' });
    }
  }

 //все бронирования
  async findAll(user_id?: string) {
    const where = user_id ? { userId: user_id } : {};

    const bookings = await this.prisma.booking.findMany({
      where,
      include: {
        event: true, // включаем данные события
      },
    });

    return bookings.map(b => ({
      id: b.id,
      userId: b.userId,
      createdAt: b.createdAt,
      event: {
        id: b.event.id,
        name: b.event.name,
        totalSeats: b.event.totalSeats,
      },
    }));
  }
}
