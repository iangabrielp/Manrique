import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
    }).compileComponents();
  });

  it('should render the hero, company and product categories sections', () => {
    const fixture = TestBed.createComponent(Home);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-hero')).not.toBeNull();
    expect(compiled.querySelector('#empresa')).not.toBeNull();
    expect(compiled.querySelector('#productos')).not.toBeNull();
  });
});
