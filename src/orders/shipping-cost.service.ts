import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const daysOfWeek = [
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
];

@Injectable()
export class ShippingCostService {
  constructor(private readonly prisma: PrismaService) {}

  async getCostForDate(date: Date) {
    const dayOfWeek = daysOfWeek[date.getUTCDay()];

    const shippingCost = await this.prisma.shippingCost.findUnique({
      where: {
        dayOfWeek,
      },
    });

    if (!shippingCost) {
      throw new NotFoundException(
        `No existe un costo de envío configurado para ${dayOfWeek}`,
      );
    }

    return shippingCost.amount;
  }
}
