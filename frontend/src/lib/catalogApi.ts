export interface CatalogProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string | null;
  variants: string[];
  attributes: Record<string, string>;
  createdAt: string;
}

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) || (import.meta.env.DEV ? 'http://localhost:5051' : '');

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { error?: string } | null;
    throw new Error(body?.error || `Unable to load catalog (${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export const fetchProducts = () => getJson<CatalogProduct[]>('/api/products');
export const fetchProduct = (id: string) => getJson<CatalogProduct>(`/api/products/${encodeURIComponent(id)}`);
