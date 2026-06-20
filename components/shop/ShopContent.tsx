"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { ShopFiltersMobile, ShopFiltersSidebar } from "@/components/shop/ShopFilters";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { allProducts, products } from "@/lib/data";
import { searchProducts } from "@/lib/search-products";
import { useSearchStore } from "@/lib/store/search-store";
import type { Category, SortOption } from "@/lib/types";

const allColors = [...new Set(products.flatMap((p) => p.variants.map((v) => v.color)))];
const allSizes = [
  ...new Set(
    products.flatMap((p) => p.variants.flatMap((v) => v.sizes.map((s) => s.size))),
  ),
].sort((a, b) => parseFloat(a) - parseFloat(b));

export function ShopContent() {
  const searchParams = useSearchParams();
  const openSearch = useSearchStore((s) => s.openSearch);
  const categoryParam = searchParams.get("category") as Category | "all" | null;
  const searchQuery = searchParams.get("q")?.trim() ?? "";

  const [sort, setSort] = useState<SortOption>("newest");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    let result = searchQuery
      ? searchProducts(searchQuery, allProducts, allProducts.length).map(
          (r) => r.product,
        )
      : [...products];

    if (!searchQuery && categoryParam && categoryParam !== "all") {
      result = result.filter((p) => p.category === categoryParam);
    }

    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) => selectedColors.includes(v.color)),
      );
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.variants.some((v) =>
          v.sizes.some(
            (s) => selectedSizes.includes(s.size) && s.stock > 0,
          ),
        ),
      );
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [categoryParam, searchQuery, sort, selectedColors, selectedSizes]);

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color],
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size],
    );
  };

  const categoryLabel = searchQuery
    ? `Results for “${searchQuery}”`
    : categoryParam && categoryParam !== "all"
      ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
      : "All";

  const filterProps = {
    categoryLabel,
    allColors,
    allSizes,
    selectedColors,
    selectedSizes,
    onToggleColor: toggleColor,
    onToggleSize: toggleSize,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <p className="eyebrow-neon">Shop</p>
          <h1 className="mt-1 text-2xl font-bold uppercase tracking-tight text-graphite md:text-3xl">
            {categoryLabel}
          </h1>
          <p className="mt-1 font-mono text-xs tabular-nums text-steel">
            {filteredProducts.length} products
          </p>
          <button
            type="button"
            onClick={openSearch}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-steel transition-colors hover:border-blueprint hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
          >
            <Search className="h-4 w-4" />
            {searchQuery ? `Search again…` : "Search products"}
          </button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ShopFiltersMobile {...filterProps} />
          <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
            <SelectTrigger className="w-full min-w-[160px] rounded-full sm:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-asc">Price: low to high</SelectItem>
              <SelectItem value="price-desc">Price: high to low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <ShopFiltersSidebar {...filterProps} />

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} layout="grid" />
          ))}
          {filteredProducts.length === 0 && (
            <p className="col-span-full font-mono text-sm text-steel">
              No products match your filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
