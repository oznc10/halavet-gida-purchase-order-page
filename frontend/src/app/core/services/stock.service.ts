import { Injectable } from '@angular/core';

import { BaseApiService } from './base-api.service';
import { StockDTO } from '../models/stock.model';

@Injectable({ providedIn: 'root' })
export class StockService extends BaseApiService<StockDTO> {
  constructor() {
    super('/api/stocks');
  }
}
