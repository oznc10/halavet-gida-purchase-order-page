import { inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

export class BaseApiService<T> {
  protected http = inject(HttpClient);
  protected fullUrl: string;

  constructor(protected apiUrl: string) {
    this.fullUrl = `${environment.apiUrl}${apiUrl}`;
  }

  getAll(): Observable<T[]> {
    return this.http.get<T[]>(this.fullUrl);
  }

  getById(id: number): Observable<T> {
    return this.http.get<T>(`${this.fullUrl}/${id}`);
  }

  create(dto: T): Observable<T> {
    return this.http.post<T>(this.fullUrl, dto);
  }

  update(id: number, dto: T): Observable<T> {
    return this.http.put<T>(`${this.fullUrl}/${id}`, dto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.fullUrl}/${id}`);
  }
}
