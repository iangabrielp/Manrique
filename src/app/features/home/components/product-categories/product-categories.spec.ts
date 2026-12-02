import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProductCategories } from './product-categories';

describe('ProductCategories', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCategories],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render one card per category', () => {
    const fixture = TestBed.createComponent(ProductCategories);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#productos')).not.toBeNull();
    expect(compiled.querySelectorAll('.category-card')).toHaveLength(6);
    expect(compiled.querySelectorAll('.category-card__image')[5]?.getAttribute('src')).toBe(
      '/images/temporada/carnaval/espuma%20grande.jpg',
    );
  });

  it('should expose an accessible link for every category', () => {
    const fixture = TestBed.createComponent(ProductCategories);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll<HTMLAnchorElement>('.category-card__link');

    expect(links).toHaveLength(6);
    expect(links[0]?.getAttribute('aria-label')).toBe('Ver productos de Maquillaje');
    expect(links[0]?.getAttribute('href')).toBe('/productos?categoria=maquillaje');
    expect(links[links.length - 1]?.getAttribute('aria-label')).toBe(
      'Ver productos de Productos de temporada',
    );
    expect(links[links.length - 1]?.getAttribute('href')).toBe('/temporada');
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
