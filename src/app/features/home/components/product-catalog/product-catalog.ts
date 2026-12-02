import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { CONTACT_CONFIG } from '../../../../shared/config/contact.config';
import { buildWhatsAppUrl } from '../../../../shared/utils/whatsapp';
import {
  ALL_PRODUCTS_FILTER,
  PAGE_SIZE,
  PRODUCT_CATEGORIES,
  PRODUCT_CATEGORY_MAP,
  PRODUCTS,
  type ProductCategoryId,
  type ProductFilter,
  type ProductItem,
  isProductCategoryId,
} from './product-catalog.data';

@Component({
  selector: 'app-product-catalog',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-catalog.html',
  styleUrl: './product-catalog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCatalog {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly categories = PRODUCT_CATEGORIES;
  protected readonly allProducts = PRODUCTS;
  protected readonly pageSize = PAGE_SIZE;
  protected readonly totalCount = PRODUCTS.length;

  private readonly queryParams = toSignal(
    this.route.queryParamMap.pipe(map((params) => ({ categoria: params.get('categoria'), q: params.get('q') }))),
    { initialValue: { categoria: null as string | null, q: null as string | null } },
  );

  protected readonly searchQuery = signal('');
  protected readonly page = signal(1);
  protected readonly failedImages = signal<ReadonlySet<string>>(new Set<string>());

  protected readonly selectedCategory = computed<ProductFilter>(() => {
    const value = this.queryParams().categoria;
    return isProductCategoryId(value) ? value : ALL_PRODUCTS_FILTER;
  });

  protected readonly normalizedSearch = computed(() => this.searchQuery().trim().toLowerCase());

  protected readonly filteredProducts = computed<readonly ProductItem[]>(() => {
    const category = this.selectedCategory();
    const q = this.normalizedSearch();
    return this.allProducts.filter((product) => {
      const matchesCategory = category === ALL_PRODUCTS_FILTER || product.categoryId === category;
      const matchesSearch = !q || product.code.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  });

  protected readonly totalPages = computed(() => Math.max(1, Math.ceil(this.filteredProducts().length / this.pageSize)));

  protected readonly currentPage = computed(() => Math.min(this.page(), this.totalPages()));

  protected readonly pagedProducts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredProducts().slice(start, start + this.pageSize);
  });

  protected readonly pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  protected readonly rangeStart = computed(() => {
    const total = this.filteredProducts().length;
    return total === 0 ? 0 : (this.currentPage() - 1) * this.pageSize + 1;
  });

  protected readonly rangeEnd = computed(() => {
    const total = this.filteredProducts().length;
    return total === 0 ? 0 : Math.min(this.currentPage() * this.pageSize, total);
  });

  protected categoryLabel(categoryId: ProductCategoryId): string {
    return PRODUCT_CATEGORY_MAP[categoryId].label;
  }

  protected countFor(categoryId: ProductCategoryId | typeof ALL_PRODUCTS_FILTER): number {
    if (categoryId === ALL_PRODUCTS_FILTER) return this.totalCount;
    return this.allProducts.filter((p) => p.categoryId === categoryId).length;
  }

  protected selectCategory(category: ProductFilter): void {
    this.page.set(1);
    const queryParams = category === ALL_PRODUCTS_FILTER ? { categoria: null } : { categoria: category };
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  protected onCategorySelect(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as ProductFilter;
    this.selectCategory(value);
  }

  protected onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
    this.page.set(1);
  }

  protected clearSearch(): void {
    this.searchQuery.set('');
    this.page.set(1);
  }

  protected goToPage(page: number): void {
    const next = Math.min(Math.max(1, page), this.totalPages());
    this.page.set(next);
  }

  protected prevPage(): void {
    this.goToPage(this.currentPage() - 1);
  }

  protected nextPage(): void {
    this.goToPage(this.currentPage() + 1);
  }

  protected onImageError(productId: string): void {
    this.failedImages.update((current) => new Set(current).add(productId));
  }

  protected productImageSrc(product: ProductItem): string | null {
    if (product.categoryId === 'maquillaje') {
      return `/images/productos/maquillaje/${encodeURIComponent(product.code)}.jpg`;
    }
    if (product.categoryId === 'utensilios-accesorios') {
      return `/images/productos/utensilios-accesorios/${encodeURIComponent(product.code)}.jpg`;
    }
    if (product.categoryId === 'unas') {
      return `/images/productos/unas/${encodeURIComponent(product.code)}.jpg`;
    }
    if (product.categoryId === 'fragancias') {
      return `/images/productos/fragancias/${encodeURIComponent(product.code)}.jpg`;
    }
    if (product.categoryId === 'cuidado-de-la-piel') {
      return `/images/productos/cuidado-de-la-piel/${encodeURIComponent(product.code)}.jpg`;
    }
    return null;
  }

  protected hasRealImage(product: ProductItem): boolean {
    return this.productImageSrc(product) !== null && !this.failedImages().has(product.id);
  }

  protected productImageAlt(product: ProductItem): string {
    if (product.categoryId === 'maquillaje') {
      return `Producto de maquillaje ${product.code}`;
    }
    return `Producto de ${this.categoryLabel(product.categoryId)} ${product.code}`;
  }

  protected whatsappUrl(product: ProductItem): string {
    const category = this.categoryLabel(product.categoryId);
    const message = `Hola, quisiera obtener más información sobre el producto ${product.code} de la categoría ${category}.`;
    return buildWhatsAppUrl(CONTACT_CONFIG.whatsapp.number, message);
  }

  protected trackById(_: number, product: ProductItem): string {
    return product.id;
  }
}
