import { TestBed } from '@angular/core/testing';
import { Company } from './company';
import { COMPANY_PILLARS } from './company.data';

describe('Company', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Company],
    }).compileComponents();
  });

  it('should render the company section and its institutional pillars', () => {
    const fixture = TestBed.createComponent(Company);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('#empresa');

    expect(section).not.toBeNull();
    expect(section?.getAttribute('aria-labelledby')).toBe('company-title');
    expect(compiled.querySelector('#company-title')?.textContent).toContain('Identidad');
    expect(compiled.querySelectorAll('.company__pillar')).toHaveLength(COMPANY_PILLARS.length);
    expect(compiled.querySelectorAll('.company__pillar-title')).toHaveLength(3);
  });

  it('should hide the image when it fails to load', () => {
    const fixture = TestBed.createComponent(Company);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector<HTMLImageElement>('.company__visual-image');

    image?.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(image?.classList.contains('is-hidden')).toBe(true);
  });
});
