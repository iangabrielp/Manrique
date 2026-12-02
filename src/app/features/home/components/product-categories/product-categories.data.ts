export type CategoryLayout = 'hero' | 'third' | 'third-large' | 'half' | 'wide';

export interface ProductCategory {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly route: string;
  readonly categoryId?: string;
  readonly layout: CategoryLayout;
  readonly eyebrow?: string;
}

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    id: 'maquillaje',
    name: 'Maquillaje',
    description: 'Color, textura y acabado para expresar tu estilo.',
    imageSrc: '/images/productos/maquillaje/AMC07-01.jpg',
    imageAlt: 'Producto de maquillaje de Importadora Manrique',
    route: '/productos',
    categoryId: 'maquillaje',
    layout: 'hero',
    eyebrow: 'Línea protagonista',
  },
  {
    id: 'cuidado-piel',
    name: 'Cuidado de la piel',
    description: 'Rutinas para acompañar el cuidado diario.',
    imageSrc: '/images/productos/cuidado-de-la-piel/BUT-001.jpg',
    imageAlt: 'Producto de cuidado de la piel de Importadora Manrique',
    route: '/productos',
    categoryId: 'cuidado-de-la-piel',
    layout: 'third',
  },
  {
    id: 'unas',
    name: 'Uñas',
    description: 'Detalles que completan tu estilo.',
    imageSrc: '/images/productos/unas/JAM001.jpg',
    imageAlt: 'Producto para uñas de Importadora Manrique',
    route: '/productos',
    categoryId: 'unas',
    layout: 'third-large',
  },
  {
    id: 'fragancias',
    name: 'Fragancias',
    description: 'Aromas para acompañar cada momento.',
    imageSrc: '/images/productos/fragancias/perfumes-mujer.jpg',
    imageAlt: 'Fragancias femeninas de Importadora Manrique',
    route: '/productos',
    categoryId: 'fragancias',
    layout: 'half',
  },
  {
    id: 'utensilios-accesorios',
    name: 'Utensilios y accesorios',
    description: 'Complementos para tu rutina de belleza.',
    imageSrc: '/images/productos/utensilios-accesorios/R993-S.jpg',
    imageAlt: 'Utensilio de belleza de Importadora Manrique',
    route: '/productos',
    categoryId: 'utensilios-accesorios',
    layout: 'half',
  },
  {
    id: 'temporada',
    name: 'Productos de temporada',
    description: 'Opciones que se renuevan con el año.',
    imageSrc: '/images/temporada/carnaval/espuma%20grande.jpg',
    imageAlt: 'Productos de temporada de Importadora Manrique',
    route: '/temporada',
    layout: 'wide',
  },
];
