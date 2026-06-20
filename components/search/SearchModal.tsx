"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { allProducts } from "@/lib/data";
import { useSearchStore } from "@/lib/store/search-store";
import {
  searchProducts,
  searchSuggestions,
  type SearchResult,
} from "@/lib/search-products";
import { cn, formatPrice } from "@/lib/utils";

export function SearchModal() {
  const open = useSearchStore((s) => s.open);
  const setOpen = useSearchStore((s) => s.setOpen);
  const listboxId = useId();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(() => searchProducts(query, allProducts, 8), [query]);
  const hasQuery = query.trim().length > 0;
  const hasResults = results.length > 0;

  const close = useCallback(() => {
    setOpen(false);
    setActiveIndex(-1);
  }, [setOpen]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(-1);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(hasResults ? 0 : -1);
  }, [query, hasResults]);

  const selectResult = (result: SearchResult) => {
    router.push(`/shop/${result.product.slug}`);
    close();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (!hasQuery) return;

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
        } else {
          router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
          close();
        }
        break;
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-graphite/65 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed left-1/2 top-[12vh] z-101 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_32px_64px_rgba(17,17,17,0.25)] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-top-[2%] data-[state=open]:slide-in-from-top-[2%] sm:w-full"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <Dialog.Title className="sr-only">Search products</Dialog.Title>
          <Dialog.Description className="sr-only">
            Search shoes by name, color, category, or model
          </Dialog.Description>

          <div className="flex items-center gap-3 border-b border-border px-4 py-4 sm:px-5">
            <Search className="h-5 w-5 shrink-0 text-blueprint-ink" strokeWidth={2} />
            <input
              ref={inputRef}
              id={`${listboxId}-input`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search shoes, colors, categories…"
              autoComplete="off"
              role="combobox"
              aria-expanded
              aria-controls={`${listboxId}-listbox`}
              aria-activedescendant={
                activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
              }
              className="min-w-0 flex-1 bg-transparent text-base text-graphite placeholder:text-steel-muted focus:outline-none sm:text-lg"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                className="rounded-full p-1.5 text-steel transition-colors hover:bg-muted hover:text-graphite"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <kbd className="hidden shrink-0 rounded border border-border bg-muted px-2 py-1 font-mono text-[10px] text-steel sm:inline">
              ESC
            </kbd>
          </div>

          <div className="max-h-[min(420px,50vh)] overflow-y-auto">
            {!hasQuery ? (
              <div className="p-5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
                  Popular searches
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {searchSuggestions.map((item) => (
                    <button
                      key={item.query}
                      type="button"
                      onClick={() => {
                        setQuery(item.query);
                        inputRef.current?.focus();
                      }}
                      className="rounded-full border border-steel/30 bg-muted/50 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-graphite transition-colors hover:border-blueprint hover:bg-blueprint/10 hover:text-blueprint-ink"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-steel-muted">
                  Tip — use ↑↓ to navigate, Enter to open
                </p>
              </div>
            ) : hasResults ? (
              <ul id={`${listboxId}-listbox`} role="listbox" className="p-2">
                {results.map((result, index) => (
                  <SearchResultRow
                    key={result.product.id}
                    result={result}
                    id={`${listboxId}-option-${index}`}
                    isActive={index === activeIndex}
                    onHover={() => setActiveIndex(index)}
                    onSelect={() => selectResult(result)}
                  />
                ))}
              </ul>
            ) : (
              <div className="px-6 py-12 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
                  No matches
                </p>
                <p className="mt-2 text-sm text-graphite">
                  Try &ldquo;running&rdquo;, &ldquo;x1&rdquo;, or &ldquo;blueprint&rdquo;
                </p>
              </div>
            )}
          </div>

          {hasQuery && hasResults && (
            <div className="border-t border-border bg-muted/30 px-5 py-3">
              <Link
                href={`/shop?q=${encodeURIComponent(query.trim())}`}
                onClick={close}
                className="text-neon-link flex items-center justify-between font-mono text-[10px] uppercase tracking-wider hover:underline"
              >
                <span>View all results for &ldquo;{query.trim()}&rdquo;</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function SearchResultRow({
  result,
  id,
  isActive,
  onHover,
  onSelect,
}: {
  result: SearchResult;
  id: string;
  isActive: boolean;
  onHover: () => void;
  onSelect: () => void;
}) {
  const { product } = result;
  const variant = product.variants[0];

  return (
    <li role="option" id={id} aria-selected={isActive}>
      <Link
        href={`/shop/${product.slug}`}
        onMouseEnter={onHover}
        onClick={(e) => {
          e.preventDefault();
          onSelect();
        }}
        className={cn(
          "flex items-center gap-4 rounded-xl p-3 transition-colors",
          isActive ? "bg-muted" : "hover:bg-muted/60",
        )}
      >
        <div className="product-image-wrap relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-background">
          <Image
            src={variant.images.front}
            alt=""
            fill
            className="product-image p-2"
            sizes="64px"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate text-sm font-bold uppercase tracking-tight text-graphite">
              {product.name}
            </p>
            {product.isNew && (
              <span className="rounded-full bg-blueprint px-2 py-0.5 font-mono text-[9px] uppercase text-graphite">
                New
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate text-xs text-steel">{product.tagline}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-steel-muted">
            {product.category}
          </p>
        </div>
        <p className="shrink-0 font-mono text-base tabular-nums text-graphite">
          {formatPrice(product.price)}
        </p>
      </Link>
    </li>
  );
}

/** Global ⌘K / Ctrl+K — mount once in header. */
export function useSearchShortcut() {
  const openSearch = useSearchStore((s) => s.openSearch);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        openSearch();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openSearch]);
}
