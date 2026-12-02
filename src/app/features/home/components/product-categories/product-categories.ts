import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../../../shared/directives/reveal.directive';
import { PRODUCT_CATEGORIES, type ProductCategory } from './product-categories.data';

@Component({
  selector: 'app-product-categories',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './product-categories.html',
  styleUrl: './product-categories.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCategories {
  protected readonly categories: readonly ProductCategory[] = PRODUCT_CATEGORIES;
  protected readonly failedImages = signal<ReadonlySet<string>>(new Set<string>());

  protected onImageError(categoryId: string): void {
    this.failedImages.update((current) => new Set(current).add(categoryId));
  }
}
