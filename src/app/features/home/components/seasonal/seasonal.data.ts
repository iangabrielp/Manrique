export interface SeasonalCategory {
  readonly id: string;
  readonly name: string;
  readonly index: string;
  readonly monogram: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
}

// Categorías estacionales confirmadas por el sitio anterior.
// No se añaden campañas, fechas, precios, promociones ni disponibilidad.
// Imágenes pendientes: sustituir los archivos cuando el cliente entregue los recursos definitivos.
export const SEASONAL_CATEGORIES: readonly SeasonalCategory[] = [
  {
    id: 'carnaval',
    name: 'Carnaval',
    index: '01',
    monogram: 'C',
    imageSrc: '/images/temporada/carnaval.webp',
    imageAlt: 'Espacio visual de la categoría Carnaval',
  },
  {
    id: 'juguetes',
    name: 'Juguetes',
    index: '02',
    monogram: 'J',
    imageSrc: '/images/temporada/juguetes.webp',
    imageAlt: 'Espacio visual de la categoría Juguetes',
  },
  {
    id: 'varios',
    name: 'Varios',
    index: '03',
    monogram: 'V',
    imageSrc: '/images/temporada/varios.webp',
    imageAlt: 'Espacio visual de la categoría Varios',
  },
];

export const SEASONAL_FEATURE = SEASONAL_CATEGORIES[0];
export const SEASONAL_SUPPORTING: readonly SeasonalCategory[] = SEASONAL_CATEGORIES.slice(1);

export const SEASONAL_FEATURE_TEXT =
  'Una de las categorías estacionales que forman parte de la propuesta de Importadora Manrique.';
