export interface ProductCategory {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly monogram: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly href: string;
}

// Enlaces provisionales: las categorías todavía no tienen rutas propias.
// Al crear sus páginas, sustituir `href` por `routerLink`.
const CATEGORY_HREF = '#productos';

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    id: 'maquillaje',
    name: 'Maquillaje',
    description: 'Color y acabado para expresar tu estilo.',
    monogram: 'M',
    imageSrc: '/images/categorias/maquillaje.webp',
    imageAlt: 'Maquillaje',
    href: CATEGORY_HREF,
  },
  {
    id: 'cuidado-piel',
    name: 'Cuidado de la piel',
    description: 'Rutinas para acompañar el cuidado diario.',
    monogram: 'C',
    imageSrc: '/images/categorias/cuidado-piel.webp',
    imageAlt: 'Cuidado de la piel',
    href: CATEGORY_HREF,
  },
  {
    id: 'unas',
    name: 'Uñas',
    description: 'Detalles que completan tu estilo.',
    monogram: 'U',
    imageSrc: '/images/categorias/unas.webp',
    imageAlt: 'Uñas',
    href: CATEGORY_HREF,
  },
  {
    id: 'fragancias',
    name: 'Fragancias',
    description: 'Aromas para acompañar cada momento.',
    monogram: 'F',
    imageSrc: '/images/categorias/fragancias.webp',
    imageAlt: 'Fragancias',
    href: CATEGORY_HREF,
  },
  {
    id: 'utensilios-accesorios',
    name: 'Utensilios y accesorios',
    description: 'Complementos para tu rutina de belleza.',
    monogram: 'A',
    imageSrc: '/images/categorias/utensilios-accesorios.webp',
    imageAlt: 'Utensilios y accesorios',
    href: CATEGORY_HREF,
  },
  {
    id: 'temporada',
    name: 'Productos de temporada',
    description: 'Opciones que se renuevan con el año.',
    monogram: 'T',
    imageSrc: '/images/categorias/temporada.webp',
    imageAlt: 'Productos de temporada',
    href: CATEGORY_HREF,
  },
];
