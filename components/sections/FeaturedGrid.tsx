"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FeaturedGrid() {
  const featured = products.slice(0, 6);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    updateScrollState();

    el.addEventListener("scroll", updateScrollState, { passive: true });
    el.addEventListener("scrollend", updateScrollState);
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      el.removeEventListener("scrollend", updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState]);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("a");
    const cardWidth = card?.offsetWidth ?? 280;
    const gap = 20;
    el.scrollBy({
      left: dir === "left" ? -(cardWidth + gap) : cardWidth + gap,
      behavior: "smooth",
    });
    window.setTimeout(updateScrollState, 400);
  };

  const showCarouselControls = canScrollLeft || canScrollRight;

  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-graphite md:text-3xl">
              Trending Products
            </h2>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-steel">
              Engineered for daily rotation
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/shop"
              className="hidden items-center gap-1 text-neon-link font-mono text-[10px] uppercase tracking-wider hover:underline sm:flex"
            >
              Discover all products →
            </Link>
            {showCarouselControls && (
              <div className="flex gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => scroll("left")}
                  disabled={!canScrollLeft}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border border-steel/35 bg-surface text-graphite shadow-sm transition-colors hover:border-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint disabled:pointer-events-none disabled:opacity-35",
                  )}
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={2.25} />
                </button>
                <button
                  type="button"
                  onClick={() => scroll("right")}
                  disabled={!canScrollRight}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border border-graphite/20 bg-graphite text-chalk shadow-sm ring-2 ring-blueprint ring-offset-2 ring-offset-background transition-colors hover:bg-graphite/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint disabled:pointer-events-none disabled:opacity-35 disabled:ring-transparent",
                  )}
                  aria-label="Scroll right"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={2.25} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile / tablet: horizontal carousel */}
        <div
          ref={scrollRef}
          className="-mx-4 mt-8 flex gap-5 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scrollbar-none sm:mx-0 sm:px-0 lg:hidden"
        >
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} layout="carousel" />
          ))}
        </div>

        {/* Desktop: static grid — all products visible, no dead controls */}
        <div className="mt-8 hidden gap-5 lg:grid lg:grid-cols-4">
          {featured.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} layout="grid" />
          ))}
        </div>

        <Link
          href="/shop"
          className="mt-4 inline-flex text-neon-link font-mono text-[10px] uppercase tracking-wider hover:underline sm:hidden"
        >
          Discover all products →
        </Link>
      </div>
    </section>
  );
}
