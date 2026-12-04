import { Component, OnInit } from '@angular/core';
import { Product } from '../../../data-access/models/product.model';
import { ProductsService } from '../../../business-logic/products.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productsService.getAvailableProducts().subscribe({
      next: products => { this.featuredProducts = products.slice(0, 3); },
      error: () => { this.featuredProducts = []; }
    });
  }

  productImage(product: Product): string {
    const name = product.name.toLowerCase();
    if (name.includes('note') || name.includes('laptop')) return '/products/notebook.svg';
    if (name.includes('head') || name.includes('audio')) return '/products/headphones.svg';
    if (name.includes('key')) return '/products/keyboard.svg';
    return '/products/everyday.svg';
  }
}
