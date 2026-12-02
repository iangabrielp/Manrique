export interface CompanyObjective {
  readonly text: string;
}

export const COMPANY_INTRO = {
  eyebrow: 'Empresa',
  title: 'Importadora Manrique',
  lead:
    'Importación y distribución de productos de belleza, cosmética y bisutería, con una propuesta orientada a la calidad, la variedad y la confianza.',
} as const;

export const COMPANY_ABOUT = {
  index: '01 / Quiénes somos',
  title: 'Quiénes somos',
  paragraphs: [
    'Importadora Manrique es una empresa ecuatoriana dedicada a la importación y distribución de productos de bisutería y cosméticos. Trabajamos para ofrecer a nuestros clientes y distribuidores una selección de productos que combine calidad, variedad y respaldo de marcas reconocidas.',
    'Nuestra propuesta se fundamenta en ofrecer alternativas para diferentes necesidades del mercado, mantener una oferta variada y brindar una atención cercana mediante una distribución personalizada. Buscamos construir relaciones comerciales duraderas basadas en la confianza y la satisfacción de nuestros clientes.',
  ],
  /**
   * Datos mencionados en la web antigua, pendientes de validación del cliente (no presentar como vigentes):
   * - "10 años de trayectoria".
   * - "Una sala de exhibición y oficinas en el Centro Histórico de Quito".
   * - "Distribución autorizada de marcas".
   */
  pendingValidationNote:
    'Información de la web anterior pendiente de validación: trayectoria, ubicación de sala de exhibición/oficinas y distribución autorizada de marcas. No se presentan como datos vigentes.',
} as const;

export const COMPANY_MISSION = {
  index: '02',
  label: 'Misión',
  text:
    'Ofrecer productos de calidad en las categorías de belleza, cosmética y bisutería, atendiendo las necesidades de nuestros clientes mediante una oferta variada, marcas reconocidas y un servicio comprometido con su satisfacción.',
} as const;

export const COMPANY_VISION = {
  index: '03',
  label: 'Visión',
  text:
    'Consolidarnos como una empresa referente en Ecuador en la importación y distribución de productos de belleza y bisutería, distinguiéndonos por la calidad de nuestra oferta, la confianza de nuestros clientes y una gestión empresarial basada en principios éticos.',
} as const;

export const COMPANY_OBJECTIVES: readonly CompanyObjective[] = [
  { text: 'Ofrecer productos originales y de calidad que respondan a las necesidades del mercado.' },
  { text: 'Mantener una oferta variada mediante la selección de marcas y productos reconocidos.' },
  { text: 'Brindar atención personalizada a clientes y distribuidores.' },
  { text: 'Fortalecer relaciones comerciales basadas en la confianza y la satisfacción.' },
  { text: 'Consolidar nuestra presencia en el mercado ecuatoriano.' },
];

export const COMPANY_IMAGE_SRC = '/images/empresa/empresa-edificio.webp';
export const COMPANY_IMAGE_ALT = 'Fotografía institucional de Importadora Manrique (pendiente de confirmación)';
