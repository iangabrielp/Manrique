import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SEASONAL_SECTIONS } from './seasonal.data';
import { Seasonal } from './seasonal';

describe('Seasonal', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seasonal],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the seasonal sections and their internal navigation', () => {
    const fixture = TestBed.createComponent(Seasonal);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('.seasonal-page');
    const links = compiled.querySelectorAll<HTMLAnchorElement>('.seasonal-nav__link');

    expect(section).not.toBeNull();
    expect(section?.getAttribute('aria-labelledby')).toBe('seasonal-page-title');
    expect(compiled.querySelector('#seasonal-page-title')?.textContent).toContain('Categorías');
    expect(compiled.querySelectorAll('.seasonal-section')).toHaveLength(SEASONAL_SECTIONS.length);
    expect(links).toHaveLength(SEASONAL_SECTIONS.length);
    expect(links[0].getAttribute('href')).toBe('/temporada#carnaval');
  });

  it('should hide every image when it fails to load', () => {
    const fixture = TestBed.createComponent(Seasonal);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const images = compiled.querySelectorAll<HTMLImageElement>('.product-card__image');

    images.forEach((image) => image.dispatchEvent(new Event('error')));
    fixture.detectChanges();

    expect(images).toHaveLength(SEASONAL_SECTIONS.reduce((total, section) => total + section.products.length, 0));
    images.forEach((image) => expect(image.classList.contains('is-hidden')).toBe(true));
  });
});
