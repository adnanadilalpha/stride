"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { allProducts } from "@/lib/data";
import {
  searchProducts,
  searchSuggestions,
  type SearchResult,
} from "@/lib/search-products";
import { cn, formatPrice } from "@/lib/utils";

type ProductSearchProps = {
  className?: string;
  placeholder?: string;
  defaultQuery?: string;
};

/** Inline search for shop page only. Header uses SearchModal. */
export function ProductSearch({
  className,
  placeholder = "Search models, colors, categories…",
  defaultQuery = "",
}: ProductSearchProps) {
  const listboxId = useId();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState(defaultQuery);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    setQuery(defaultQuery);
  }, [defaultQuery]);

  const results = useMemo(() => searchProducts(query, allProducts), [query]);
  const showPanel = isOpen && query.trim().length > 0;
  const hasResults = results.length > 0;

  const close = useCallback(() => {
    setIsOpen(false);
    setActiveIndex(-1);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        close();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [close]);

  useEffect(() => {
    setActiveIndex(hasResults ? 0 : -1);
  }, [query, hasResults]);

  const selectResult = (result: SearchResult) => {
    router.push(`/shop/${result.product.slug}`);
    close();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showPanel) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((i) => (i + 1) % results.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1));
        break;
      case "Enter":
        event.preventDefault();
        if (activeIndex >= 0 && results[activeIndex]) {
          selectResult(results[activeIndex]);
        } else if (hasResults) {
          selectResult(results[0]);
        } else if (query.trim()) {
          router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
          close();
        }
        break;
      case "Escape":
        close();
        inputRef.current?.blur();
        break;
    }
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <label htmlFor={`${listboxId}-input`} className="sr-only">
        Search products
      </label>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-steel"
          strokeWidth={2}
          aria-hidden
        />
        <input
          ref={inputRef}
          id={`${listboxId}-input`}
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded={showPanel}
          aria-controls={`${listboxId}-listbox`}
          className="field-input w-full rounded-full py-3 pl-11 pr-11 text-sm sm:text-base"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-steel hover:bg-muted hover:text-graphite"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {showPanel && (
        <div
          id={`${listboxId}-listbox`}
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-lg"
        >
          {hasResults ? (
            <ul className="max-h-[min(380px,55vh)] overflow-y-auto p-2">
              {results.map((result, index) => (
                <SearchResultRow
                  key={result.product.id}
                  result={result}
                  isActive={index === activeIndex}
                  onHover={() => setActiveIndex(index)}
                  onSelect={() => selectResult(result)}
                />
              ))}
            </ul>
          ) : (
            <div className="px-5 py-8 text-center">
              <p className="text-sm text-graphite">No matches found</p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {searchSuggestions.slice(0, 4).map((item) => (
                  <button
                    key={item.query}
                    type="button"
                    onClick={() => setQuery(item.query)}
                    className="rounded-full border border-steel/30 px-3 py-1 font-mono text-[10px] uppercase text-graphite"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          {hasResults && (
            <div className="border-t border-border bg-muted/40 px-4 py-2.5">
              <Link
                href={`/shop?q=${encodeURIComponent(query.trim())}`}
                className="text-neon-link flex items-center justify-between font-mono text-[10px] uppercase hover:underline"
                onClick={close}
              >
                View all for &ldquo;{query.trim()}&rdquo;
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SearchResultRow({
  result,
  isActive,
  onHover,
  onSelect,
}: {
  result: SearchResult;
  isActive: boolean;
  onHover: () => void;
  onSelect: () => void;
}) {
  const { product } = result;
  const variant = product.variants[0];

  return (
    <li role="option" aria-selected={isActive}>
      <Link
        href={`/shop/${product.slug}`}
        onMouseEnter={onHover}
        onClick={(e) => {
          e.preventDefault();
          onSelect();
        }}
        className={cn(
          "flex items-center gap-3 rounded-xl p-2.5 transition-colors",
          isActive ? "bg-muted" : "hover:bg-muted/70",
        )}
      >
        <div className="product-image-wrap relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border">
          <Image
            src={variant.images.front}
            alt=""
            fill
            className="product-image p-1.5"
            sizes="56px"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold uppercase text-graphite">
            {product.name}
          </p>
          <p className="truncate text-xs text-steel">{product.tagline}</p>
        </div>
        <p className="font-mono text-sm tabular-nums text-graphite">
          {formatPrice(product.price)}
        </p>
      </Link>
    </li>
  );
}
