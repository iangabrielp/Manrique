import { toEcuadorWhatsAppNumber } from '../utils/whatsapp';

// Número oficial de WhatsApp confirmado.
const WHATSAPP_DISPLAY_NUMBER = '099 704 6892';
const WHATSAPP_INTERNATIONAL_NUMBER = '593997046892';

export const CONTACT_CONFIG = {
  brandName: 'Importadora Manrique',
  whatsapp: {
    displayNumber: WHATSAPP_DISPLAY_NUMBER,
    number: WHATSAPP_INTERNATIONAL_NUMBER || toEcuadorWhatsAppNumber(WHATSAPP_DISPLAY_NUMBER),
    isConfirmed: true,
    directMessage: '¡Hola! Quisiera más información.',
  },
} as const;
