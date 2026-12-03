import { useState } from 'react';
import { ProductSchematicPlate } from './EngineeringPlates';
import { getProductImage } from '../data/productImages';
import { PRODUCT_CATEGORIES } from '../data/companyData';

type ProductImageProps = {
  categoryId: string;
  slug: string;
  name: string;
  imageUrl?: string;
  width?: number;
  eager?: boolean;
  className?: string;
};

export function ProductImage({ categoryId, slug, name, imageUrl, width = 900, eager = false, className = '' }: ProductImageProps) {
  const [failed, setFailed] = useState(false);
  const categoryImage = PRODUCT_CATEGORIES.find((category) => category.id === categoryId)?.image;
  const resolvedUrl = imageUrl ?? categoryImage?.url ?? getProductImage(categoryId, slug, width);

  // If the photo can't load, fall back to the old schematic so the card is never empty.
  if (failed) return <ProductSchematicPlate categoryId={categoryId} className={className} />;

  return (
    <img
      src={resolvedUrl}
      alt={name}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`aspect-[4/3] w-full object-contain ${className}`}
    />
  );
}