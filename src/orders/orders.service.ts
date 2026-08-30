import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { SettlementService } from './settlement.service';
import { ShippingCostService } from './shipping-cost.service';

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly shippingCostService: ShippingCostService,
    private readonly settlementService: SettlementService,
  ) {}

  async create(userId: string, dto: CreateOrderDto) {
    const orderNumber = `BF-${Date.now()}-${Math.floor(Math.random() * 1000)
      .toString()
      .padStart(3, '0')}`;

    const scheduledDate = new Date(dto.scheduledDate);
    const cashOnDelivery = dto.cashOnDelivery ?? false;
    const shippingCost = await this.shippingCostService.getCostForDate(
      scheduledDate,
    );
    const settlement = this.settlementService.calculate({
      cashOnDelivery,
      shippingCost,
    });

    return this.prisma.order.create({
      data: {
        orderNumber,
        userId,
        pickupAddress: dto.pickupAddress,
        scheduledDate,
        recipient: dto.recipient,
        packages: dto.packages,
        cashOnDelivery,
        expectedCollectionAmount: cashOnDelivery
          ? dto.expectedCollectionAmount
          : null,
        actualCollectedAmount: null,
        shippingCost,
        codCommission: settlement.codCommission,
        settlementAmount: settlement.settlementAmount,
      },
    });
  }

  async findMine(userId: string, from?: string, to?: string) {
    const scheduledDate: { gte?: Date; lte?: Date } = {};

    if (from) {
      scheduledDate.gte = new Date(`${from}T00:00:00.000Z`);
    }

    if (to) {
      scheduledDate.lte = new Date(`${to}T23:59:59.999Z`);
    }

    const orders = await this.prisma.order.findMany({
      where: {
        userId,
        ...(Object.keys(scheduledDate).length > 0
          ? { scheduledDate }
          : {}),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return orders.map((order) => ({
      ...order,
      packageCount: order.packages.length,
    }));
  }

  async getSettlementSummary(userId: string) {
    const result = await this.prisma.order.aggregate({
      where: {
        userId,
        settlementAmount: {
          not: null,
        },
      },
      _sum: {
        settlementAmount: true,
      },
    });

    const amount = result._sum.settlementAmount ?? 0;

    return {
      amountToSettle: Math.round((amount + Number.EPSILON) * 100) / 100,
    };
  }

  async updateFromWebhook(
    orderNumber: string,
    dto: UpdateOrderStatusDto,
  ) {
    const order = await this.prisma.order.findUnique({
      where: {
        orderNumber,
      },
    });

    if (!order) {
      throw new NotFoundException('Orden no encontrada');
    }

    const actualCollectedAmount =
      dto.actualCollectedAmount ?? order.actualCollectedAmount;

    let settlementData:
      | {
          codCommission: number;
          settlementAmount: number;
        }
      | undefined;

    if (
      dto.status === 'PAID' &&
      order.cashOnDelivery &&
      actualCollectedAmount !== null
    ) {
      if (order.shippingCost === null) {
        throw new BadRequestException(
          'La orden no tiene un costo de envío configurado',
        );
      }

      const settlement = this.settlementService.calculate({
        cashOnDelivery: true,
        actualCollectedAmount,
        shippingCost: order.shippingCost,
      });

      if (settlement.settlementAmount !== null) {
        settlementData = {
          codCommission: settlement.codCommission,
          settlementAmount: settlement.settlementAmount,
        };
      }
    }

    return this.prisma.order.update({
      where: {
        orderNumber,
      },
      data: {
        status: dto.status,
        ...(order.cashOnDelivery && dto.actualCollectedAmount !== undefined
          ? { actualCollectedAmount: dto.actualCollectedAmount }
          : {}),
        ...settlementData,
      },
    });
  }
}
