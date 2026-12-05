import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../types/store';
import { formatIdr } from '../utils/currency';
import { ProductArtwork } from './ProductArtwork';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedSize?: string) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      setSelectedSize(product.sizes?.[1] ?? product.sizes?.[0]);
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="center-modal" />;
  }

  return (
    <dialog
      ref={dialogRef}
      className="center-modal product-detail-modal"
      aria-labelledby="product-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-card product-modal-grid">
        <button
          type="button"
          className="modal-close-btn modal-floating-close"
          aria-label="Close product details"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="product-modal-stage">
          <ProductArtwork variant={product.artwork} className="product-modal-svg" />
        </div>

        <div className="product-modal-info">
          <p className="product-modal-artist">{product.artist}</p>
          <h2 id="product-modal-title" className="product-modal-title">
            {product.title}
          </h2>
          <p className="product-modal-format">{product.formatLabel}</p>
          <p className="product-modal-price">{formatIdr(product.priceIdr)}</p>
          <p className="product-modal-desc">{product.description}</p>

          {product.sizes && (
            <div className="size-selector-group">
              <span className="size-label">Select Size</span>
              <div className="size-options" role="group" aria-label="Apparel sizes">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`size-pill ${selectedSize === size ? 'is-selected' : ''}`}
                    aria-pressed={selectedSize === size}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="product-modal-actions">
            <button
              type="button"
              className="primary-solid-btn full-width"
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
            >
              ADD TO CART — {formatIdr(product.priceIdr)}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
