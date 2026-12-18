import { useState, useEffect } from 'react';
import { siteConfig } from '../siteConfig';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) || (import.meta.env.DEV ? 'http://localhost:5051' : '');

export interface ShopConfig {
  shopName: string;
  tagline: string;
  description: string;
  locationTag: string;
  currency: string;
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  email: string;
  address: string;
  hours: string;
  mapEmbedUrl: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    dark: string;
    light: string;
    textDark: string;
    cta: string;
  };
  navLinks: { label: string; href: string }[];
  menuTitle: string;
  menuSubtitle: string;
  menuCategories: Record<string, { name: string; description: string; price: number; image?: string }[]>;
  featuredItem: {
    sectionTitle: string;
    badge: string;
    name: string;
    description: string;
    price: number;
    ctaText: string;
    note: string;
  };
  aboutTitle: string;
  aboutParagraphs: string[];
  features: { icon: string; title: string; description: string }[];
  testimonialsTitle: string;
  testimonials: { quote: string; name: string; location: string }[];
  carouselImages: string[];
  heroImage?: string | null;
  tharuLehenga?: {
    enabled: boolean;
    videoUrl: string | null;
    musicUrl: string | null;
    posterUrl: string | null;
    heightVh: number;
  };
  aboutImage?: string | null;
  featuredImage?: string | null;
  footerNote: string;
  seo: {
    title: string;
    description: string;
    keywords: string;
    ogTitle: string;
    ogDescription: string;
  };
}

let cachedConfig: ShopConfig = siteConfig as unknown as ShopConfig;
const listeners: Set<() => void> = new Set();

export function invalidateConfig() {
  listeners.forEach(fn => fn());
}

export function useShopConfig() {
  const [config, setConfig] = useState<ShopConfig>(cachedConfig);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const refresh = () => {
      setLoading(true);
      fetch(`${API_BASE}/api/config`)
        .then(r => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          return r.json();
        })
        .then(data => {
          if (!mounted) return;
          cachedConfig = { ...siteConfig, ...data } as ShopConfig;
          setConfig(cachedConfig);
          setError(null);
          setLoading(false);
        })
        .catch(err => {
          if (!mounted) return;
          setError(err instanceof Error ? err.message : 'Could not sync shop config.');
          setLoading(false);
        });
    };

    refresh();
    listeners.add(refresh);
    return () => {
      mounted = false;
      listeners.delete(refresh);
    };
  }, []);

  return { config, loading, error };
}

export { API_BASE };
