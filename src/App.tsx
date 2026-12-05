import { useMemo, useState } from 'react';
import { ArtistStrip } from './components/ArtistStrip';
import { CartDrawer } from './components/CartDrawer';
import { CollectionAccordion } from './components/CollectionAccordion';
import { CollectionModal } from './components/CollectionModal';
import { Footer, type FooterInfoTab } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { InfoModal, type InfoModalTopic } from './components/InfoModal';
import { ProductModal } from './components/ProductModal';
import { SearchDialog } from './components/SearchDialog';
import { SpotlightSection } from './components/SpotlightSection';
import { COLLECTION_SECTIONS, PRODUCTS, getProductsByCollection } from './data/catalog';
import { useCart } from './hooks/useCart';
import type { ArtistBrand, Product } from './types/store';

export function App() {
  const {
    items,
    totalCount,
    subtotalIdr,
    toastMessage,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);
  const [activeCollection, setActiveCollection] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const collectionModalProducts = useMemo(() => {
    if (!activeCollection) return [];
    if (activeCollection.id === 'music-all') {
      return PRODUCTS.filter((p) =>
        ['Vinyl', 'CD', 'Cassette', 'Boxset'].includes(p.category)
      );
    }
    if (activeCollection.id === 'merch-all') {
      return PRODUCTS.filter((p) => ['Merch', 'Accessories'].includes(p.category));
    }
    return getProductsByCollection(activeCollection.id);
  }, [activeCollection]);

  const handleOpenCollection = (id: string, title: string) => {
    setActiveCollection({ id, title });
  };

  const handleSelectArtist = (brand: ArtistBrand) => {
    setActiveCollection({
      id: brand.id,
      title: `${brand.name} — ${brand.tagline}`,
    });
  };

  const handleScrollToArtists = () => {
    const el = document.getElementById('artists');
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'auto'
          : 'smooth',
      });
    }
  };

  return (
    <div className="store-shell">
      <Header
        cartCount={totalCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={() => setInfoTopic('account')}
        onSelectCollection={handleOpenCollection}
        onScrollToArtists={handleScrollToArtists}
      />

      <main>
        <HeroCarousel
          onShopCollection={handleOpenCollection}
          onQuickViewProduct={(product) => setQuickViewProduct(product)}
        />

        <ArtistStrip onSelectArtist={handleSelectArtist} />

        <div className="collections-stack">
          {COLLECTION_SECTIONS.map((collection) => (
            <CollectionAccordion
              key={collection.id}
              collection={collection}
              onAddToCart={(product) => addItem(product)}
              onQuickView={(product) => setQuickViewProduct(product)}
              onViewAll={handleOpenCollection}
            />
          ))}
        </div>

        <SpotlightSection
          onAddToCart={(product) => addItem(product)}
          onQuickView={(product) => setQuickViewProduct(product)}
          onOpenOliviaCollection={() =>
            handleOpenCollection('olivia-rodrigo', 'Shop: Olivia Rodrigo')
          }
        />
      </main>

      <Footer onOpenInfo={(tab: FooterInfoTab) => setInfoTopic(tab)} />

      <CartDrawer
        open={cartOpen}
        items={items}
        subtotalIdr={subtotalIdr}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onAddToCart={(product) => addItem(product)}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, size) => addItem(product, size)}
      />

      <CollectionModal
        open={Boolean(activeCollection)}
        title={activeCollection?.title ?? ''}
        products={collectionModalProducts}
        onClose={() => setActiveCollection(null)}
        onAddToCart={(product) => addItem(product)}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />

      {toastMessage && (
        <div className="store-toast" role="status" aria-live="polite">
          <span>{toastMessage}</span>
          <button type="button" onClick={() => setCartOpen(true)}>
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
