// ============================================================
// siteConfig.ts — SINGLE SOURCE OF TRUTH
// ============================================================
// To customize this site for ANY shop type (restaurant, café,
// clothing store, chiya adda, salon, etc.), edit ONLY this file.
// No other file changes are needed.
// ============================================================

export const siteConfig = {
  // ─── IDENTITY ─────────────────────────────────────────────
  shopName: 'Bhagya Laxmi Bastralaya',
  tagline: 'A collection for every occasion',
  description:
    'Explore the Bhagya Laxmi Bastralaya collection. Product details and availability are provided with each listing.',
  locationTag: '',

  // Currency symbol or prefix shown next to prices
  currency: 'NPR',

  // ─── CONTACT ──────────────────────────────────────────────
  phone: '',
  whatsapp: '',
  whatsappMessage: '',
  email: '',

  // ─── LOCATION ─────────────────────────────────────────────
  address: '',
  hours: '',
  mapEmbedUrl: '',

  // ─── THEME (COLORS) ──────────────────────────────────────
  colors: {
    primary: '#E7C47A',
    secondary: '#C77B46',
    accent: '#7A9A6E',
    dark: '#120D0A',
    light: '#F7F0E7',
    textDark: '#F5E7D0',
    cta: '#D38A4B',
  },

  // ─── NAVIGATION LINKS ────────────────────────────────────
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Collection', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  // ─── MENU / PRODUCTS ─────────────────────────────────────
  menuTitle: 'THE COLLECTION',
  menuSubtitle: 'Browse the current Bhagya Laxmi Bastralaya collection.',
  menuCategories: {} as Record<string, { name: string; description: string; price: number; image?: string }[]>,

  // ─── FEATURED / DAILY SPECIAL ─────────────────────────────
  featuredItem: null,

  // ─── ABOUT SECTION ────────────────────────────────────────
  aboutTitle: 'OUR ETHOS',
  aboutParagraphs: [
    'Bhagya Laxmi Bastralaya brings clothing and fabric shopping together in one place.',
    'Browse the current collection for available items, product details, and prices.',
  ],
  features: [
    { icon: 'ShoppingBag', title: 'Clothing & fabrics', description: 'Explore the available collection' },
  ],

  // ─── TESTIMONIALS ─────────────────────────────────────────
  testimonialsTitle: 'VOICES OF THE STREET',
  testimonials: [],

  // ─── MEDIA IMAGES (managed via Admin → Shop Details / About / Featured) ──
  heroImage: null as string | null,
  aboutImage: null as string | null,
  featuredImage: null as string | null,

  // ─── CAROUSEL IMAGES ──────────────────────────────────────
  carouselImages: [],

  // ─── FOOTER ───────────────────────────────────────────────
  footerNote: '',

  // ─── SEO ──────────────────────────────────────────────────
  seo: {
    title: 'Bhagya Laxmi Bastralaya | Clothing & Fabrics',
    description: 'Explore the Bhagya Laxmi Bastralaya clothing and fabric collection.',
    keywords: 'Bhagya Laxmi Bastralaya, clothing, fabrics',
    ogTitle: 'Bhagya Laxmi Bastralaya',
    ogDescription: 'Explore the Bhagya Laxmi Bastralaya collection.',
  },

  // ─── SHOWCASE SETTINGS ─────────────────────────────────────
  tharuLehenga: {
    enabled: false,
    videoUrl: null as string | null,
    musicUrl: null as string | null,
    posterUrl: null as string | null,
    heightVh: 250,
  },
};

// ─── TYPE EXPORT ─────────────────────────────────────────────
export type SiteConfig = typeof siteConfig;
