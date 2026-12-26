import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  ContactRequest,
  Product,
  ServiceItem
} from '../models/catalog.models';

import { environment } from './environments/environments';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  private readonly http = inject(HttpClient);

  private readonly api = environment.apiUrl;

  // Get all products (optional category filter)
  getProducts(category?: string): Observable<Product[]> {

    let params = new HttpParams();

    if (category) {
      params = params.set('category', category);
    }

    return this.http.get<Product[]>(
      `${this.api}/products`,
      { params }
    );
  }

  // Get product by ID
  getProduct(id: number): Observable<Product> {

    return this.http.get<Product>(
      `${this.api}/products/${id}`
    );
  }

  // Get all services
  getServices(): Observable<ServiceItem[]> {

    return this.http.get<ServiceItem[]>(
      `${this.api}/services`
    );
  }

  // Send customer enquiry
  sendContact(
    data: ContactRequest
  ): Observable<{ message: string }> {

    return this.http.post<{ message: string }>(
      `${this.api}/contact`,
      data
    );
  }
}