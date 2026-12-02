import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AboutPreview } from './about-preview';

describe('AboutPreview', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPreview],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the institutional copy without catalog categories', () => {
    const fixture = TestBed.createComponent(AboutPreview);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(text).toContain('Conoce Importadora Manrique');
    expect(text).toContain('empresa ecuatoriana dedicada a la importación y distribución');
    expect(text).toContain('gestión responsable y una atención cercana');
    expect(text).not.toContain('Maquillaje');
    expect(text).not.toContain('Fragancias');
  });

  it('should use a single installations photograph instead of a collage', () => {
    const fixture = TestBed.createComponent(AboutPreview);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const images = compiled.querySelectorAll<HTMLImageElement>('img');

    expect(images).toHaveLength(1);
    expect(images[0]?.getAttribute('src')).toBe('/images/empresa/instalaciones-matriz.jpeg');
    expect(images[0]?.getAttribute('alt')).toBe('Instalaciones de la matriz de Importadora Manrique');
    expect(compiled.querySelector('.about-preview__collage')).toBeNull();
  });

  it('should link the CTA to the company page', () => {
    const fixture = TestBed.createComponent(AboutPreview);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const cta = compiled.querySelector<HTMLAnchorElement>('.about-preview__link');

    expect(cta?.textContent).toContain('Conoce nuestra empresa');
    expect(cta?.getAttribute('href')).toBe('/empresa');
  });
});
