import type { ArtistBrand, CollectionSectionData, HeroSlide, Product } from '../types/store';

export const PRODUCTS: Product[] = [
  // Ado Jakarta Exclusive 5th Anniversary Pop-Up
  {
    id: 'ado-jakarta-keychain',
    artist: 'Ado',
    title: 'Ado Jakarta Exclusive Keychain',
    priceIdr: 245000,
    category: 'Accessories',
    formatLabel: 'Acrylic Keychain · Jakarta 2026',
    artwork: 'ado-keychain',
    accentColor: '#0e6d94',
    description:
      'Limited-edition Ado 5th Anniversary Pop-Up acrylic keychain featuring the Jakarta-exclusive "Seru kan? JAKARTA 2026" front illustration and brushed silver Ado emblem reverse.',
    badge: 'Jakarta Exclusive',
    collections: ['ado-jakarta', 'new-arrivals'],
    isNewArrival: true,
    isFeatured: true,
  },
  {
    id: 'ado-jakarta-tee',
    artist: 'Ado',
    title: 'Ado Jakarta Exclusive Typography SS Tee',
    priceIdr: 735000,
    category: 'Merch',
    formatLabel: '100% Heavyweight Cotton Tee',
    artwork: 'ado-tee',
    accentColor: '#136b43',
    description:
      'Official Ado 5th Anniversary Pop-Up short-sleeve black tee with Jakarta-exclusive emerald graffiti "Ado 5th" back/front typography and embroidered blue rose crest.',
    sizes: ['S', 'M', 'L', 'XL'],
    badge: 'Pop-Up Exclusive',
    collections: ['ado-jakarta', 'new-arrivals'],
    isNewArrival: true,
    isFeatured: true,
  },
  {
    id: 'ado-jakarta-holocard',
    artist: 'Ado',
    title: 'Ado Jakarta Exclusive Holographic Card',
    priceIdr: 225000,
    category: 'Accessories',
    formatLabel: 'Collector Foil Card',
    artwork: 'ado-holocard',
    accentColor: '#1a5a3a',
    description:
      'Collectible holographic trading card in the Jakarta-exclusive emerald motif with rainbow prismatic foil border and protective sleeve.',
    badge: 'Limited Stock',
    collections: ['ado-jakarta', 'new-arrivals'],
    isNewArrival: true,
  },

  // Guns N' Roses: The Complete Collection
  {
    id: 'gnr-appetite-lp',
    artist: "Guns N' Roses",
    title: "Guns N' Roses - Appetite For Destruction LP",
    priceIdr: 815000,
    category: 'Vinyl',
    formatLabel: '180g Heavyweight Vinyl LP',
    artwork: 'gnr-appetite-lp',
    accentColor: '#8b1e1e',
    description:
      'The iconic 1987 debut album featuring "Welcome to the Jungle", "Sweet Child o\' Mine", and "Paradise City", pressed on 180g audiophile black vinyl.',
    collections: ['gnr-complete'],
  },
  {
    id: 'gnr-appetite-cd',
    artist: "Guns N' Roses",
    title: "Guns N' Roses - Appetite For Destruction CD",
    priceIdr: 180000,
    category: 'CD',
    formatLabel: 'Standard Jewel Case CD',
    artwork: 'gnr-appetite-cd',
    accentColor: '#6f1d1b',
    description:
      'Remastered studio CD edition of Guns N\' Roses\' landmark debut album with original cross-and-skulls booklet artwork.',
    collections: ['gnr-complete'],
  },
  {
    id: 'gnr-greatest-hits-2lp',
    artist: "Guns N' Roses",
    title: "Guns N' Roses - Greatest Hits 2LP",
    priceIdr: 1050000,
    category: 'Vinyl',
    formatLabel: '2xLP Gatefold Vinyl',
    artwork: 'gnr-greatest-lp',
    accentColor: '#262626',
    description:
      'Essential 14-track career-spanning anthology pressed across two 180-gram LPs in a deluxe gatefold jacket.',
    badge: 'Best Seller',
    collections: ['gnr-complete'],
  },
  {
    id: 'gnr-use-your-illusion-1-cd',
    artist: "Guns N' Roses",
    title: "Guns N' Roses - Use Your Illusion I CD",
    priceIdr: 180000,
    category: 'CD',
    formatLabel: 'Remastered Studio CD',
    artwork: 'gnr-illusion1-cd',
    accentColor: '#c97a16',
    description:
      '1991 multi-platinum classic featuring "November Rain" and "Don\'t Cry", officially distributed by Universal Music Indonesia.',
    collections: ['gnr-complete'],
  },
  {
    id: 'gnr-use-your-illusion-2-lp',
    artist: "Guns N' Roses",
    title: "Guns N' Roses - Use Your Illusion II Vinyl",
    priceIdr: 815000,
    category: 'Vinyl',
    formatLabel: '2xLP 180g Vinyl',
    artwork: 'gnr-illusion2-lp',
    accentColor: '#1d4ed8',
    description:
      'Companion masterpiece featuring "Civil War", "Knockin\' on Heaven\'s Door", and "Estranged" on heavyweight vinyl.',
    collections: ['gnr-complete'],
  },
  {
    id: 'gnr-nothin-atlas-7inch',
    artist: "Guns N' Roses",
    title: 'Guns N\' Roses - Nothin\'/Atlas V7 (7" Vinyl)',
    priceIdr: 378000,
    category: 'Vinyl',
    formatLabel: '7" Collector Single Vinyl',
    artwork: 'gnr-7inch',
    accentColor: '#991b1b',
    description:
      'Limited pressing 7-inch vinyl single featuring exclusive B-side artwork and custom center label.',
    collections: ['gnr-complete'],
  },

  // Olivia Rodrigo: you seem pretty sad for a girl so in love
  {
    id: 'olivia-spark-black-vinyl',
    artist: 'Olivia Rodrigo',
    title: "you seem pretty sad for a girl so in love - 'spark in the dark' black vinyl",
    priceIdr: 750000,
    category: 'Vinyl',
    formatLabel: '1LP Gatefold Black Vinyl',
    artwork: 'olivia-black-lp',
    accentColor: '#5c7285',
    description:
      "Olivia Rodrigo's highly anticipated third studio album pressed on 'spark in the dark' audiophile black vinyl with lyric insert and poster.",
    badge: 'Pre-Order',
    collections: ['olivia-rodrigo', 'olivia-spotlight'],
  },
  {
    id: 'olivia-stupid-song-pink-vinyl',
    artist: 'Olivia Rodrigo',
    title: "stupid song - 'hand on my heart' translucent pink 7\" vinyl",
    priceIdr: 400000,
    category: 'Vinyl',
    formatLabel: '7" Translucent Pink Vinyl',
    artwork: 'olivia-pink-7inch',
    accentColor: '#be4b78',
    description:
      'Lead single "stupid song" pressed on collectible translucent rose-pink 7-inch vinyl with die-cut sleeve.',
    collections: ['olivia-rodrigo', 'olivia-spotlight'],
  },
  {
    id: 'olivia-stupid-song-cassette',
    artist: 'Olivia Rodrigo',
    title: 'Olivia Rodrigo - stupid song cassette',
    priceIdr: 350000,
    category: 'Cassette',
    formatLabel: 'Limited Cassette Tape',
    artwork: 'olivia-cassette',
    accentColor: '#6f7f91',
    description:
      'Collectible translucent slate-blue cassette single featuring J-card photography from the album sessions.',
    collections: ['olivia-rodrigo', 'olivia-spotlight'],
  },
  {
    id: 'olivia-lace-blue-tee',
    artist: 'Olivia Rodrigo',
    title: 'lace album cover oversized blue t-shirt',
    priceIdr: 800000,
    category: 'Merch',
    formatLabel: 'Oversized Washed Tee',
    artwork: 'olivia-blue-tee',
    accentColor: '#4e6c88',
    description:
      'Powder-blue oversized jersey tee featuring vintage lace-framed album artwork print on front and tour-style back typography.',
    sizes: ['S', 'M', 'L', 'XL'],
    collections: ['olivia-rodrigo', 'olivia-spotlight'],
  },
  {
    id: 'olivia-charm-tote-set',
    artist: 'Olivia Rodrigo',
    title: "you seem pretty sad for a girl so in love charm tote (collector's set)",
    priceIdr: 1200000,
    category: 'Merch',
    formatLabel: 'Collector Tote + CD + Charms',
    artwork: 'olivia-tote',
    accentColor: '#506475',
    description:
      'Deluxe collector set bundling the embroidered canvas tote, custom silver-tone enamel charm set, and standard edition CD.',
    badge: 'Collector Set',
    collections: ['olivia-rodrigo', 'olivia-spotlight'],
  },
  {
    id: 'olivia-girl-in-love-hat',
    artist: 'Olivia Rodrigo',
    title: 'girl in love embroidered hat',
    priceIdr: 599000,
    category: 'Merch',
    formatLabel: 'Washed Cotton Dad Cap',
    artwork: 'olivia-hat',
    accentColor: '#6c7c8d',
    description:
      'Soft brushed cotton slate-blue cap with tonal chain-stitched "girl in love" front embroidery and adjustable strap.',
    collections: ['olivia-rodrigo'],
  },

  // Indonesian Roster & New Arrivals
  {
    id: 'reality-club-vinyl',
    artist: 'Reality Club',
    title: "Reality Club - 'Never Get Better' Anniversary Vinyl",
    priceIdr: 680000,
    category: 'Vinyl',
    formatLabel: 'Limited Anniversary 1LP',
    artwork: 'reality-vinyl',
    accentColor: '#1f2937',
    description:
      'Special anniversary vinyl pressing of Reality Club\'s beloved debut album with remastered audio and archival liner notes.',
    badge: 'New Arrival',
    collections: ['new-arrivals', 'artist-reality'],
    isNewArrival: true,
  },
  {
    id: 'lyodra-melangkah-boxset',
    artist: 'Lyodra',
    title: 'Lyodra - Melangkah Exclusive Signed Boxset',
    priceIdr: 499000,
    category: 'Boxset',
    formatLabel: 'Signed CD + Photobook + Postcards',
    artwork: 'lyodra-boxset',
    accentColor: '#7c3aed',
    description:
      'Official Universal Music Indonesia collector boxset containing a hand-signed Melangkah CD, 36-page photobook, and lyric cards.',
    badge: 'Signed Edition',
    collections: ['new-arrivals', 'artist-lyodra'],
    isNewArrival: true,
  },
  {
    id: 'tiara-arti-boxset',
    artist: 'Tiara Andini',
    title: 'Tiara Andini - ArTi Semestinya Cinta Exclusive Boxset',
    priceIdr: 499000,
    category: 'Boxset',
    formatLabel: 'Collector Boxset + Signed Card',
    artwork: 'tiara-boxset',
    accentColor: '#db2777',
    description:
      'Special edition boxset celebrating ArTi Semestinya Cinta with exclusive photocard set and commemorative packaging.',
    collections: ['new-arrivals', 'artist-tiara'],
    isNewArrival: true,
  },
  {
    id: 'ziva-magnolya-boxset',
    artist: 'Ziva Magnolya',
    title: 'Ziva - Magnolya Exclusive Signed Boxset',
    priceIdr: 499000,
    category: 'Boxset',
    formatLabel: 'Signed Boxset Edition',
    artwork: 'ziva-boxset',
    accentColor: '#0f766e',
    description:
      'Deluxe physical release from Ziva Magnolya with signed sleeve, sticker pack, and studio lyric zine.',
    collections: ['new-arrivals', 'artist-ziva'],
    isNewArrival: true,
  },
  {
    id: 'keisya-levronka-cd',
    artist: 'Keisya Levronka',
    title: 'Keisya Levronka - Levronka Deluxe CD + Photobook',
    priceIdr: 249000,
    category: 'CD',
    formatLabel: 'Deluxe Digipak CD',
    artwork: 'keisya-cd',
    accentColor: '#9f1239',
    description:
      'Debut studio album edition featuring "Tak Ingin Usai" with full lyric photobook.',
    collections: ['new-arrivals', 'artist-keisya'],
    isNewArrival: true,
  },
  {
    id: 'marion-jola-vinyl',
    artist: 'Marion Jola',
    title: 'Marion Jola - Marion Exclusive Ruby Vinyl LP',
    priceIdr: 650000,
    category: 'Vinyl',
    formatLabel: 'Translucent Ruby 1LP',
    artwork: 'marion-lp',
    accentColor: '#9d174d',
    description:
      'Collector ruby-red vinyl edition of Marion Jola\'s hit debut studio album.',
    collections: ['new-arrivals', 'artist-marion'],
    isNewArrival: true,
  },
  {
    id: 'jkt48-official-lightstick',
    artist: 'JKT48',
    title: 'JKT48 Official Merchandise - Concert Penlight & Towel Set',
    priceIdr: 420000,
    category: 'Merch',
    formatLabel: 'Official Stage Merch Bundle',
    artwork: 'jkt48-lightstick',
    accentColor: '#dc2626',
    description:
      'Official theater and concert bundle featuring multi-color LED penlight and woven cheering muffler towel.',
    badge: 'Official Merch',
    collections: ['jkt48-official', 'new-arrivals'],
    isNewArrival: true,
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'ado-jakarta-hero',
    brandTitle: 'Ado',
    brandStyle: 'ado',
    ctaLabel: 'Shop Now',
    headline: 'Jakarta Exclusive 5th Anniversary Pop-Up Merchandise',
    sublabel: 'Limited Run · Universal Music Indonesia',
    backgroundStyle:
      'radial-gradient(circle at 50% 42%, #1386b2 0%, #096991 48%, #044a6b 100%)',
    textColor: '#0b0e11',
    collectionId: 'ado-jakarta',
    featuredProductIds: ['ado-jakarta-keychain', 'ado-jakarta-tee', 'ado-jakarta-holocard'],
  },
  {
    id: 'olivia-rodrigo-hero',
    brandTitle: 'Olivia Rodrigo',
    brandStyle: 'olivia',
    ctaLabel: 'Pre-Order Now',
    headline: 'you seem pretty sad for a girl so in love — Vinyl & Capsule Drop',
    sublabel: 'Arrives June 19, 2026',
    backgroundStyle:
      'radial-gradient(circle at 55% 40%, #dce5ea 0%, #c6d5de 55%, #b1c4d0 100%)',
    textColor: '#1a2026',
    collectionId: 'olivia-rodrigo',
    featuredProductIds: [
      'olivia-spark-black-vinyl',
      'olivia-lace-blue-tee',
      'olivia-stupid-song-pink-vinyl',
    ],
  },
  {
    id: 'gnr-complete-hero',
    brandTitle: "Guns N' Roses",
    brandStyle: 'gnr',
    ctaLabel: 'Explore Collection',
    headline: "Guns N' Roses: The Complete Vinyl & Remastered CD Collection",
    sublabel: '180g Audiophile Pressings',
    backgroundStyle:
      'radial-gradient(circle at 50% 45%, #3b1c1f 0%, #1e1315 58%, #100c0d 100%)',
    textColor: '#f5f2eb',
    collectionId: 'gnr-complete',
    featuredProductIds: [
      'gnr-appetite-lp',
      'gnr-greatest-hits-2lp',
      'gnr-use-your-illusion-2-lp',
    ],
  },
];

