import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { ProductsService } from '../../../business-logic/products.service';
import { Product } from '../../../data-access/models/product.model';
import { createProductForm } from '../product-form.helper';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit, OnDestroy {
  productForm!: FormGroup;
  loading = true;
  submitted = false;
  errorMessage = '';
  private productId = 0;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private productsService: ProductsService
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadProduct();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadProduct(): void {
    this.productsService.getProduct(this.productId).subscribe({
      next: product => {
        this.productForm = createProductForm(this.fb, this.destroy$, product);
        this.loading = false;
      },
      error: () => { this.errorMessage = 'Could not find this product.'; this.loading = false; }
    });
  }

  save(): void {
    this.submitted = true;
    if (this.productForm.invalid) return;
    const product: Product = { ...this.productForm.getRawValue(), id: this.productId };
    this.productsService.updateProduct(product).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => { this.errorMessage = 'Could not save the product.'; }
    });
  }
}
