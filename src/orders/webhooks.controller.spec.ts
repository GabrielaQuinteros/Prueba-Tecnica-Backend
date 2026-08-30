import { UnauthorizedException } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { WebhooksController } from './webhooks.controller';

describe('WebhooksController', () => {
  const updateFromWebhook = jest.fn();
  const ordersService = {
    updateFromWebhook,
  } as unknown as OrdersService;

  const controller = new WebhooksController(ordersService);

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.WEBHOOK_SECRET = 'test-secret';
  });

  afterAll(() => {
    delete process.env.WEBHOOK_SECRET;
  });

  it('rechaza una petición con un secreto incorrecto', () => {
    expect(() =>
      controller.updateStatus('BF-123', 'incorrecto', {
        status: 'DELIVERED',
      }),
    ).toThrow(UnauthorizedException);
  });

  it('envía la actualización al servicio con un secreto válido', () => {
    controller.updateStatus('BF-123', 'test-secret', {
      status: 'PAID',
      actualCollectedAmount: 120,
    });

    expect(updateFromWebhook).toHaveBeenCalledWith('BF-123', {
      status: 'PAID',
      actualCollectedAmount: 120,
    });
  });
});
