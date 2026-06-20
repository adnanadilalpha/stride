"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CartContents } from "@/components/cart/CartContents";
import { useCartStore } from "@/lib/store/cart-store";
import { allProducts } from "@/lib/data";
import { formatPrice } from "@/lib/utils";

export function CartSheet() {
  const { items, isOpen, openCart, closeCart, removeItem, updateQuantity } =
    useCartStore();

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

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
    <Sheet open={isOpen} onOpenChange={(open) => (open ? openCart() : closeCart())}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="relative inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-wider text-chalk transition-colors hover:border-blueprint hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
          aria-label={`Cart, ${itemCount} items`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:inline">Cart</span>
          {itemCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blueprint px-1 font-mono text-[9px] tabular-nums text-graphite">
              {itemCount}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-b border-steel/10 pb-4">
          <SheetTitle className="flex items-center justify-between text-base">
            <span>Your bag</span>
            {itemCount > 0 && (
              <span className="font-mono text-[10px] font-normal uppercase tracking-wider text-steel">
                {itemCount} {itemCount === 1 ? "item" : "items"} ·{" "}
                {formatPrice(subtotal)}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col pt-4">
          <CartContents
            items={enrichedItems}
            subtotal={subtotal}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
            onCheckout={closeCart}
            compact
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
