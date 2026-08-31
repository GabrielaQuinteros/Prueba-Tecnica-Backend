import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';

describe('OrdersController', () => {
  it('debería estar definido', () => {
    const controller = new OrdersController({} as OrdersService);

    expect(controller).toBeDefined();
  });
});
