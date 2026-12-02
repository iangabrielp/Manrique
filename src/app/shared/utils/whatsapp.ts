export interface ContactMessageFields {
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly message: string;
}

export function toEcuadorWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');

  if (!digits) {
    return '';
  }

  if (digits.startsWith('593')) {
    return digits;
  }

  if (digits.startsWith('0')) {
    return `593${digits.slice(1)}`;
  }

  return `593${digits}`;
}

export function buildContactMessage(fields: ContactMessageFields): string {
  const name = fields.name.trim();
  const phone = fields.phone.trim();
  const email = fields.email.trim();
  const message = fields.message.trim();

  const lines = [`Hola, soy ${name}.`, '', `Mi teléfono es: ${phone}`];

  if (email) {
    lines.push(`Mi correo es: ${email}`);
  }

  lines.push('', 'Mi consulta:', message);

  return lines.join('\n');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
