import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CONTACT_CONFIG } from '../../../../shared/config/contact.config';
import { FeaturedShowcase } from './featured-showcase';
import { HOME_FEATURED_PRODUCTS } from './featured-showcase.data';

describe('FeaturedShowcase', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedShowcase],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render eight catalog cards identified by category, not by catalog code', () => {
    const fixture = TestBed.createComponent(FeaturedShowcase);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('.showcase-card');
    const text = compiled.textContent ?? '';

    expect(cards).toHaveLength(8);
    expect(text).not.toContain('Código');
    expect(text).toContain('Fragancias');
    expect(text).toContain('Utensilios y accesorios');

    for (const item of HOME_FEATURED_PRODUCTS) {
      expect(text).not.toContain(item.code);
    }

    const images = compiled.querySelectorAll<HTMLImageElement>('.showcase-card__image');
    images.forEach((image, index) => {
      expect(image.getAttribute('alt')).not.toContain(HOME_FEATURED_PRODUCTS[index]?.code ?? '');
    });
  });

  it('should use the official WhatsApp number without exposing catalog codes', () => {
    const fixture = TestBed.createComponent(FeaturedShowcase);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll<HTMLAnchorElement>('.showcase-card__whatsapp');

    expect(links).toHaveLength(8);
    expect(links[0]?.getAttribute('href')).toContain(CONTACT_CONFIG.whatsapp.number);
    expect(links[0]?.getAttribute('rel')).toBe('noopener noreferrer');

    for (const link of links) {
      const href = link.getAttribute('href') ?? '';
      for (const item of HOME_FEATURED_PRODUCTS) {
        expect(href).not.toContain(item.code);
      }
    }
  });

  it('should expose a secondary catalog CTA', () => {
    const fixture = TestBed.createComponent(FeaturedShowcase);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cta = compiled.querySelector<HTMLAnchorElement>('.showcase__footer a');

    expect(cta?.getAttribute('href')).toBe('/productos');
  });
});
