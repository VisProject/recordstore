import { useState } from 'react';
import { SPOTLIGHT_PRODUCT_IDS, getProductById } from '../data/catalog';
import type { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';
import { ProductCard } from './ProductCard';

interface SpotlightSectionProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onOpenOliviaCollection: () => void;
}

export function SpotlightSection({
  onAddToCart,
  onQuickView,
  onOpenOliviaCollection,
}: SpotlightSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const spotlightProducts = SPOTLIGHT_PRODUCT_IDS.map((id) => getProductById(id)).filter(
    (p): p is Product => Boolean(p)
  );
  const currentProduct = spotlightProducts[selectedIndex] ?? spotlightProducts[0];

  return (
    <section className="spotlight-section" aria-labelledby="spotlight-heading">
      <div className="spotlight-inner">
        <div className="spotlight-header-grid">
          <h2 id="spotlight-heading" className="spotlight-title">
            you seem pretty sad
            <br />
            for a girl so in love
          </h2>
          <p className="spotlight-copy">
            Olivia Rodrigo&apos;s highly anticipated third studio album,{' '}
            <em>you seem pretty sad for a girl so in love</em>, arrives June 19, 2026. Pressed on
            audiophile black vinyl, translucent pink 7&quot; singles, cassettes, and limited capsule
            merchandise — pre-order exclusively at Universal Music Store Indonesia.
          </p>
        </div>

        <div className="spotlight-main-grid">
          <div className="spotlight-showcase-card">
            <button
              type="button"
              className="spotlight-visual-btn"
              onClick={onOpenOliviaCollection}
              aria-label="Explore full Olivia Rodrigo album capsule"
            >
              <div className="spotlight-editorial-art">
                <div className="spotlight-art-badge">ALBUM PRE-ORDER · JUNE 19, 2026</div>
                <div className="spotlight-art-center">
                  <ProductArtwork
                    variant={currentProduct.artwork}
                    className="spotlight-hero-svg"
                  />
                </div>
                <div className="spotlight-art-footer">
                  <span className="spotlight-art-artist">OLIVIA RODRIGO</span>
                  <span className="spotlight-art-caption">
                    Shop Vinyl, Cassette &amp; Capsule Apparel →
                  </span>
                </div>
              </div>
            </button>
          </div>

          <div className="spotlight-product-column">
            <div className="spotlight-product-frame">
              <ProductCard
                product={currentProduct}
                onAdd={onAddToCart}
                onQuickView={onQuickView}
                alwaysShowAdd
              />
            </div>

            <nav className="spotlight-pager" aria-label="Choose spotlight item">
              {spotlightProducts.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`spotlight-page-btn ${idx === selectedIndex ? 'is-active' : ''}`}
                  aria-label={`Spotlight item ${idx + 1}: ${item.title}`}
                  aria-current={idx === selectedIndex ? 'true' : undefined}
                  onClick={() => setSelectedIndex(idx)}
                >
                  {idx + 1}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
