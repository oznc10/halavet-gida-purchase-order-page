import { PaymentMethod, PurchaseStatus } from './enums.model';

export interface PurchaseOrderDTO {
  id: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  paymentMethod: PaymentMethod;
  purchaseStatus: PurchaseStatus;
  orderDate: string;
  supplierId: number;
  supplierName: string;
  productId: number;
  productName: string;
  customerId: number;
  customerName: string;
}
