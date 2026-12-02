import { TestBed } from '@angular/core/testing';
import { CONTACT_CONFIG } from '../../../../shared/config/contact.config';
import { buildWhatsAppUrl } from '../../../../shared/utils/whatsapp';
import { Contact } from './contact';

function setField(compiled: HTMLElement, selector: string, value: string): void {
  const field = compiled.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector);

  if (!field) {
    throw new Error(`No se encontró el campo ${selector}`);
  }

  field.value = value;
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

function submitForm(compiled: HTMLElement): void {
  compiled.querySelector('form')?.dispatchEvent(
    new Event('submit', {
      bubbles: true,
      cancelable: true,
    }),
  );
}

describe('Contact', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should render four fields with visible labels and a direct WhatsApp alternative', () => {
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const name = compiled.querySelector<HTMLInputElement>('#contact-name');
    const email = compiled.querySelector<HTMLInputElement>('#contact-email');
    const whatsappLink = compiled.querySelector<HTMLAnchorElement>('.contact-direct__button');

    expect(compiled.querySelector('.contact-page')).not.toBeNull();
    expect(compiled.querySelectorAll('input, textarea')).toHaveLength(4);
    expect(name?.hasAttribute('required')).toBe(true);
    expect(email?.hasAttribute('required')).toBe(false);
    expect(compiled.querySelector('label[for="contact-email"]')?.textContent).toContain('opcional');
    expect(whatsappLink?.href).toBe(
      buildWhatsAppUrl(CONTACT_CONFIG.whatsapp.number, CONTACT_CONFIG.whatsapp.directMessage),
    );
    expect(whatsappLink?.target).toBe('_blank');
    expect(whatsappLink?.rel).toContain('noopener');
    expect(compiled.querySelector('.contact-direct__number')?.textContent).toContain('099 704 6892');
  });

  it('should show inline errors and not open WhatsApp when required fields are empty', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    submitForm(compiled);
    fixture.detectChanges();

    expect(openSpy).not.toHaveBeenCalled();
    expect(compiled.querySelector('#contact-name-error')).not.toBeNull();
    expect(compiled.querySelector('#contact-phone-error')).not.toBeNull();
    expect(compiled.querySelector('#contact-message-error')).not.toBeNull();
    expect(compiled.querySelector('.contact-form__status')?.textContent).toContain('Revisa');
    expect(compiled.querySelector('#contact-name')?.getAttribute('aria-invalid')).toBe('true');
  });

  it('should validate the email only when it is provided', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    setField(compiled, '#contact-name', 'Ana');
    setField(compiled, '#contact-phone', '099 704 6892');
    setField(compiled, '#contact-email', 'correo-invalido');
    setField(compiled, '#contact-message', 'Necesito información.');
    submitForm(compiled);
    fixture.detectChanges();

    expect(compiled.querySelector('#contact-email-error')).not.toBeNull();
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('should reject a phone with too few digits', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    setField(compiled, '#contact-name', 'Ana');
    setField(compiled, '#contact-phone', '123');
    setField(compiled, '#contact-message', 'Necesito información.');
    submitForm(compiled);
    fixture.detectChanges();

    expect(compiled.querySelector('#contact-phone-error')?.textContent).toContain('7 a 15');
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('should reject letters in the phone field', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    setField(compiled, '#contact-name', 'Ana');
    setField(compiled, '#contact-phone', 'abc1234567');
    setField(compiled, '#contact-message', 'Necesito información.');
    submitForm(compiled);
    fixture.detectChanges();

    expect(compiled.querySelector('#contact-phone-error')).not.toBeNull();
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('should prepare an encoded WhatsApp message without clearing the form', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    setField(compiled, '#contact-name', 'Ana María');
    setField(compiled, '#contact-phone', '099 704 6892');
    setField(compiled, '#contact-message', 'Hola & necesito información.');
    submitForm(compiled);
    fixture.detectChanges();

    expect(openSpy).toHaveBeenCalledTimes(1);

    const url = openSpy.mock.calls[0][0] as string;
    const message = decodeURIComponent(url.split('?text=')[1]);

    expect(url.startsWith('https://wa.me/593997046892?text=')).toBe(true);
    expect(url).toContain('%26');
    expect(message).toContain('Hola, soy Ana María.');
    expect(message).toContain('Mi teléfono es: 099 704 6892');
    expect(message).not.toContain('Mi correo es:');
    expect(message).toContain('Hola & necesito información.');
    expect(compiled.querySelector<HTMLInputElement>('#contact-name')?.value).toBe('Ana María');
    expect(compiled.querySelector('.contact-form__status')?.textContent).toContain('preparado');
  });

  it('should prevent repeated submissions while the message is being prepared', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const fixture = TestBed.createComponent(Contact);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    setField(compiled, '#contact-name', 'Ana');
    setField(compiled, '#contact-phone', '099 704 6892');
    setField(compiled, '#contact-message', 'Necesito información.');
    submitForm(compiled);
    submitForm(compiled);
    fixture.detectChanges();

    expect(openSpy).toHaveBeenCalledTimes(1);
  });
});
