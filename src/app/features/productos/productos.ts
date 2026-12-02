import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ProductCatalog } from '../home/components/product-catalog/product-catalog';

@Component({
  selector: 'app-productos-page',
  standalone: true,
  imports: [ProductCatalog],
  template: `<app-product-catalog />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductosPage {}
