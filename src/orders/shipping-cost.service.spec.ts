import { NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ShippingCostService } from './shipping-cost.service';

describe('ShippingCostService', () => {
  const findUnique = jest.fn();
  const prisma = {
    shippingCost: {
      findUnique,
    },
  } as unknown as PrismaService;

  const service = new ShippingCostService(prisma);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('busca el costo según el día de la fecha programada', async () => {
    findUnique.mockResolvedValue({ dayOfWeek: 'MONDAY', amount: 3 });

    const result = await service.getCostForDate(
      new Date('2026-08-31T00:00:00.000Z'),
    );

    expect(findUnique).toHaveBeenCalledWith({
      where: {
        dayOfWeek: 'MONDAY',
      },
    });
    expect(result).toBe(3);
  });

  it('muestra un error si el día no tiene un costo configurado', async () => {
    findUnique.mockResolvedValue(null);

    await expect(
      service.getCostForDate(new Date('2026-08-31T00:00:00.000Z')),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
