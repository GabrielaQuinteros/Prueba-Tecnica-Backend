import { PrismaService } from '../prisma/prisma.service';
import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  it('debería estar definido', () => {
    const service = new OrdersService({} as PrismaService);

    expect(service).toBeDefined();
  });
});