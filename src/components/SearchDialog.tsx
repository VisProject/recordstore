import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import type { Product } from '../types/store';
import { formatIdr } from '../utils/currency';
import { ProductArtwork } from './ProductArtwork';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function SearchDialog({
  open,
  onClose,
  onAddToCart,
  onQuickView,
}: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 8);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.artist.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.formatLabel.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      className="center-modal search-modal"
      aria-labelledby="search-modal-title"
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
          <h2 id="search-modal-title" className="modal-title">
            Search Universal Music Indonesia Store
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <search>
          <div className="search-input-wrap">
            <Search size={18} aria-hidden="true" />
            <label htmlFor="store-search-input" className="visually-hidden">
              Search artists, vinyl, CDs, or merchandise
            </label>
            <input
              ref={inputRef}
              id="store-search-input"
              type="search"
              placeholder="Search Ado, Guns N' Roses, Olivia Rodrigo, Vinyl, Boxset..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </search>

        <div className="search-results-list">
          {results.length === 0 ? (
            <p className="empty-search-msg">
              No releases or merchandise matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((product) => (
              <div key={product.id} className="search-result-row">
                <button
                  type="button"
                  className="search-result-main"
                  onClick={() => {
                    onClose();
                    onQuickView(product);
                  }}
                >
                  <span className="search-result-thumb">
                    <ProductArtwork variant={product.artwork} className="search-thumb-svg" />
                  </span>
                  <span className="search-result-meta">
                    <small>{product.artist} · {product.category}</small>
                    <strong>{product.title}</strong>
                    <span>{formatIdr(product.priceIdr)}</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="outline-mini-btn"
                  onClick={() => onAddToCart(product)}
                >
                  ADD
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
