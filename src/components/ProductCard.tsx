import type { Product } from '../types';
import { formatPrice } from '../lib/formatPrice';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <button
      className="product-card"
      type="button"
      onClick={() => onSelect(product)}
      aria-haspopup="dialog"
    >
      <div className="product-card__image-wrap">
        <ProductImage src={product.image} alt={product.title} />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__price">{formatPrice(product.price)}</p>
      </div>
    </button>
  );
}
