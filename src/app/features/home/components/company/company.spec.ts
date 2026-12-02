import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Company } from './company';
import { COMPANY_OBJECTIVES } from './company.data';

describe('Company', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Company],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the company page and its institutional content', () => {
    const fixture = TestBed.createComponent(Company);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('.company-page');

    expect(section).not.toBeNull();
    expect(section?.getAttribute('aria-labelledby')).toBe('company-page-title');
    expect(compiled.querySelector('#company-page-title')?.textContent).toContain('Importadora Manrique');
    expect(compiled.querySelectorAll('.purpose-card')).toHaveLength(2);
    expect(compiled.querySelectorAll('.company-objectives__item')).toHaveLength(COMPANY_OBJECTIVES.length);
  });

  it('should hide the image when it fails to load', () => {
    const fixture = TestBed.createComponent(Company);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector<HTMLImageElement>('.company-about__image');

    image?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(image?.classList.contains('is-hidden')).toBe(true);
  });
});
