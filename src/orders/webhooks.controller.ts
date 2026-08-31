import {
  Body,
  Controller,
  Headers,
  Param,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { OrdersService } from './orders.service';

@Controller('webhooks/orders')
export class WebhooksController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':orderNumber/status')
  updateStatus(
    @Param('orderNumber') orderNumber: string,
    @Headers('x-webhook-secret') webhookSecret: string | undefined,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    const configuredSecret = process.env.WEBHOOK_SECRET;

    if (!configuredSecret || webhookSecret !== configuredSecret) {
      throw new UnauthorizedException('Webhook no autorizado');
    }

    return this.ordersService.updateFromWebhook(orderNumber, dto);
  }
}
