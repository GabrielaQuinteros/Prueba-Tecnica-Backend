import { Type } from 'class-transformer';
import { IsIn, IsNumber, IsOptional, IsPositive } from 'class-validator';

export class UpdateOrderStatusDto {
  @IsIn(['DELIVERED', 'PAID'])
  status!: 'DELIVERED' | 'PAID';

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  actualCollectedAmount?: number;
}
