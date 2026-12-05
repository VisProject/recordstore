import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, getProductById } from '../data/catalog';
import type { Product } from '../types/store';
import { ProductArtwork } from './ProductArtwork';

interface HeroCarouselProps {
  onShopCollection: (collectionId: string, title: string) => void;
  onQuickViewProduct: (product: Product) => void;
}

export function HeroCarousel({ onShopCollection, onQuickViewProduct }: HeroCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [liveStatus, setLiveStatus] = useState('');

  const scrollToSlide = (index: number, announce = true) => {
    const track = trackRef.current;
    if (!track) return;
    const total = HERO_SLIDES.length;
    const targetIndex = ((index % total) + total) % total;
    const targetSlide = track.children[targetIndex] as HTMLElement | undefined;
    if (!targetSlide) return;

    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
    setActiveIndex(targetIndex);
    if (announce) {
      setLiveStatus(`Slide ${targetIndex + 1} of ${total}: ${HERO_SLIDES[targetIndex].headline}`);
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const width = track.clientWidth || 1;
        const nearest = Math.round(track.scrollLeft / width);
        if (nearest >= 0 && nearest < HERO_SLIDES.length && nearest !== activeIndex) {
          setActiveIndex(nearest);
        }
      });
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [activeIndex]);

  return (
    <section
      id="top"
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Featured Store Campaigns"
    >
      <div className="hero-controls" aria-label="Hero slide controls">
        <button
          type="button"
          className="circle-nav-btn"
          aria-label="Previous slide"
          onClick={() => scrollToSlide(activeIndex - 1)}
        >
          <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="circle-nav-btn"
          aria-label="Next slide"
          onClick={() => scrollToSlide(activeIndex + 1)}
        >
          <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={trackRef}
        className="hero-track"
        tabIndex={0}
        role="group"
        aria-label="Hero campaign slides"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const featuredProducts = slide.featuredProductIds
            .map((id) => getProductById(id))
            .filter((p): p is Product => Boolean(p));
          const isDarkBg = slide.brandStyle !== 'olivia';

          return (
            <div
              key={slide.id}
              className="hero-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${HERO_SLIDES.length}`}
              style={{ background: slide.backgroundStyle, color: slide.textColor }}
            >
              <div className="hero-noise-overlay" aria-hidden="true" />

              <div className="hero-slide-inner">
                <div className="hero-top-row">
                  <div className={`hero-brand-mark hero-brand-${slide.brandStyle}`}>
                    {slide.brandStyle === 'ado' ? (
                      <span className="ado-wordmark">
                        <span className="ado-rose" aria-hidden="true">✿</span>Ado
                      </span>
                    ) : (
                      <span className="hero-display-brand">{slide.brandTitle}</span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`hero-shop-cta ${isDarkBg ? 'on-teal' : 'on-light'}`}
                    onClick={() => onShopCollection(slide.collectionId, slide.headline)}
                  >
                    {slide.ctaLabel}
                  </button>
                </div>

                <div className="hero-merch-stage">
                  {featuredProducts.map((product, pIdx) => (
                    <button
                      key={product.id}
                      type="button"
                      className={`hero-merch-item ${pIdx === 1 ? 'is-centerpiece' : ''}`}
                      aria-label={`View ${product.title}`}
                      onClick={() => onQuickViewProduct(product)}
                    >
                      <ProductArtwork variant={product.artwork} className="hero-merch-svg" />
                    </button>
                  ))}
                </div>

                <div className="hero-caption-wrap">
                  {idx === 0 ? (
                    <h1 className="hero-headline">{slide.headline}</h1>
                  ) : (
                    <h2 className="hero-headline">{slide.headline}</h2>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {liveStatus}
      </p>

      <nav className="hero-markers" aria-label="Choose a hero campaign">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            className="hero-marker-dot"
            aria-label={`Go to slide ${idx + 1}: ${slide.brandTitle}`}
            aria-current={activeIndex === idx ? 'true' : undefined}
            onClick={() => scrollToSlide(idx)}
          />
        ))}
      </nav>
    </section>
  );
}
