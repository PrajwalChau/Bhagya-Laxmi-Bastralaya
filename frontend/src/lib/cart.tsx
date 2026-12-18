import { useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { CartContext } from './cartContext';
import type { CartContextValue, CartLine } from './cartContext';
const STORAGE_KEY = 'bhagya-laxmi-cart';

function readCart(): CartLine[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved as CartLine[] : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.product.price * item.quantity, 0),
    addItem: (product, variant) => setItems(current => {
      const existing = current.find(line => line.product.id === product.id && line.variant === variant);
      if (existing) {
        return current.map(line => line === existing ? { ...line, quantity: line.quantity + 1 } : line);
      }
      return [...current, { product, quantity: 1, ...(variant ? { variant } : {}) }];
    }),
    setQuantity: (id, variant, quantity) => setItems(current => current
      .map(line => line.product.id === id && line.variant === variant ? { ...line, quantity } : line)
      .filter(line => line.quantity > 0)),
    removeItem: (id, variant) => setItems(current => current.filter(line => !(line.product.id === id && line.variant === variant))),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

