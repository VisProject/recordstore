import { useCallback, useEffect, useState } from 'react';
import type { CartItem, Product } from '../types/store';

const STORAGE_KEY = 'umusicstore_id_cart_v1';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addItem = useCallback((product: Product, selectedSize?: string, quantity = 1) => {
    const resolvedSize = selectedSize ?? product.sizes?.[1] ?? product.sizes?.[0];
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === resolvedSize
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [...prev, { product, quantity, selectedSize: resolvedSize }];
    });
    setToastMessage(`Added "${product.title}" to cart`);
  }, []);

  const updateQuantity = useCallback((productId: string, selectedSize: string | undefined, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === selectedSize) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((productId: string, selectedSize: string | undefined) => {
    setItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === selectedSize))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotalIdr = items.reduce((sum, item) => sum + item.product.priceIdr * item.quantity, 0);

  return {
    items,
    totalCount,
    subtotalIdr,
    toastMessage,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
