import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ProductsApiService } from '../data-access/products-api.service';
import { Product } from '../data-access/models/product.model';

// Business logic tier: product operations and simple catalog filters.
@Injectable({ providedIn: 'root' })
export class ProductsService {
  constructor(private productsApi: ProductsApiService) {}

  getAllProducts(): Observable<Product[]> {
    return this.productsApi.getAll();
  }

  getSelectedProducts(): Observable<Product[]> {
    return this.productsApi.getAll().pipe(map(products => products.filter(p => p.selected)));
  }

  getAvailableProducts(): Observable<Product[]> {
    return this.productsApi.getAll().pipe(
      map(products => products.filter(p => p.available && p.quantity > 0))
    );
  }

  searchProducts(keyword: string): Observable<Product[]> {
    return this.productsApi.search(keyword.trim());
  }

  getProduct(id: number): Observable<Product> {
    return this.productsApi.getById(id);
  }

  addProduct(product: Product): Observable<Product> {
    return this.productsApi.create(this.normalizeStock(product));
  }

  updateProduct(product: Product): Observable<Product> {
    return this.productsApi.update(this.normalizeStock(product));
  }

  deleteProduct(id: number): Observable<void> {
    return this.productsApi.delete(id);
  }

  toggleSelected(product: Product): Observable<Product> {
    return this.productsApi.update({ ...product, selected: !product.selected });
  }

  /** Keeps stock quantity non-negative and ensures zero-quantity products are marked unavailable. */
  private normalizeStock(product: Product): Product {
    const quantity = Math.max(0, Number(product.quantity) || 0);
    return {
      ...product,
      quantity,
      available: quantity > 0 ? product.available : false
    };
  }
}
