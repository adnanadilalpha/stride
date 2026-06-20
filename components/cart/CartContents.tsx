"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { Product, ProductVariant } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export type EnrichedCartItem = {
  productId: string;
  variantId: string;
  size: string;
  quantity: number;
  product?: Product;
  variant?: ProductVariant;
};

type CartContentsProps = {
  items: EnrichedCartItem[];
  subtotal: number;
  onUpdateQuantity: (
    productId: string,
    variantId: string,
    size: string,
    quantity: number,
  ) => void;
  onRemove: (productId: string, variantId: string, size: string) => void;
  onCheckout?: () => void;
  compact?: boolean;
};

export function CartEmptyState({ compact }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-col items-center text-center ${compact ? "py-12" : "py-20"}`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-surface">
        <ShoppingBag className="h-7 w-7 text-steel" strokeWidth={1.5} />
      </div>
      <p className="mt-6 text-lg font-bold uppercase tracking-tight text-graphite">
        Your bag is empty
      </p>
      <p className="mt-2 max-w-xs text-sm text-steel">
        Add a pair to see specs, colorways, and fit details in your cart.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-blueprint px-8 text-sm font-medium uppercase tracking-wider text-graphite transition-colors hover:bg-blueprint/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2 focus-visible:ring-offset-chalk"
      >
        Shop footwear
      </Link>
    </div>
  );
}

function CartLineItem({
  item,
  onUpdateQuantity,
  onRemove,
}: {
  item: EnrichedCartItem;
  onUpdateQuantity: CartContentsProps["onUpdateQuantity"];
  onRemove: CartContentsProps["onRemove"];
}) {
  const lineTotal = (item.product?.price ?? 0) * item.quantity;

  return (
    <li className="group rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-steel/30">
      <div className="flex gap-4">
        <Link
          href={item.product ? `/shop/${item.product.slug}` : "/shop"}
          className="product-image-wrap relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
        >
          {item.variant && (
            <Image
              src={item.variant.images.front}
              alt={item.product?.name ?? "Product"}
              fill
              className="product-image p-2"
              sizes="96px"
            />
          )}
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                href={item.product ? `/shop/${item.product.slug}` : "/shop"}
                className="truncate text-sm font-bold uppercase tracking-tight text-graphite hover:text-blueprint-ink"
              >
                {item.product?.name}
              </Link>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-graphite/80"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-steel/20"
                    style={{ backgroundColor: item.variant?.colorHex }}
                  />
                  {item.variant?.color}
                </span>
                <span className="rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-graphite/80">
                  Size {item.size}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                onRemove(item.productId, item.variantId, item.size)
              }
              className="shrink-0 rounded-lg p-1.5 text-steel-muted transition-colors hover:bg-muted hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
              aria-label="Remove item"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-auto flex items-end justify-between gap-4 pt-4">
            <div className="inline-flex items-center rounded-full border border-border bg-muted/40 p-1">
              <button
                type="button"
                onClick={() =>
                  onUpdateQuantity(
                    item.productId,
                    item.variantId,
                    item.size,
                    item.quantity - 1,
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full text-graphite transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-8 text-center font-mono text-sm tabular-nums text-graphite">
                {item.quantity}
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateQuantity(
                    item.productId,
                    item.variantId,
                    item.size,
                    item.quantity + 1,
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full text-graphite transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="font-mono text-sm tabular-nums text-graphite">
              {formatPrice(lineTotal)}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}

export function CartContents({
  items,
  subtotal,
  onUpdateQuantity,
  onRemove,
  onCheckout,
  compact,
}: CartContentsProps) {
  if (items.length === 0) {
    return <CartEmptyState compact={compact} />;
  }

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="flex h-full flex-col">
      <ul className={`flex-1 space-y-4 overflow-y-auto ${compact ? "pr-1" : ""}`}>
        {items.map((item) => (
          <CartLineItem
            key={`${item.productId}-${item.variantId}-${item.size}`}
            item={item}
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
          />
        ))}
      </ul>

      <div className="mt-6 shrink-0 space-y-4 border-t border-steel/15 pt-6">
        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-steel">
            <span>Items</span>
            <span className="tabular-nums">{itemCount}</span>
          </div>
          <div className="mt-3 flex items-end justify-between">
            <span className="text-sm font-medium text-graphite">Subtotal</span>
            <span className="font-mono text-xl tabular-nums text-graphite">
              {formatPrice(subtotal)}
            </span>
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-blueprint-ink">
            Free shipping · 30-day returns
          </p>
        </div>

        <Link
          href="/checkout"
          onClick={onCheckout}
          className="flex h-14 w-full items-center justify-center rounded-full bg-graphite text-sm font-medium uppercase tracking-wider text-chalk transition-colors hover:bg-graphite/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
        >
          Checkout
        </Link>
        <Link
          href="/shop"
          onClick={onCheckout}
          className="text-neon-link block text-center font-mono text-[10px] uppercase tracking-wider hover:underline"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
