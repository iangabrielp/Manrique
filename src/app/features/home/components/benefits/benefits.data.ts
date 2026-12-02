export interface BenefitItem {
  readonly id: string;
  readonly iconPaths: readonly string[];
  readonly title: string;
  readonly description: string;
}

export const BENEFITS: readonly BenefitItem[] = [
  {
    id: 'calidad',
    iconPaths: ['M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z', 'm9 12 2 2 4-4'],
    title: 'Calidad garantizada',
    description: 'Productos seleccionados por su presentación y experiencia.',
  },
  {
    id: 'distribucion',
    iconPaths: [
      'M3 7h10v8H3z',
      'M13 10h3.5L20 13v2h-7z',
      'M7 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
      'M17 18.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
    ],
    title: 'Amplia distribución',
    description: 'Acercamos nuestras líneas y facilitamos tu consulta.',
  },
  {
    id: 'atencion',
    iconPaths: [
      'M4 13v-2a8 8 0 0 1 16 0v2',
      'M4 13h3v5H5a1 1 0 0 1-1-1z',
      'M20 13h-3v5h2a1 1 0 0 0 1-1z',
      'M17 18a3 3 0 0 1-3 3h-1',
    ],
    title: 'Atención personalizada',
    description: 'Te orientamos para elegir con confianza.',
  },
  {
    id: 'confianza',
    iconPaths: ['M12 3l7 3v5c0 4.2-2.8 7.9-7 9-4.2-1.1-7-4.8-7-9V6l7-3z', 'm9 12 2 2 4-4'],
    title: 'Trayectoria y confianza',
    description: 'Cercanía y confianza construidas con el tiempo.',
  },
];
