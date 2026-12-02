import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONTACT_CONFIG } from '../../../../shared/config/contact.config';
import { Reveal } from '../../../../shared/directives/reveal.directive';
import { buildWhatsAppUrl } from '../../../../shared/utils/whatsapp';
import { HOME_FEATURED_PRODUCTS, type FeaturedProduct } from './featured-showcase.data';

@Component({
  selector: 'app-featured-showcase',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './featured-showcase.html',
  styleUrl: './featured-showcase.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturedShowcase {
  protected readonly products: readonly FeaturedProduct[] = HOME_FEATURED_PRODUCTS;
  protected readonly failedImages = signal<ReadonlySet<string>>(new Set<string>());

  protected onImageError(code: string): void {
    this.failedImages.update((current) => new Set(current).add(code));
  }

  protected whatsappHref(product: FeaturedProduct): string {
    return buildWhatsAppUrl(CONTACT_CONFIG.whatsapp.number, product.whatsappMessage);
  }
}
