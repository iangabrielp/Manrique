import {
  PRODUCT_CATEGORY_MAP,
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from '../product-catalog/product-catalog.data';

export interface FeaturedProduct {
  readonly product: ProductItem;
  readonly code: string;
  readonly categoryLabel: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly whatsappMessage: string;
}

const CATEGORY_IMAGE_FOLDERS: Record<ProductCategoryId, string> = {
  maquillaje: 'maquillaje',
  'cuidado-de-la-piel': 'cuidado-de-la-piel',
  unas: 'unas',
  fragancias: 'fragancias',
  'utensilios-accesorios': 'utensilios-accesorios',
};

export const HOME_FEATURED_PRODUCT_CODES: readonly string[] = [
  'AMC07-01',
  'FRAGANCIAS MUJER',
  'JAM001',
  'BUT-001',
  'R993-S',
  'AMC8917',
  'JAM77',
  'JAM3124-1',
];

function categoryLabel(product: ProductItem): string {
  return PRODUCT_CATEGORY_MAP[product.categoryId]?.label ?? 'Producto';
}

function imageSrc(product: ProductItem): string {
  const folder = CATEGORY_IMAGE_FOLDERS[product.categoryId];
  return `/images/productos/${folder}/${encodeURIComponent(product.code)}.jpg`;
}

export const HOME_FEATURED_PRODUCTS: readonly FeaturedProduct[] =
  HOME_FEATURED_PRODUCT_CODES.flatMap((code) => {
    const product = PRODUCTS.find((item) => item.code === code);
    if (!product) {
      return [];
    }
    const label = categoryLabel(product);
    return [
      {
        product,
        code: product.code,
        categoryLabel: label,
        imageSrc: imageSrc(product),
        imageAlt: `Producto de ${label} de Importadora Manrique`,
        whatsappMessage: `Hola, quisiera consultar sobre el producto de ${label} mostrado en la selección destacada de Importadora Manrique.`,
      },
    ];
  });
