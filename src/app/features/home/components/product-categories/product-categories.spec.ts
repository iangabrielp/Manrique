import { TestBed } from '@angular/core/testing';
import { ProductCategories } from './product-categories';
import { PRODUCT_CATEGORIES } from './product-categories.data';

describe('ProductCategories', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCategories],
    }).compileComponents();
  });

  it('should render one card per category', () => {
    const fixture = TestBed.createComponent(ProductCategories);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#productos')).not.toBeNull();
    expect(compiled.querySelectorAll('.category-card')).toHaveLength(PRODUCT_CATEGORIES.length);
    expect(compiled.querySelectorAll('.category-card__title')).toHaveLength(6);
  });

  it('should expose an accessible link for every category', () => {
    const fixture = TestBed.createComponent(ProductCategories);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll<HTMLAnchorElement>('.category-card__link');

    expect(links).toHaveLength(PRODUCT_CATEGORIES.length);
    expect(links[0]?.getAttribute('aria-label')).toBe('Explorar categoría: Maquillaje');
    expect(links[0]?.getAttribute('href')).toBe('#productos');
  });

  it('should hide the image when it fails to load', () => {
    const fixture = TestBed.createComponent(ProductCategories);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector<HTMLImageElement>('.category-card__image');

    image?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(image?.classList.contains('is-hidden')).toBe(true);
  });
});
