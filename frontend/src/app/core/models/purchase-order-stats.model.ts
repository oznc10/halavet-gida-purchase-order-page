import { PaymentMethod } from './enums.model';

export interface SupplierDistributionDTO {
  supplierName: string;
  orderCount: number;
}

export interface PaymentMethodDistributionDTO {
  paymentMethod: PaymentMethod;
  orderCount: number;
}
