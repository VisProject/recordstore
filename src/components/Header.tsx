import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingCart, User, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onSelectCollection: (collectionId: string, title: string) => void;
  onScrollToArtists: () => void;
}

export function Header({
  cartCount,
  onOpenSearch,
  onOpenCart,
  onOpenAccount,
  onSelectCollection,
  onScrollToArtists,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Whats New', action: () => onSelectCollection('new-arrivals', 'New Arrivals') },
    { label: 'Music', action: () => onSelectCollection('music-all', 'Music — Vinyl, CDs & Cassettes') },
    { label: 'Merch', action: () => onSelectCollection('merch-all', 'Official Artist Merchandise') },
    { label: 'Artists', action: onScrollToArtists },
    {
      label: 'JKT48 Official Merchandise',
      action: () => onSelectCollection('jkt48-official', 'JKT48 Official Merchandise'),
    },
  ];

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header-inner">
        <div className="site-header-left">
          <a
            href="#top"
            className="brand-lockup"
            aria-label="Neko Records home"
          >
            <img className="brand-logo" src="/neko-records-logo.png" alt="" />
          </a>

          <nav className="primary-nav" aria-label="Main navigation">
            <ul>
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    className="nav-link-btn"
                    onClick={item.action}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-header-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Search store"
            onClick={onOpenSearch}
          >
            <Search size={19} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Account"
            onClick={onOpenAccount}
          >
            <User size={19} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn cart-btn"
            aria-label={`Shopping cart with ${cartCount} items`}
            onClick={onOpenCart}
          >
            <ShoppingCart size={19} strokeWidth={1.75} aria-hidden="true" />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button
            type="button"
            className="icon-btn mobile-menu-trigger"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="mobile-nav-drawer" aria-label="Mobile navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className="mobile-nav-link"
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
