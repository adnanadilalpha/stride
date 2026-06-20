"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductVariant } from "@/lib/types";
import { cn } from "@/lib/utils";

type VariantSwitcherProps = {
  variants: ProductVariant[];
  selectedVariantId: string;
  selectedSize: string | null;
  onVariantChange: (variantId: string) => void;
  onSizeChange: (size: string) => void;
};

export function VariantSwitcher({
  variants,
  selectedVariantId,
  selectedSize,
  onVariantChange,
  onSizeChange,
}: VariantSwitcherProps) {
  const selectedVariant =
    variants.find((v) => v.id === selectedVariantId) ?? variants[0];

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-sm font-medium text-graphite">Select Color</p>
        <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Color">
          {variants.map((variant) => {
            const isSelected = variant.id === selectedVariantId;
            return (
              <button
                key={variant.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={variant.color}
                onClick={() => onVariantChange(variant.id)}
                className={cn(
                  "relative h-16 w-16 overflow-hidden rounded-xl border-2 bg-surface transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isSelected
                    ? "border-blueprint ring-2 ring-blueprint/20"
                    : "border-steel/20 hover:border-steel/40",
                )}
              >
                <Image
                  src={variant.images.front}
                  alt={variant.color}
                  fill
                  className="product-image p-1.5"
                  sizes="64px"
                />
                <span
                  className="absolute bottom-1 right-1 h-2.5 w-2.5 rounded-full border border-chalk/80 shadow-sm"
                  style={{ backgroundColor: variant.colorHex }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
        <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-steel">
          {selectedVariant.color}
        </p>
      </div>

      <div>
        <p className="mb-3 text-sm font-medium text-graphite">
          Select Size
          {!selectedSize && (
            <span className="ml-2 font-normal text-blueprint-ink">Required</span>
          )}
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="radiogroup"
          aria-label="Size"
        >
          <AnimatePresence mode="popLayout">
            {selectedVariant.sizes.map((sizeOption) => {
              const isSelected = selectedSize === sizeOption.size;
              const isDisabled = sizeOption.stock === 0;
              const isLowStock =
                sizeOption.stock > 0 && sizeOption.stock <= 2;

              return (
                <motion.button
                  key={`${selectedVariant.id}-${sizeOption.size}`}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={`Size ${sizeOption.size}${isDisabled ? ", out of stock" : ""}`}
                  disabled={isDisabled}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onSizeChange(sizeOption.size)}
                  className={cn(
                    "relative flex h-11 w-11 items-center justify-center rounded-full border font-mono text-xs tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    isSelected
                      ? "border-graphite bg-graphite text-chalk"
                      : "border-steel/30 text-graphite hover:border-graphite",
                    isDisabled &&
                      "cursor-not-allowed border-steel/20 text-steel-muted line-through",
                  )}
                >
                  {sizeOption.size}
                  {isLowStock && !isDisabled && (
                    <span
                      className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-graphite"
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
