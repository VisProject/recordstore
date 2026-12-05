import type { Product } from '../types/store';
import { formatIdr } from '../utils/currency';
import { ProductArtwork } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  onQuickView: (product: Product) => void;
  alwaysShowAdd?: boolean;
  highlightAdd?: boolean;
}

export function ProductCard({
  product,
  onAdd,
  onQuickView,
  alwaysShowAdd = false,
  highlightAdd = false,
}: ProductCardProps) {
  return (
    <article className={`product-card ${alwaysShowAdd ? 'always-show-add' : ''} ${highlightAdd ? 'is-featured-add' : ''}`}>
      <div className="product-media-wrap">
        <button
          type="button"
          className="product-media-btn"
          aria-label={`View details for ${product.title}`}
          onClick={() => onQuickView(product)}
        >
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <ProductArtwork variant={product.artwork} className="product-svg" />
        </button>

        <button
          type="button"
          className="product-add-bar"
          onClick={() => onAdd(product)}
        >
          ADD
        </button>
      </div>

      <div className="product-meta">
        <p className="product-artist">{product.artist}</p>
        <h3 className="product-title">
          <button
            type="button"
            className="product-title-btn"
            onClick={() => onQuickView(product)}
          >
            {product.title}
          </button>
        </h3>
        <p className="product-price">{formatIdr(product.priceIdr)}</p>
      </div>
    </article>
  );
}
