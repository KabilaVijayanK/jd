import { PRODUCT_CATEGORIES } from './companyData';

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export type Category = (typeof PRODUCT_CATEGORIES)[number];
export type CategoryItem = Category['items'][number];

export type FlatProduct = CategoryItem & {
  slug: string;
  category: Category;
};

export const SIZE_ORDER: Record<string, number> = {
  'aluminium-flanges-housings-hubs': 0,
  'switchgear-mechanism-parts': 1,
  'sheet-metal-components': 2,
  'shafts-clevis-pins-bushes': 3,
  'copper-brass-aluminium-electrical-components': 4,
  'precision-turned-components': 5,
};

export const ALL_PRODUCTS: FlatProduct[] = PRODUCT_CATEGORIES
  .slice()
  .sort((a, b) => (SIZE_ORDER[a.id] ?? 99) - (SIZE_ORDER[b.id] ?? 99))
  .flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      slug: slugify(item.name),
      category,
    }))
  );

export const productPath = (p: FlatProduct) => `/products/${p.category.id}/${p.slug}/`;

export const findProduct = (categoryId?: string, slug?: string) =>
  ALL_PRODUCTS.find((p) => p.category.id === categoryId && p.slug === slug);