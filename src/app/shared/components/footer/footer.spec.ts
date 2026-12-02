import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the approved footer structure and quick links', () => {
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Importadora');
    expect(compiled.textContent).toContain('Manrique');
    expect(compiled.textContent).toContain('Belleza que inspira');

    const links = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav[aria-labelledby="footer-links-title"] a'));
    expect(links.map((l) => l.textContent?.trim())).toEqual(['Inicio', 'Productos', 'Empresa', 'Categorías', 'Contacto']);
  });

  it('should render reference contact information and social placeholders', () => {
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('0997 663 752');
    expect(compiled.textContent).toContain('(02) 2566 789');
    expect(compiled.textContent).toContain('info@importadoramanrique.com');
    expect(compiled.textContent).toContain('Quito - Ecuador');
    expect(compiled.querySelector('a[href="tel:0997663752"]')).not.toBeNull();
    expect(compiled.querySelector('a[href="mailto:info@importadoramanrique.com"]')).not.toBeNull();

    const socials = compiled.querySelectorAll('.footer__social--disabled');
    expect(socials).toHaveLength(4);
    expect(compiled.textContent).toContain('© 2024 Importadora Manrique. Todos los derechos reservados.');
  });
});
