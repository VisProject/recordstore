import { useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { getProductById } from '../data/catalog';
import type { CollectionSectionData, Product } from '../types/store';
import { ProductCard } from './ProductCard';

interface CollectionAccordionProps {
  collection: CollectionSectionData;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onViewAll: (collectionId: string, title: string) => void;
}

export function CollectionAccordion({
  collection,
  onAddToCart,
  onQuickView,
  onViewAll,
}: CollectionAccordionProps) {
  const [isOpen, setIsOpen] = useState(Boolean(collection.defaultOpen));
  const trackRef = useRef<HTMLDivElement>(null);

  const products = collection.productIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p));

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const stepWidth = firstCard ? firstCard.getBoundingClientRect().width + 20 : 300;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction === -1 && track.scrollLeft <= 4) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else if (direction === 1 && track.scrollLeft >= maxScroll - 4) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: direction * stepWidth * 2, behavior: 'smooth' });
    }
  };

  return (
    <section className="collection-accordion" aria-label={collection.title}>
      {collection.showViewAll && isOpen && (
        <button
          type="button"
          className="view-all-btn"
          onClick={() => onViewAll(collection.id, collection.title)}
        >
          VIEW ALL
        </button>
      )}

      <details
        open={collection.defaultOpen}
        onToggle={(event) => {
          setIsOpen((event.currentTarget as HTMLDetailsElement).open);
        }}
      >
        <summary className="collection-summary">
          <span className="collection-title">{collection.title}</span>
          <span className="collection-chevron" aria-hidden="true">
            <ChevronDown size={18} strokeWidth={1.6} />
          </span>
        </summary>

        <div className="collection-body">
          <div className="collection-carousel-wrap">
            <button
              type="button"
              className="carousel-edge-btn prev"
              aria-label={`Previous products in ${collection.title}`}
              onClick={() => scrollTrack(-1)}
            >
              <ChevronLeft size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>

            <div
              ref={trackRef}
              className="collection-track"
              tabIndex={0}
              role="region"
              aria-label={`${collection.title} products`}
            >
              {products.map((product, index) => (
                <div key={product.id} className="collection-slide">
                  <ProductCard
                    product={product}
                    onAdd={onAddToCart}
                    onQuickView={onQuickView}
                    highlightAdd={collection.id === 'gnr-complete' && index === 2}
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              className="carousel-edge-btn next"
              aria-label={`Next products in ${collection.title}`}
              onClick={() => scrollTrack(1)}
            >
              <ChevronRight size={16} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </details>
    </section>
  );
}
