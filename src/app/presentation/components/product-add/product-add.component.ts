import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { ProductsService } from '../../../business-logic/products.service';
import { createProductForm } from '../product-form.helper';

@Component({
  selector: 'app-product-add',
  templateUrl: './product-add.component.html',
  styleUrls: ['./product-add.component.css']
})
export class ProductAddComponent implements OnInit, OnDestroy {
  productForm!: FormGroup;
  submitted = false;
  private readonly destroy$ = new Subject<void>();

  constructor(private fb: FormBuilder, private productsService: ProductsService, private router: Router) {}

  ngOnInit(): void {
    this.productForm = createProductForm(this.fb, this.destroy$);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  save(): void {
    this.submitted = true;
    if (this.productForm.invalid) return;
    this.productsService.addProduct(this.productForm.getRawValue()).subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => alert('Could not save the product. Is JSON Server running?')
    });
  }
}
