export type ProductCategory = 'Music' | 'Merch' | 'Vinyl' | 'CD' | 'Cassette' | 'Boxset' | 'Accessories';

export type ArtworkVariant =
  | 'ado-tee'
  | 'ado-keychain'
  | 'ado-holocard'
  | 'gnr-appetite-lp'
  | 'gnr-appetite-cd'
  | 'gnr-greatest-lp'
  | 'gnr-illusion1-cd'
  | 'gnr-illusion2-lp'
  | 'gnr-7inch'
  | 'olivia-black-lp'
  | 'olivia-pink-7inch'
  | 'olivia-cassette'
  | 'olivia-blue-tee'
  | 'olivia-hat'
  | 'olivia-tote'
  | 'olivia-raglan'
  | 'reality-vinyl'
  | 'lyodra-boxset'
  | 'tiara-boxset'
  | 'ziva-boxset'
  | 'keisya-cd'
  | 'marion-lp'
  | 'jkt48-lightstick';

export interface Product {
  id: string;
  artist: string;
  title: string;
  priceIdr: number;
  category: ProductCategory;
  formatLabel: string;
  artwork: ArtworkVariant;
  accentColor: string;
  description: string;
  sizes?: string[];
  badge?: string;
  collections: string[];
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export interface HeroSlide {
  id: string;
  brandTitle: string;
  brandStyle: 'ado' | 'gnr' | 'olivia';
  ctaLabel: string;
  headline: string;
  sublabel?: string;
  backgroundStyle: string;
  textColor: string;
  collectionId: string;
  featuredProductIds: string[];
}

export interface CollectionSectionData {
  id: string;
  title: string;
  defaultOpen?: boolean;
  showViewAll?: boolean;
  productIds: string[];
}

export interface ArtistBrand {
  id: string;
  name: string;
  displayStyle: 'keisya' | 'lyodra' | 'marion' | 'reality' | 'tiara' | 'ziva';
  tagline: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}
