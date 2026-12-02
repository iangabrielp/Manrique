export interface ContactLocation {
  readonly id: 'matriz' | 'sucursal' | 'fabrica';
  readonly name: string;
  readonly address: string;
  readonly phones: readonly string[];
  readonly email: string;
  readonly schedule: string;
  readonly scheduleNote: string;
  readonly mapsQueryUrl: string;
}

export interface ContactMapConfig {
  /** URL de inserción (iframe src) de Google My Maps con los tres marcadores (Matriz, Sucursal y Fábrica). */
  readonly embedUrl: string | null;
  readonly title: string;
  readonly pendingIntegrationNote: string;
}

export const CONTACT_LOCATIONS: readonly ContactLocation[] = [
  {
    id: 'matriz',
    name: 'Matriz',
    address: 'Avenida Mariscal Sucre LC1 N48, Pinar Alto, Quito',
    phones: ['022 449 575', '099 704 6892'],
    email: 'info@imporgenesismanrique.com',
    schedule: 'Lunes a viernes y sábados, 08:45 a 18:30',
    scheduleNote: 'Horario según web anterior. Pendiente de confirmación del cliente.',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Avenida+Mariscal+Sucre+LC1+N48%2C+Pinar+Alto%2C+Quito',
  },
  {
    id: 'sucursal',
    name: 'Sucursal',
    address: 'Olmedo Oe6-110 y Cuenca, Quito',
    phones: ['022 681 101', '099 903 7514'],
    email: 'sucursal@imporgenesismanrique.com',
    schedule: 'Lunes a viernes y sábados, 08:45 a 18:30',
    scheduleNote: 'Horario según web anterior. Pendiente de confirmación del cliente.',
    mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Olmedo+Oe6-110+y+Cuenca%2C+Quito',
  },
  {
    id: 'fabrica',
    name: 'Fábrica',
    address: 'Francisco de Orellana N218 y Magallanes, Quito',
    phones: ['022 835 756', '099 993 8195'],
    email: 'fabrica@imporgenesismanrique.com',
    schedule: 'Lunes a viernes, 08:00 a 17:30',
    scheduleNote: 'Horario según web anterior. Pendiente de confirmación del cliente.',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Francisco+de+Orellana+N218+y+Magallanes%2C+Quito',
  },
];

/**
 * Mapa: Google My Maps (gratuito, sin API de pago). Mapa existente con marcadores de Matriz, Sucursal y Fábrica.
 */
export const CONTACT_MAP_CONFIG: ContactMapConfig = {
  embedUrl: 'https://www.google.com/maps/d/embed?mid=12DnH9Uei_k5jQH4YWD0TkJAJbKQD0UU&ehbc=2E312F',
  title: 'Mapa de ubicaciones de Importadora Manrique',
  pendingIntegrationNote: '',
};
