import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { BaseApiService } from './base-api.service';
import { PurchaseOrderDTO } from '../models/purchase-order.model';
import {
  SupplierDistributionDTO,
  PaymentMethodDistributionDTO
} from '../models/purchase-order-stats.model';

@Injectable({ providedIn: 'root' })
export class PurchaseOrderService extends BaseApiService<PurchaseOrderDTO> {
  constructor() {
    super('/api/purchase-orders');
  }

  getSupplierDistribution(): Observable<SupplierDistributionDTO[]> {
    return this.http.get<SupplierDistributionDTO[]>(`${this.fullUrl}/stats/by-supplier`);
  }

  getPaymentMethodDistribution(): Observable<PaymentMethodDistributionDTO[]> {
    return this.http.get<PaymentMethodDistributionDTO[]>(`${this.fullUrl}/stats/by-payment-method`);
  }
}
