import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from './models/product.model';

// Data access tier: HTTP communication with the JSON Server database.
@Injectable({ providedIn: 'root' })
export class ProductsApiService {
  private readonly host = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.host);
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.host}/${id}`);
  }

  search(keyword: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.host}?name_like=${encodeURIComponent(keyword)}`);
  }

  create(product: Product): Observable<Product> {
    return this.http.post<Product>(this.host, product);
  }

  update(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.host}/${product.id}`, product);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.host}/${id}`);
  }
}
