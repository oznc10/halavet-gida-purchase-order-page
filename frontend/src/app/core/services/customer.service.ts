import { Injectable } from '@angular/core';

import { BaseApiService } from './base-api.service';
import { CustomerDTO } from '../models/customer.model';

@Injectable({ providedIn: 'root' })
export class CustomerService extends BaseApiService<CustomerDTO> {
  constructor() {
    super('/api/customers');
  }
}
