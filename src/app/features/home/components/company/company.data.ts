export type CompanyPillarId = 'mision' | 'vision' | 'objetivos';

export interface CompanyPillar {
  readonly id: CompanyPillarId;
  readonly index: string;
  readonly title: string;
  readonly body: string;
}

// Textos neutrales provisionales: no describen hechos, cifras ni compromisos
// empresariales. Sustituir por el contenido aprobado por Importadora Manrique.
export const COMPANY_PILLARS: readonly CompanyPillar[] = [
  {
    id: 'mision',
    index: '01',
    title: 'Misión',
    body: 'El propósito institucional de la empresa se presentará en este espacio cuando el contenido sea aprobado.',
  },
  {
    id: 'vision',
    index: '02',
    title: 'Visión',
    body: 'La mirada de la empresa hacia el futuro se presentará en este espacio cuando el contenido sea aprobado.',
  },
  {
    id: 'objetivos',
    index: '03',
    title: 'Objetivos',
    body: 'Los objetivos empresariales se presentarán en este espacio cuando el contenido sea aprobado.',
  },
];

// Imagen pendiente de entrega. El componente conserva un fallback editorial
// mientras el archivo definitivo no esté disponible.
export const COMPANY_IMAGE_SRC = '/images/empresa/empresa-institucional.webp';
export const COMPANY_IMAGE_ALT = 'Espacio visual institucional de Importadora Manrique';
