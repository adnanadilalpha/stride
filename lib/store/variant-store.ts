"use client";

import { create } from "zustand";

type VariantState = {
  selectedVariantId: string | null;
  selectedSize: string | null;
  setVariant: (variantId: string) => void;
  setSize: (size: string | null) => void;
  reset: () => void;
};

export const useVariantStore = create<VariantState>((set) => ({
  selectedVariantId: null,
  selectedSize: null,
  setVariant: (variantId) =>
    set({ selectedVariantId: variantId, selectedSize: null }),
  setSize: (size) => set({ selectedSize: size }),
  reset: () => set({ selectedVariantId: null, selectedSize: null }),
}));
