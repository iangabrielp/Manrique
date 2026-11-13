import { TestBed } from '@angular/core/testing';
import { SEASONAL_CATEGORIES } from './seasonal.data';
import { Seasonal } from './seasonal';

describe('Seasonal', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seasonal],
    }).compileComponents();
  });

  it('should render the seasonal section with its categories and a real internal link', () => {
    const fixture = TestBed.createComponent(Seasonal);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('#temporada');
    const links = compiled.querySelectorAll<HTMLAnchorElement>('a');

    expect(section).not.toBeNull();
    expect(section?.getAttribute('aria-labelledby')).toBe('seasonal-title');
    expect(compiled.querySelector('#seasonal-title')?.textContent).toContain('Categorías');
    expect(compiled.querySelector('.seasonal__feature-title')?.textContent).toContain('Carnaval');
    expect(compiled.querySelectorAll('.seasonal__item')).toHaveLength(
      SEASONAL_CATEGORIES.length - 1,
    );
    expect(links).toHaveLength(1);
    expect(links[0].getAttribute('href')).toBe('#productos');
  });

  it('should hide every image when it fails to load', () => {
    const fixture = TestBed.createComponent(Seasonal);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const images = compiled.querySelectorAll<HTMLImageElement>(
      '.seasonal__feature-image, .seasonal__item-image',
    );

    images.forEach((image) => image.dispatchEvent(new Event('error')));
    fixture.detectChanges();

    expect(images).toHaveLength(SEASONAL_CATEGORIES.length);
    images.forEach((image) => expect(image.classList.contains('is-hidden')).toBe(true));
  });
});
