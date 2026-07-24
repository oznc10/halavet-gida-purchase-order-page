import { Injectable } from '@angular/core';

import { BaseApiService } from './base-api.service';
import { SupplierDTO } from '../models/supplier.model';

@Injectable({ providedIn: 'root' })
export class SupplierService extends BaseApiService<SupplierDTO> {
  constructor() {
    super('/api/suppliers');
  }
}
