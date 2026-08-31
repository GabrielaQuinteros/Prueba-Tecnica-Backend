import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { SettlementService } from './settlement.service';
import { ShippingCostService } from './shipping-cost.service';
import { WebhooksController } from './webhooks.controller';

@Module({
  imports: [AuthModule],
  controllers: [OrdersController, WebhooksController],
  providers: [
    OrdersService,
    SettlementService,
    ShippingCostService,
    JwtAuthGuard,
  ],
  exports: [OrdersService, SettlementService],
})
export class OrdersModule {}
