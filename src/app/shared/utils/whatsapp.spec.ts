import { buildContactMessage, buildWhatsAppUrl, toEcuadorWhatsAppNumber } from './whatsapp';

describe('WhatsApp utilities', () => {
  it('should convert Ecuadorian phone numbers to the international format', () => {
    expect(toEcuadorWhatsAppNumber('099 704 6892')).toBe('593997046892');
    expect(toEcuadorWhatsAppNumber('+593 99 704 6892')).toBe('593997046892');
    expect(toEcuadorWhatsAppNumber('997046892')).toBe('593997046892');
    expect(toEcuadorWhatsAppNumber('')).toBe('');
  });

  it('should build a structured message with the optional email', () => {
    const message = buildContactMessage({
      name: 'Ana',
      phone: '099 704 6892',
      email: 'ana@example.com',
      message: 'Necesito información.',
    });

    expect(message).toBe(
      [
        'Hola, soy Ana.',
        '',
        'Mi teléfono es: 099 704 6892',
        'Mi correo es: ana@example.com',
        '',
        'Mi consulta:',
        'Necesito información.',
      ].join('\n'),
    );
  });

  it('should omit the email line when the email is empty', () => {
    const message = buildContactMessage({
      name: 'Ana',
      phone: '099 704 6892',
      email: '   ',
      message: 'Necesito información.',
    });

    expect(message).not.toContain('Mi correo es:');
  });

  it('should encode special characters in the WhatsApp URL', () => {
    const message = buildContactMessage({
      name: 'Ana María',
      phone: '099 704 6892',
      email: '',
      message: 'Hola & ¿qué tal?',
    });

    const url = buildWhatsAppUrl('593997046892', message);

    expect(url).toContain('https://wa.me/593997046892?text=');
    expect(url).toContain('%0A');
    expect(url).toContain('%C3%AD');
    expect(url).toContain('%26');
    expect(url).toContain('%C2%BF');
    expect(decodeURIComponent(url.split('?text=')[1])).toBe(message);
  });
});
