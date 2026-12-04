import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, takeUntil } from 'rxjs';
import { Product } from '../../data-access/models/product.model';

/**
 * Builds the reactive product form and keeps `available` synced when `quantity` changes.
 */
export function createProductForm(
  fb: FormBuilder,
  destroy$: Observable<void>,
  product?: Partial<Product>
): FormGroup {
  const quantity = product?.quantity ?? 0;
  const available = quantity > 0 ? (product?.available ?? true) : false;

  const form = fb.group({
    name: [product?.name ?? '', Validators.required],
    price: [product?.price ?? 0, [Validators.required, Validators.min(0)]],
    quantity: [quantity, [Validators.required, Validators.min(0)]],
    selected: [product?.selected ?? false],
    available: [available]
  });

  form.get('quantity')?.valueChanges
    .pipe(takeUntil(destroy$))
    .subscribe(value => {
      const nextQuantity = Number(value);
      if (!Number.isNaN(nextQuantity)) {
        form.get('available')?.setValue(nextQuantity > 0, { emitEvent: false });
      }
    });

  return form;
}
