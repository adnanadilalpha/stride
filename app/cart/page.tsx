"use client";

import Link from "next/link";
import { CartContents } from "@/components/cart/CartContents";
import { useCartStore } from "@/lib/store/cart-store";
import { allProducts } from "@/lib/data";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();

  const enrichedItems = items.map((item) => {
    const product = allProducts.find((p) => p.id === item.productId);
    const variant = product?.variants.find((v) => v.id === item.variantId);
    return { ...item, product, variant };
  });

  const subtotal = enrichedItems.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0,
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-steel/10 pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-blueprint-ink">
            Cart
          </p>
          <h1 className="mt-2 text-3xl font-bold uppercase tracking-tight text-graphite">
            Your bag
          </h1>
        </div>
        {enrichedItems.length > 0 && (
          <Link
            href="/shop"
            className="text-neon-link font-mono text-[10px] uppercase tracking-wider hover:underline"
          >
            Continue shopping →
          </Link>
        )}
      </div>

      <div className="mt-8">
        <CartContents
          items={enrichedItems}
          subtotal={subtotal}
          onUpdateQuantity={updateQuantity}
          onRemove={removeItem}
        />
      </div>
    </div>
  );
}
