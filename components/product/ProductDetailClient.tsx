"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductViewer360 } from "@/components/product/ProductViewer360";
import { SizeGuide } from "@/components/product/SizeGuide";
import { SpecDiagram } from "@/components/product/SpecDiagram";
import { VariantSwitcher } from "@/components/product/VariantSwitcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { accessories } from "@/lib/data";
import { useCartStore } from "@/lib/store/cart-store";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

type ProductDetailClientProps = {
  product: Product;
};

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0].id,
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];

  const canAddToCart = selectedSize !== null;
  const selectedSizeStock = selectedVariant.sizes.find(
    (option) => option.size === selectedSize,
  )?.stock;

  useEffect(() => {
    const handleScroll = () => setShowStickyBar(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleAddToCart = () => {
    if (!canAddToCart) return;
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      size: selectedSize,
    });
  };

  const crossSell = accessories.slice(0, 2);
  const has360 =
    selectedVariant.images.angles !== undefined &&
    selectedVariant.images.angles.length > 1;

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-4">
            <div className="overflow-visible rounded-2xl border border-border bg-surface p-4 md:p-8">
              {has360 ? (
                <Tabs defaultValue="spec">
                  <TabsList className="mb-4">
                    <TabsTrigger value="spec">Spec view</TabsTrigger>
                    <TabsTrigger value="360">360°</TabsTrigger>
                  </TabsList>
                  <TabsContent value="spec">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedVariantId}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <SpecDiagram
                          imageSrc={selectedVariant.images.side}
                          imageAlt={`${product.name} construction diagram`}
                          annotations={product.annotations}
                          className="[&>div]:border-0"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </TabsContent>
                  <TabsContent value="360">
                    <ProductViewer360
                      angles={selectedVariant.images.angles!}
                      alt={`${product.name} 360 view`}
                      className="rounded-xl"
                    />
                  </TabsContent>
                </Tabs>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedVariantId}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="product-image-wrap relative aspect-square overflow-hidden rounded-xl">
                      <Image
                        src={selectedVariant.images.front}
                        alt={product.name}
                        fill
                        className="product-image"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        priority
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

            {product.annotations.length > 0 && (
              <div className="hidden p-2 lg:block">
                <SpecDiagram
                  imageSrc={selectedVariant.images.side}
                  imageAlt={`${product.name} annotated`}
                  annotations={product.annotations}
                  compact
                  className="[&>div]:border-0"
                />
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-wrap gap-2">
              {product.isNew && <Badge variant="new">New</Badge>}
              {product.isLimited && <Badge variant="limited">Limited</Badge>}
            </div>

            <h1 className="mt-4 text-3xl font-bold uppercase tracking-tight text-graphite md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm capitalize text-steel">
              {product.category} shoe
            </p>
            <p className="mt-4 font-mono text-2xl tabular-nums text-graphite md:text-3xl">
              {formatPrice(product.price)}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-steel">
              {product.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs tabular-nums text-steel">
              <span>{product.specs.weight}</span>
              <span>·</span>
              <span>{product.specs.drop} drop</span>
              <span>·</span>
              <span>{product.specs.stack} stack</span>
            </div>

            <div className="mt-8 border-t border-steel/15 pt-8">
              <VariantSwitcher
                variants={product.variants}
                selectedVariantId={selectedVariantId}
                selectedSize={selectedSize}
                onVariantChange={(id) => {
                  setSelectedVariantId(id);
                  setSelectedSize(null);
                }}
                onSizeChange={setSelectedSize}
              />
            </div>

            <div className="mt-4">
              <SizeGuide />
            </div>

            <Button
              className="mt-8 hidden h-14 w-full rounded-full bg-graphite text-base uppercase tracking-wider lg:inline-flex"
              disabled={!canAddToCart}
              onClick={handleAddToCart}
            >
              {canAddToCart ? "Add to cart" : "Select a size"}
            </Button>

            {canAddToCart && typeof selectedSizeStock === "number" && (
              <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-wider text-steel">
                {selectedSizeStock <= 2
                  ? `Only ${selectedSizeStock} left in size ${selectedSize}`
                  : `In stock — size ${selectedSize}`}
              </p>
            )}

            <div className="mt-8 space-y-4 border-t border-steel/15 pt-8">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-graphite">Shipping</span>
                <span className="text-steel">Free · 2–4 business days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-graphite">Returns</span>
                <span className="text-steel">30-day fit exchange</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-graphite">SKU</span>
                <span className="font-mono text-xs tabular-nums text-steel">
                  {product.sku}
                </span>
              </div>
            </div>
          </div>
        </div>

        {crossSell.length > 0 && (
          <section className="mt-20 border-t border-steel/15 pt-14">
            <h2 className="text-xl font-bold uppercase tracking-tight text-graphite">
              Complete the look
            </h2>
            <div className="mt-8 flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none">
              {crossSell.map((item) => (
                <ProductCard key={item.id} product={item} layout="carousel" />
              ))}
            </div>
          </section>
        )}
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 p-4 backdrop-blur-md transition-transform duration-300 lg:hidden ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-4">
          <div className="flex-1">
            <p className="text-xs font-bold uppercase text-graphite">{product.name}</p>
            <p className="font-mono text-sm tabular-nums text-steel">
              {formatPrice(product.price)}
            </p>
          </div>
          <Button
            className="h-12 shrink-0 rounded-full px-6"
            disabled={!canAddToCart}
            onClick={handleAddToCart}
          >
            {canAddToCart ? "Add to cart" : "Select size"}
          </Button>
        </div>
      </div>
    </>
  );
}
