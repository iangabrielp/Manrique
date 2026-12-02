import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the commercial home sections in order', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-hero')).not.toBeNull();
    expect(compiled.querySelector('app-benefits')).not.toBeNull();
    expect(compiled.querySelector('#productos')).not.toBeNull();
    expect(compiled.querySelector('app-featured-showcase')).not.toBeNull();
    expect(compiled.querySelector('#destacados')).not.toBeNull();
    expect(compiled.querySelector('app-about-preview')).not.toBeNull();
    expect(compiled.querySelector('app-home-brands')).not.toBeNull();
    expect(compiled.querySelector('app-home-about')).not.toBeNull();
    expect(compiled.querySelector('app-contact-cta')).toBeNull();
    expect(compiled.querySelector('app-company')).toBeNull();
    expect(compiled.querySelector('app-seasonal')).toBeNull();
    expect(compiled.querySelector('app-contact')).toBeNull();
  });
});
