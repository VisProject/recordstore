import { ARTIST_BRANDS } from '../data/catalog';
import type { ArtistBrand } from '../types/store';

interface ArtistStripProps {
  onSelectArtist: (artist: ArtistBrand) => void;
}

function ArtistLogo({ brand }: { brand: ArtistBrand }) {
  switch (brand.displayStyle) {
    case 'keisya':
      return <span className="artist-wordmark artist-script">Keisya</span>;
    case 'lyodra':
      return <span className="artist-wordmark artist-lyodra">LYODRA</span>;
    case 'marion':
      return <span className="artist-wordmark artist-marion">MARION</span>;
    case 'reality':
      return (
        <span className="artist-wordmark artist-reality">
          Reality<strong>Club</strong>
        </span>
      );
    case 'tiara':
      return (
        <span className="artist-wordmark artist-tiara">
          TIARA<small>andini</small>
        </span>
      );
    case 'ziva':
      return <span className="artist-wordmark artist-ziva">ZIVA</span>;
  }
}

export function ArtistStrip({ onSelectArtist }: ArtistStripProps) {
  return (
    <section id="artists" className="artist-strip" aria-label="Featured Universal Music Indonesia Artists">
      <div className="artist-strip-inner">
        {ARTIST_BRANDS.map((brand) => (
          <button
            key={brand.id}
            type="button"
            className="artist-logo-btn"
            aria-label={`Shop ${brand.name} — ${brand.tagline}`}
            onClick={() => onSelectArtist(brand)}
          >
            <ArtistLogo brand={brand} />
          </button>
        ))}
      </div>
    </section>
  );
}
