import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";

export function CategoryTiles() {
  return (
    <section className="border-y border-border bg-muted/60 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-graphite md:text-3xl">
              Popular Collections
            </h2>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-steel">
              Curated by category
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-neon-link font-mono text-[10px] uppercase tracking-wider hover:underline"
          >
            Discover all
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/shop?category=${category.slug}`}
              className="group relative min-h-[220px] overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-steel/30 hover:shadow-[0_20px_40px_rgba(17,17,17,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint sm:p-8"
            >
              <p className="eyebrow-neon">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-bold uppercase tracking-tight text-graphite">
                {category.name}
              </h3>
              <p className="mt-2 max-w-[200px] text-sm text-steel">
                {category.description}
              </p>
              <div className="absolute -bottom-4 -right-4 h-36 w-44 opacity-60 transition-all duration-500 group-hover:opacity-90 group-hover:scale-105 sm:h-40 sm:w-48">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  className="product-image"
                  sizes="(max-width: 768px) 40vw, 192px"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
