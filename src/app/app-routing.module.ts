import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './presentation/components/home/home.component';
import { ProductsComponent } from './presentation/components/products/products.component';
import { ProductAddComponent } from './presentation/components/product-add/product-add.component';
import { ProductEditComponent } from './presentation/components/product-edit/product-edit.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'newProduct', component: ProductAddComponent },
  { path: 'editProduct/:id', component: ProductEditComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
