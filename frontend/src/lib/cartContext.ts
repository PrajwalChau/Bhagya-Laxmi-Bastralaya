import { createContext } from 'react';
import type { CatalogProduct } from './catalogApi';

export interface CartLine {
  product: CatalogProduct;
  quantity: number;
  variant?: string;
}

export interface CartContextValue {
  items: CartLine[];
  count: number;
  subtotal: number;
  addItem: (product: CatalogProduct, variant?: string) => void;
  setQuantity: (id: string, variant: string | undefined, quantity: number) => void;
  removeItem: (id: string, variant?: string) => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
