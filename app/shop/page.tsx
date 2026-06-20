import { Suspense } from "react";
import { ShopContent } from "@/components/shop/ShopContent";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="font-mono text-sm text-steel">Loading shop…</p>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
