"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export type ShopFilterState = {
  categoryLabel: string;
  allColors: string[];
  allSizes: string[];
  selectedColors: string[];
  selectedSizes: string[];
  onToggleColor: (color: string) => void;
  onToggleSize: (size: string) => void;
};

function FilterPanel({
  categoryLabel,
  allColors,
  allSizes,
  selectedColors,
  selectedSizes,
  onToggleColor,
  onToggleSize,
}: ShopFilterState) {
  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-steel">
          Category
        </p>
        <p className="text-sm capitalize text-graphite">{categoryLabel}</p>
      </div>

      <div>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-steel">
          Color
        </p>
        <ul className="space-y-2">
          {allColors.map((color) => (
            <li key={color} className="flex items-center gap-2">
              <Checkbox
                id={`filter-color-${color}`}
                checked={selectedColors.includes(color)}
                onCheckedChange={() => onToggleColor(color)}
              />
              <label
                htmlFor={`filter-color-${color}`}
                className="cursor-pointer text-sm text-graphite"
              >
                {color}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-steel">
          Size availability
        </p>
        <ul className="grid grid-cols-3 gap-2">
          {allSizes.map((size) => (
            <li key={size}>
              <button
                type="button"
                onClick={() => onToggleSize(size)}
                className={`flex h-9 w-full items-center justify-center rounded-full border font-mono text-xs tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint ${
                  selectedSizes.includes(size)
                    ? "border-blueprint bg-blueprint text-graphite"
                    : "border-steel/35 text-graphite hover:border-graphite"
                }`}
              >
                {size}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ShopFiltersSidebar(props: ShopFilterState) {
  return (
    <aside className="hidden space-y-8 lg:block">
      <FilterPanel {...props} />
    </aside>
  );
}

export function ShopFiltersMobile(props: ShopFilterState) {
  const [open, setOpen] = useState(false);
  const activeCount =
    props.selectedColors.length + props.selectedSizes.length;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border border-steel/35 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-graphite transition-colors hover:border-blueprint hover:text-blueprint-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint lg:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blueprint px-1.5 text-[9px] tabular-nums text-graphite">
              {activeCount}
            </span>
          )}
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(100vw-2rem,360px)]">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <FilterPanel {...props} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