export const ARTIST_BRANDS: ArtistBrand[] = [
  {
    id: 'artist-keisya',
    name: 'Keisya Levronka',
    displayStyle: 'keisya',
    tagline: 'Official CD & Photobook Releases',
  },
  {
    id: 'artist-lyodra',
    name: 'Lyodra',
    displayStyle: 'lyodra',
    tagline: 'Melangkah Signed Collector Boxsets',
  },
  {
    id: 'artist-marion',
    name: 'Marion Jola',
    displayStyle: 'marion',
    tagline: 'Limited Vinyl & Singles',
  },
  {
    id: 'artist-reality',
    name: 'Reality Club',
    displayStyle: 'reality',
    tagline: 'Anniversary Vinyl & Tour Merch',
  },
  {
    id: 'artist-tiara',
    name: 'Tiara Andini',
    displayStyle: 'tiara',
    tagline: 'ArTi Semestinya Cinta Editions',
  },
  {
    id: 'artist-ziva',
    name: 'Ziva Magnolya',
    displayStyle: 'ziva',
    tagline: 'Magnolya Exclusive Boxsets',
  },
];

export const COLLECTION_SECTIONS: CollectionSectionData[] = [
  {
    id: 'gnr-complete',
    title: "Guns N' Roses: The Complete Collection",
    defaultOpen: true,
    showViewAll: true,
    productIds: [
      'gnr-appetite-lp',
      'gnr-appetite-cd',
      'gnr-greatest-hits-2lp',
      'gnr-use-your-illusion-1-cd',
      'gnr-use-your-illusion-2-lp',
      'gnr-nothin-atlas-7inch',
    ],
  },
  {
    id: 'olivia-rodrigo',
    title: 'Shop: Olivia Rodrigo',
    defaultOpen: false,
    showViewAll: true,
    productIds: [
      'olivia-spark-black-vinyl',
      'olivia-stupid-song-pink-vinyl',
      'olivia-stupid-song-cassette',
      'olivia-lace-blue-tee',
      'olivia-girl-in-love-hat',
      'olivia-charm-tote-set',
    ],
  },
  {
    id: 'new-arrivals',
    title: 'New Arrivals',
    defaultOpen: false,
    showViewAll: true,
    productIds: [
      'ado-jakarta-tee',
      'ado-jakarta-keychain',
      'ado-jakarta-holocard',
      'reality-club-vinyl',
      'lyodra-melangkah-boxset',
      'tiara-arti-boxset',
      'ziva-magnolya-boxset',
      'keisya-levronka-cd',
    ],
  },
];

export const SPOTLIGHT_PRODUCT_IDS: string[] = [
  'olivia-spark-black-vinyl',
  'olivia-stupid-song-pink-vinyl',
  'olivia-stupid-song-cassette',
  'olivia-lace-blue-tee',
  'olivia-charm-tote-set',
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCollection(collectionId: string): Product[] {
  return PRODUCTS.filter((p) => p.collections.includes(collectionId));
}
