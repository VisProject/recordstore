import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface CollectionModalProps {
  open: boolean;
  title: string;
  products: Product[];
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function CollectionModal({
  open,
  title,
  products,
  onClose,
  onAddToCart,
  onQuickView,
}: CollectionModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="center-modal collection-modal"
      aria-labelledby="collection-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 id="collection-modal-title" className="modal-title">
              {title}
            </h2>
            <p className="modal-subtitle">{products.length} official releases &amp; merchandise</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close collection view"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="collection-modal-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAddToCart}
              onQuickView={(p) => {
                onClose();
                onQuickView(p);
              }}
              alwaysShowAdd
            />
          ))}
        </div>
      </div>
    </dialog>
  );
}
