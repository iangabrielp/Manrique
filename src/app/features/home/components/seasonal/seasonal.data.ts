export interface SeasonalProduct {
  readonly id: string;
  readonly name: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly note?: string;
}

export interface SeasonalSection {
  readonly id: 'carnaval' | 'juguetes' | 'varios';
  readonly label: string;
  readonly index: string;
  readonly intro: string;
  readonly products: readonly SeasonalProduct[];
}

export const SEASONAL_INTRO = {
  eyebrow: 'Por temporada',
  title: 'Categorías que acompañan cada momento',
  lead:
    'Una selección de productos de temporada organizada por categorías para facilitar su exploración dentro de la propuesta de Importadora Manrique.',
  note: 'Fotografías y nombres comerciales definitivos pendientes de confirmación.',
} as const;

export const SEASONAL_SECTIONS: readonly SeasonalSection[] = [
  {
    id: 'carnaval',
    label: 'Carnaval',
    index: '01',
    intro:
      'Artículos de temporada para celebraciones de carnaval. Fotografías reales integradas según los productos recibidos.',
    products: [
      {
        id: 'espuma grande',
        name: 'Espuma grande',
        imageSrc: '/images/temporada/carnaval/espuma%20grande.jpg',
        imageAlt: 'Espuma grande de carnaval',
      },
      {
        id: 'espuma pequeña',
        name: 'Espuma pequeña',
        imageSrc: '/images/temporada/carnaval/espuma%20peque%C3%B1a.jpg',
        imageAlt: 'Espuma pequeña de carnaval',
      },
      {
        id: 'caja espuma',
        name: 'Caja espuma',
        imageSrc: '/images/temporada/carnaval/caja%20espuma.jpg',
        imageAlt: 'Caja de espuma de carnaval',
      },
    ],
  },
  {
    id: 'juguetes',
    label: 'Juguetes',
    index: '02',
    intro:
      'Opciones de juguetería de temporada. Fotografías reales integradas progresivamente; referencias pendientes de confirmación comercial.',
    products: [
      {
        id: 'bebe',
        name: 'Muñeca bebé',
        imageSrc: '/images/temporada/juguetes/bebe.jpg',
        imageAlt: 'Juguete bebé (muñeca)',
      },
      {
        id: 'dron',
        name: 'Dron',
        imageSrc: '/images/temporada/juguetes/dron.jpg',
        imageAlt: 'Juguete dron',
      },
      {
        id: 'hoverboard',
        name: 'Hoverboard',
        imageSrc: '/images/temporada/juguetes/hoverboard.jpg',
        imageAlt: 'Juguete hoverboard',
      },
      {
        id: 'muñeca',
        name: 'Muñeca',
        imageSrc: '/images/temporada/juguetes/muñeca.jpg',
        imageAlt: 'Juguete muñeca',
      },
      {
        id: 'peluche',
        name: 'Peluche',
        imageSrc: '/images/temporada/juguetes/peluche.jpg',
        imageAlt: 'Juguete peluche',
      },
      {
        id: 'juguetes-peluche-animal',
        name: 'Peluche (figura de animal)',
        imageSrc: '/images/temporada/juguetes-peluche-animal.webp',
        imageAlt: 'Peluche con forma de animal (fotografía pendiente)',
      },
    ],
  },
  {
    id: 'varios',
    label: 'Varios',
    index: '03',
    intro:
      'Artículos varios de temporada reunidos en una categoría complementaria. Fotografías reales integradas según los productos recibidos.',
    products: [
      {
        id: 'muñeco navidad',
        name: 'Muñeco navidad',
        imageSrc: '/images/temporada/varios/mu%C3%B1eco%20navidad.jpg',
        imageAlt: 'Muñeco de navidad',
      },
      {
        id: 'peluca',
        name: 'Peluca',
        imageSrc: '/images/temporada/varios/peluca.jpg',
        imageAlt: 'Peluca',
      },
    ],
  },
];

