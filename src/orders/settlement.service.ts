import { Injectable } from '@nestjs/common';

interface SettlementData {
  cashOnDelivery: boolean;
  actualCollectedAmount?: number | null;
  shippingCost: number;
}

interface SettlementResult {
  codCommission: number;
  settlementAmount: number | null;
}

@Injectable()
export class SettlementService {
  calculate(data: SettlementData): SettlementResult {
    const shippingCost = this.round(data.shippingCost);

    if (!data.cashOnDelivery) {
      return {
        codCommission: 0,
        settlementAmount: this.round(-shippingCost),
      };
    }

    if (
      data.actualCollectedAmount === null ||
      data.actualCollectedAmount === undefined
    ) {
      return {
        codCommission: 0,
        settlementAmount: null,
      };
    }

    const codCommission = this.round(
      Math.min(data.actualCollectedAmount * 0.0001, 25),
    );

    const settlementAmount = this.round(
      data.actualCollectedAmount - shippingCost - codCommission,
    );

    return {
      codCommission,
      settlementAmount,
    };
  }

  private round(value: number) {
    return Math.round((value + Number.EPSILON) * 1_000_000) / 1_000_000;
  }
}
