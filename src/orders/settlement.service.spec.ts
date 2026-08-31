import { SettlementService } from './settlement.service';

describe('SettlementService', () => {
  const service = new SettlementService();

  it('resta el costo de envío cuando la orden no tiene PCE', () => {
    const result = service.calculate({
      cashOnDelivery: false,
      shippingCost: 3,
    });

    expect(result).toEqual({
      codCommission: 0,
      settlementAmount: -3,
    });
  });

  it('espera el monto real cuando la orden tiene PCE', () => {
    const result = service.calculate({
      cashOnDelivery: true,
      shippingCost: 3,
    });

    expect(result).toEqual({
      codCommission: 0,
      settlementAmount: null,
    });
  });

  it('calcula la liquidación usando el monto real', () => {
    const result = service.calculate({
      cashOnDelivery: true,
      actualCollectedAmount: 120,
      shippingCost: 3,
    });

    expect(result).toEqual({
      codCommission: 0.012,
      settlementAmount: 116.988,
    });
  });

  it('limita la comisión a un máximo de 25 dólares', () => {
    const result = service.calculate({
      cashOnDelivery: true,
      actualCollectedAmount: 300000,
      shippingCost: 5,
    });

    expect(result).toEqual({
      codCommission: 25,
      settlementAmount: 299970,
    });
  });
});
