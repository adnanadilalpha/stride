"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  className?: string;
  layout?: "carousel" | "grid";
};

export function ProductCard({
  product,
  className,
  layout = "carousel",
}: ProductCardProps) {
  const variant = product.variants[0];
  const [hovered, setHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const totalStock = variant.sizes.reduce((sum, s) => sum + s.stock, 0);
  const maxStock = variant.sizes.length * 10;
  const stockPct = Math.min(100, Math.round((totalStock / maxStock) * 100));
  const lowStock = variant.sizes.some((s) => s.stock > 0 && s.stock <= 2);

  const widthClass =
    layout === "carousel" ? "min-w-[260px] snap-start sm:min-w-[280px]" : "min-w-0 w-full";

  return (
    <div
      className={`group relative ${widthClass} ${className ?? ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div className="overflow-hidden rounded-2xl border border-border transition-all duration-300 group-hover:-translate-y-1 group-hover:border-steel/30 group-hover:shadow-[0_20px_40px_rgba(17,17,17,0.06)]">
          <div className="relative bg-surface px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
            <div className="absolute left-4 top-4 z-10 flex flex-col gap-1 sm:left-6 sm:top-6">
              {product.isNew && <Badge variant="new">New</Badge>}
              {product.isLimited && <Badge variant="limited">Limited</Badge>}
              {!product.isLimited && lowStock && (
                <Badge variant="low">Low stock</Badge>
              )}
            </div>

            <div className="product-image-wrap relative mx-auto aspect-square w-full max-w-[220px] overflow-hidden">
              <Image
                src={hovered ? variant.images.side : variant.images.front}
                alt={product.name}
                fill
                className="product-image transition-transform duration-500 group-hover:scale-105"
                sizes={layout === "carousel" ? "280px" : "(max-width: 640px) 100vw, 33vw"}
              />
            </div>
          </div>

          <div className="border-t border-border bg-surface px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center gap-1 font-mono text-[10px] text-steel">
              <span className="font-bold text-blueprint-ink">★</span>
              <span className="tabular-nums">4.8</span>
              <span>· Engineered fit</span>
            </div>

            <div className="mt-2 flex items-end justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-tight text-graphite">
                  {product.name}
                </h3>
                <p className="font-mono text-xs tabular-nums text-steel">
                  {formatPrice(product.price)}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blueprint text-graphite transition-transform group-hover:scale-110">
                <ShoppingBag className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-3">
              <div className="flex justify-between font-mono text-[9px] uppercase tracking-wider text-steel">
                <span>Availability</span>
                <span className="tabular-nums">{stockPct}%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-steel/30">
                <div
                  className="h-full rounded-full bg-blueprint transition-all"
                  style={{ width: `${stockPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </Link>

      <button
        type="button"
        onClick={() => setWishlisted((v) => !v)}
        className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-steel/35 bg-surface text-graphite backdrop-blur-sm transition-colors hover:border-blueprint hover:text-blueprint-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint sm:right-6 sm:top-6"
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart
          className={`h-4 w-4 ${wishlisted ? "fill-blueprint text-blueprint-ink" : ""}`}
        />
      </button>
    </div>
  );
}
