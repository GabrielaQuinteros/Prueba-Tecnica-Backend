import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateOrderDto) {
    const orderNumber = `BF-${Date.now()}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')}`;

    return this.prisma.order.create({
      data: {
        orderNumber,
        userId,
        pickupAddress: dto.pickupAddress,
        scheduledDate: new Date(dto.scheduledDate),
        recipient: dto.recipient,
        packages: dto.packages,
      },
    });
  }

  async findMine(userId: string, from?: string, to?: string) {
    const createdAt: { gte?: Date; lte?: Date } = {};

    if (from) {
      createdAt.gte = new Date(from);
    }

    if (to) {
      createdAt.lte = new Date(to);
    }

    const orders = await this.prisma.order.findMany({
      where: {
        userId,
        ...(Object.keys(createdAt).length > 0 ? { createdAt } : {}),
      },
      orderBy: { createdAt: 'desc' },
    });

    return orders.map((order) => ({
      ...order,
      packageCount: order.packages.length,
    }));
  }
}