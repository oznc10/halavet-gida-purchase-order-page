import { Injectable } from '@angular/core';

import { BaseApiService } from './base-api.service';
import { ProductDTO } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService extends BaseApiService<ProductDTO> {
  constructor() {
    super('/api/products');
  }
}
