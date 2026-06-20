"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EnrichedCartItem } from "@/components/cart/CartContents";
import { formatPrice } from "@/lib/utils";

export type PlacedOrder = {
  orderNumber: string;
  placedAt: string;
  items: EnrichedCartItem[];
  subtotal: number;
  shipping: number;
  total: number;
};

type OrderConfirmationProps = {
  order: PlacedOrder;
};

function formatPlacedAt(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function OrderConfirmation({ order }: OrderConfirmationProps) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 md:py-14">
      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blueprint">
            <CheckCircle2 className="h-6 w-6 text-graphite" strokeWidth={2} />
          </div>
          <div>
            <p className="eyebrow-neon">Order confirmed</p>
            <h1 className="mt-3 text-2xl font-bold uppercase tracking-tight text-graphite md:text-3xl">
              Thanks for your order
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-steel">
              This is a demo checkout — no payment was processed. Your order
              details are saved below for this session.
            </p>
          </div>
        </div>

        <dl className="mt-8 grid gap-4 rounded-xl border border-border bg-muted/30 p-4 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-steel">
              Order number
            </dt>
            <dd className="mt-1 font-mono text-sm tabular-nums text-graphite">
              {order.orderNumber}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-steel">
              Placed
            </dt>
            <dd className="mt-1 text-sm text-graphite">
              {formatPlacedAt(order.placedAt)}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-steel">
              Items
            </dt>
            <dd className="mt-1 font-mono text-sm tabular-nums text-graphite">
              {itemCount} {itemCount === 1 ? "pair" : "pairs"}
            </dd>
          </div>
        </dl>
      </div>

      <section className="mt-8">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-blueprint-ink" />
          <h2 className="font-mono text-[10px] uppercase tracking-wider text-steel">
            Your items
          </h2>
        </div>

        <ul className="mt-4 space-y-3">
          {order.items.map((item) => {
            const lineTotal = (item.product?.price ?? 0) * item.quantity;

            return (
              <li
                key={`${item.productId}-${item.variantId}-${item.size}`}
                className="flex gap-4 rounded-2xl border border-border bg-surface p-4"
              >
                <div className="product-image-wrap relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface">
                  {item.variant && (
                    <Image
                      src={item.variant.images.front}
                      alt={item.product?.name ?? "Product"}
                      fill
                      className="product-image p-2"
                      sizes="80px"
                    />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="text-sm font-bold uppercase tracking-tight text-graphite">
                      {item.product?.name ?? "Unknown product"}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-graphite/80">
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-steel/20"
                          style={{ backgroundColor: item.variant?.colorHex }}
                        />
                        {item.variant?.color}
                      </span>
                      <span className="rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-graphite/80">
                        Size {item.size}
                      </span>
                      <span className="rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-graphite/80">
                        Qty {item.quantity}
                      </span>
                    </div>
                    {item.product?.sku && (
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-steel/80">
                        SKU {item.product.sku}
                      </p>
                    )}
                  </div>
                  <p className="shrink-0 font-mono text-sm tabular-nums text-graphite">
                    {formatPrice(lineTotal)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-8 rounded-2xl border border-border bg-surface p-5">
        <div className="space-y-3 font-mono text-sm">
          <div className="flex justify-between text-steel">
            <span>Subtotal</span>
            <span className="tabular-nums">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-steel">
            <span>Shipping</span>
            <span className="tabular-nums">{formatPrice(order.shipping)}</span>
          </div>
          <div className="flex justify-between border-t border-steel/15 pt-3 font-medium text-graphite">
            <span>Total paid (demo)</span>
            <span className="tabular-nums">{formatPrice(order.total)}</span>
          </div>
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-blueprint-ink">
          Estimated delivery · 2–4 business days · Free shipping
        </p>
      </section>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="accent" className="h-12 flex-1">
          <Link href="/shop">
            Continue shopping
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
        <Button asChild variant="secondary" className="h-12 flex-1 rounded-full">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </div>
  );
}
