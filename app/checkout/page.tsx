"use client";

// Demo checkout — shipping and payment UI only; no real transactions.

import Link from "next/link";
import { useState } from "react";
import {
  OrderConfirmation,
  type PlacedOrder,
} from "@/components/checkout/OrderConfirmation";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/store/cart-store";
import { allProducts } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

function createOrderNumber() {
  const stamp = Date.now().toString(36).toUpperCase();
  return `SC-${stamp.slice(-8)}`;
}

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const enrichedItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    return { ...item, product, variant };
  });

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0,
  );
  const shipping = subtotal > 0 ? 1200 : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = () => {
    setPlacedOrder({
      orderNumber: createOrderNumber(),
      placedAt: new Date().toISOString(),
      items: enrichedItems,
      subtotal,
      shipping,
      total,
    });
    clearCart();
  };

  if (placedOrder) {
    return <OrderConfirmation order={placedOrder} />;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <p className="eyebrow-neon">Checkout</p>
        <h1 className="mt-4 text-2xl font-bold uppercase tracking-tight text-graphite">
          Nothing to checkout
        </h1>
        <p className="mt-4 text-steel">Your bag is empty.</p>
        <Button asChild className="mt-8">
          <Link href="/shop">Shop footwear</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <p className="eyebrow-neon">Checkout</p>
      <h1 className="mt-4 text-2xl font-bold uppercase tracking-tight text-graphite">
        Order details
      </h1>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-blueprint-ink">
        Demo — no payment processed
      </p>

      <section className="mt-10 space-y-4">
        <h2 className="font-mono text-[10px] uppercase tracking-wider text-steel">
          Order summary
        </h2>
        <ul className="space-y-3 rounded-2xl border border-border bg-surface p-4">
          {enrichedItems.map((item) => (
            <li
              key={`${item.productId}-${item.variantId}-${item.size}`}
              className="flex justify-between text-sm"
            >
              <span>
                {item.product?.name}{" "}
                <span className="font-mono text-[10px] text-steel">
                  ({item.variant?.color}, {item.size}) × {item.quantity}
                </span>
              </span>
              <span className="font-mono tabular-nums">
                {formatPrice((item.product?.price ?? 0) * item.quantity)}
              </span>
            </li>
          ))}
          <li className="flex justify-between border-t border-steel/15 pt-3 font-mono text-xs">
            <span className="text-steel">Shipping</span>
            <span className="tabular-nums">{formatPrice(shipping)}</span>
          </li>
          <li className="flex justify-between font-mono text-sm font-medium">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </li>
        </ul>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-mono text-[10px] uppercase tracking-wider text-steel">
          Shipping
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            placeholder="First name"
            className="field-input"
            aria-label="First name"
          />
          <input
            type="text"
            placeholder="Last name"
            className="field-input"
            aria-label="Last name"
          />
          <input
            type="text"
            placeholder="Address"
            className="field-input sm:col-span-2"
            aria-label="Address"
          />
          <input
            type="text"
            placeholder="City"
            className="field-input"
            aria-label="City"
          />
          <input
            type="text"
            placeholder="Postal code"
            className="field-input"
            aria-label="Postal code"
          />
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="font-mono text-[10px] uppercase tracking-wider text-steel">
          Payment
        </h2>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Card number"
            className="field-input w-full"
            aria-label="Card number"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="MM / YY"
              className="field-input"
              aria-label="Expiry date"
            />
            <input
              type="text"
              placeholder="CVC"
              className="field-input"
              aria-label="CVC"
            />
          </div>
        </div>
      </section>

      <Button
        variant="accent"
        className="mt-10 w-full"
        onClick={handlePlaceOrder}
      >
        Place order (demo)
      </Button>
    </div>
  );
}
