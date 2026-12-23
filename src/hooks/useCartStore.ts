"use client";

import { useEffect, useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Order } from "@/lib/order";

export interface CartItem {
  slug: string; // unique id
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number; // ✅ reactive total
  /** The last order checked out, kept so it can be sent again */
  order: Order | null;
  addItem: (item: CartItem) => void;
  removeItem: (slug: string) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  clearCart: () => void;
  setOrder: (order: Order) => void;
}

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      order: null,

      addItem: (item) => {
        const existing = get().items.find((i) => i.slug === item.slug);
        let updatedItems;

        if (existing) {
          updatedItems = get().items.map((i) =>
            i.slug === item.slug
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          );
        } else {
          updatedItems = [...get().items, item];
        }

        set({
          items: updatedItems,
          total: updatedItems.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0
          ),
        });
      },

      removeItem: (slug) => {
        const updatedItems = get().items.filter((i) => i.slug !== slug);
        set({
          items: updatedItems,
          total: updatedItems.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0
          ),
        });
      },

      updateQuantity: (slug, quantity) => {
        const updatedItems = get().items.map((i) =>
          i.slug === slug ? { ...i, quantity } : i
        );
        set({
          items: updatedItems,
          total: updatedItems.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0
          ),
        });
      },

      clearCart: () =>
        set({
          items: [],
          total: 0,
        }),

      setOrder: (order) => set({ order }),
    }),
    {
      // Renamed when prices moved to naira, so carts saved in dollars are dropped
      name: "cart-storage-ngn",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);

/** Reads the saved cart once the page is in the browser, and says when it's ready */
export function useCartHydrated() {
  const isHydrated = useSyncExternalStore(
    (onChange) => useCartStore.persist.onFinishHydration(onChange),
    () => useCartStore.persist.hasHydrated(),
    () => false
  );

  useEffect(() => {
    if (!useCartStore.persist.hasHydrated()) useCartStore.persist.rehydrate();
  }, []);

  return isHydrated;
}

export default useCartStore;
