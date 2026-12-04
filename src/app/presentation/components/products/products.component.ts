import { Component, OnInit } from '@angular/core';
import { ProductsService } from '../../../business-logic/products.service';
import { Product } from '../../../data-access/models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  errorMessage = '';
  activeFilter = 'all';

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void { this.loadAll(); }

  loadAll(): void { this.activeFilter = 'all'; this.load(() => this.productsService.getAllProducts()); }
  loadAvailable(): void { this.activeFilter = 'available'; this.load(() => this.productsService.getAvailableProducts()); }
  loadSelected(): void { this.activeFilter = 'selected'; this.load(() => this.productsService.getSelectedProducts()); }

  search(keyword: string): void {
    this.activeFilter = 'search';
    if (!keyword?.trim()) { this.loadAll(); return; }
    this.load(() => this.productsService.searchProducts(keyword));
  }

  productImage(product: Product): string {
    const name = product.name.toLowerCase();
    if (name.includes('note') || name.includes('laptop')) return '/products/notebook.svg';
    if (name.includes('head') || name.includes('audio')) return '/products/headphones.svg';
    if (name.includes('key')) return '/products/keyboard.svg';
    return '/products/everyday.svg';
  }

  toggleSelected(product: Product): void {
    this.productsService.toggleSelected(product).subscribe({
      next: updated => { Object.assign(product, updated); },
      error: () => { this.errorMessage = 'Could not update this product.'; }
    });
  }

  deleteProduct(product: Product): void {
    if (product.id === undefined || !confirm(`Delete ${product.name}?`)) return;
    this.productsService.deleteProduct(product.id).subscribe({
      next: () => { this.products = this.products.filter(item => item.id !== product.id); },
      error: () => { this.errorMessage = 'Could not delete this product.'; }
    });
  }

  private load(request: () => Observable<Product[]>): void {
    this.loading = true;
    this.errorMessage = '';
    request().subscribe({
      next: products => { this.products = products; this.loading = false; },
      error: () => { this.errorMessage = 'Could not load products. Is JSON Server running?'; this.loading = false; }
    });
  }
}
