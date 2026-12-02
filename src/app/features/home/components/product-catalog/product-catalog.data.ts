export type ProductCategoryId =
  | 'maquillaje'
  | 'cuidado-de-la-piel'
  | 'unas'
  | 'fragancias'
  | 'utensilios-accesorios';

export interface ProductCategoryMeta {
  readonly id: ProductCategoryId;
  readonly label: string;
  readonly shortLabel: string;
}

export interface ProductItem {
  readonly id: string;
  readonly code: string;
  readonly categoryId: ProductCategoryId;
  /** true cuando el código es un identificador secuencial provisional, pendiente de reemplazo por el inventario definitivo. */
  readonly provisionalCode: boolean;
}

export const PRODUCT_CATEGORIES: readonly ProductCategoryMeta[] = [
  { id: 'maquillaje', label: 'Maquillaje', shortLabel: 'Maquillaje' },
  { id: 'cuidado-de-la-piel', label: 'Cuidado de la piel', shortLabel: 'Cuidado de la piel' },
  { id: 'unas', label: 'Uñas', shortLabel: 'Uñas' },
  { id: 'fragancias', label: 'Fragancias', shortLabel: 'Fragancias' },
  { id: 'utensilios-accesorios', label: 'Utensilios y accesorios', shortLabel: 'Utensilios y accesorios' },
];

export const PRODUCT_CATEGORY_MAP: Readonly<Record<ProductCategoryId, ProductCategoryMeta>> =
  PRODUCT_CATEGORIES.reduce(
    (acc, category) => ({ ...acc, [category.id]: category }),
    {} as Record<ProductCategoryId, ProductCategoryMeta>,
  );

export const ALL_PRODUCTS_FILTER = 'todos' as const;
export type ProductFilter = ProductCategoryId | typeof ALL_PRODUCTS_FILTER;

export const PAGE_SIZE = 12;

function makeProduct(
  code: string,
  categoryId: ProductCategoryId,
  provisionalCode = false,
): ProductItem {
  return { id: `${categoryId}-${code.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, code, categoryId, provisionalCode };
}

// Maquillaje: 54 productos con fotografía real integrada (primera etapa). Códigos extraídos del nombre de archivo.
const maquillajeCodes = [
  'AD2008','AMC07-01','AMC07-02','AMC07-04','AMC07-05A-1','AMC07-05A-2','AMC07-05B','AMC07-05B-01','AMC07-06','AMC07-31','AMC07-53','AMC07-8006','AMC07-8007-1','AMC07-F01-1','AMC0742','AMC10-343','AMC10-343-1','AMC78-11-1','AMC310-8','AMC2686','AMC3096','AMC3108','AMC3130','AMC3133','AMC3410','AMC3472','AMC4309','AMC4491','AMC6004','AMC6005','AMC6007','AMC6057','AMC6058','AMC6059','AMC6067','AMC6068','AMC6070','AMC6071','AMC6073','AMC6074','AMC6075','AMC7818-1','AMC7818-2','AMC7818-3','AMC7818-4','AMC7818-6','AMC7818-7','AMC7818-9','AMC7818-10','AMC8911C','AMC8917','AMC8929','AMC8935','AMC8937',
] as const;

const maquillajeProducts: readonly ProductItem[] = maquillajeCodes.map((code) =>
  makeProduct(code, 'maquillaje', false),
);
// Cuidado de la piel: 1 producto. Código proporcionado: BUT-001.
const cuidadoPielProducts: readonly ProductItem[] = [makeProduct('BUT-001', 'cuidado-de-la-piel', false)];

// Uñas: 3 productos con fotografía real integrada (tercera etapa). Códigos extraídos del nombre de archivo.
const unasCodes = [
  'JAM001',
  'JAM1',
  'JAM77',
] as const;

const unasProducts: readonly ProductItem[] = unasCodes.map((code) =>
  makeProduct(code, 'unas', false),
);
// Fragancias: 2 productos. Identificadores proporcionados: FRAGANCIAS HOMBRE, FRAGANCIAS MUJER.
const fraganciasProducts: readonly ProductItem[] = [
  makeProduct('FRAGANCIAS HOMBRE', 'fragancias', false),
  makeProduct('FRAGANCIAS MUJER', 'fragancias', false),
];

// Utensilios y accesorios: 7 productos con fotografía real integrada (segunda etapa). Códigos extraídos del nombre de archivo.
const utensiliosCodes = [
  'JAM332-1',
  'JAM332-2',
  'JAM332-3',
  'JAM3124-1',
  'R993-S',
  'R993-S1',
  'R993-S2',
] as const;

const utensiliosProducts: readonly ProductItem[] = utensiliosCodes.map((code) =>
  makeProduct(code, 'utensilios-accesorios', false),
);

// Catálogo inicial: 67 registros (54 maquillaje + 1 cuidado de la piel + 3 uñas + 2 fragancias + 7 utensilios y accesorios con imagen real). Centralizado para facilitar reemplazo por inventario definitivo.
export const PRODUCTS: readonly ProductItem[] = [
  ...maquillajeProducts,
  ...cuidadoPielProducts,
  ...unasProducts,
  ...fraganciasProducts,
  ...utensiliosProducts,
];

export function getCategoryCount(categoryId: ProductCategoryId): number {
  return PRODUCTS.filter((p) => p.categoryId === categoryId).length;
}

export function isProductCategoryId(value: string | null): value is ProductCategoryId {
  return PRODUCT_CATEGORIES.some((c) => c.id === value);
}




