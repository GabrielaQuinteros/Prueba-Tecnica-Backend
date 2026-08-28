import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';

@Module({
  imports: [AuthModule],
  controllers: [OrdersController],
  providers: [OrdersService, JwtAuthGuard],
  
})
export class OrdersModule {}