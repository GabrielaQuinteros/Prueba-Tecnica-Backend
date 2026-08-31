import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrdersService } from './orders.service';
import { SettlementService } from './settlement.service';
import { ShippingCostService } from './shipping-cost.service';

describe('OrdersService', () => {
  it('debería estar definido', () => {
    const service = new OrdersService(
      {} as PrismaService,
      {} as ShippingCostService,
      {} as SettlementService,
    );

    expect(service).toBeDefined();
  });

  it('calcula la liquidación cuando una orden PCE cambia a PAID', async () => {
    const findUnique = jest.fn().mockResolvedValue({
      orderNumber: 'BF-123',
      cashOnDelivery: true,
      actualCollectedAmount: null,
      shippingCost: 3,
    });
    const update = jest.fn().mockResolvedValue({ status: 'PAID' });
    const calculate = jest.fn().mockReturnValue({
      codCommission: 0.012,
      settlementAmount: 116.988,
    });

    const service = new OrdersService(
      {
        order: {
          findUnique,
          update,
        },
      } as unknown as PrismaService,
      {} as ShippingCostService,
      { calculate } as unknown as SettlementService,
    );

    await service.updateFromWebhook('BF-123', {
      status: 'PAID',
      actualCollectedAmount: 120,
    });

    expect(update).toHaveBeenCalledWith({
      where: {
        orderNumber: 'BF-123',
      },
      data: {
        status: 'PAID',
        actualCollectedAmount: 120,
        codCommission: 0.012,
        settlementAmount: 116.988,
      },
    });
  });

  it('muestra un error cuando el webhook no encuentra la orden', async () => {
    const service = new OrdersService(
      {
        order: {
          findUnique: jest.fn().mockResolvedValue(null),
        },
      } as unknown as PrismaService,
      {} as ShippingCostService,
      {} as SettlementService,
    );

    await expect(
      service.updateFromWebhook('BF-NO-EXISTE', {
        status: 'DELIVERED',
      }),
    ).rejects.toBeInstanceOf(NotFoundException);
  });

  it('suma las liquidaciones del usuario', async () => {
    const aggregate = jest.fn().mockResolvedValue({
      _sum: {
        settlementAmount: 116.988,
      },
    });

    const service = new OrdersService(
      {
        order: {
          aggregate,
        },
      } as unknown as PrismaService,
      {} as ShippingCostService,
      {} as SettlementService,
    );

    const result = await service.getSettlementSummary('user-1');

    expect(aggregate).toHaveBeenCalledWith({
      where: {
        userId: 'user-1',
        settlementAmount: {
          not: null,
        },
      },
      _sum: {
        settlementAmount: true,
      },
    });
    expect(result).toEqual({
      amountToSettle: 116.99,
    });
  });
});
