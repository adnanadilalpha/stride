"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/lib/types";

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (productId: string, variantId: string, size: string) => void;
  updateQuantity: (
    productId: string,
    variantId: string,
    size: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (item) => {
        const existing = get().items.find(
          (i) =>
            i.productId === item.productId &&
            i.variantId === item.variantId &&
            i.size === item.size,
        );
        if (existing) {
          set({
            items: get().items.map((i) =>
              i === existing ? { ...i, quantity: i.quantity + 1 } : i,
            ),
            isOpen: true,
          });
        } else {
          set({
            items: [...get().items, { ...item, quantity: 1 }],
            isOpen: true,
          });
        }
      },

      removeItem: (productId, variantId, size) => {
        set({
          items: get().items.filter(
            (i) =>
              !(
                i.productId === productId &&
                i.variantId === variantId &&
                i.size === size
              ),
          ),
        });
      },

      updateQuantity: (productId, variantId, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId, size);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId &&
            i.variantId === variantId &&
            i.size === size
              ? { ...i, quantity }
              : i,
          ),
        });
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
    }),
    { name: "stride-cart" },
  ),
);
