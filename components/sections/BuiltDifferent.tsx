import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";

export function BuiltDifferent() {
  const hero = products[0];
  const variant = hero.variants[0];

  return (
    <section className="border-t border-border bg-muted/60 py-14 md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="product-image-wrap relative overflow-hidden rounded-2xl border border-border bg-transparent">
          <div className="relative aspect-4/5 sm:aspect-square lg:aspect-4/5">
            <Image
              src={variant.images.front}
              alt={hero.name}
              fill
              className="product-image p-8 sm:p-12"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <div>
          <p className="eyebrow-neon">Why choose us</p>
          <h2 className="mt-3 text-2xl font-bold uppercase tracking-tight text-graphite md:text-4xl">
            Why choose Stride?
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-steel md:text-base">
            We show construction, not just styling. Every model ships with
            documented specs, fit guidance, and materials you can trace.
          </p>

          <ul className="mt-8 space-y-6">
            {hero.constructionPoints.map((point, index) => (
              <li key={point.label} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blueprint font-mono text-xs tabular-nums text-graphite">
                  {index + 1}
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-blueprint-ink">
                    {point.label}
                  </p>
                  <p className="mt-1 text-sm text-steel">{point.value}</p>
                </div>
              </li>
            ))}
          </ul>

          <Button asChild size="lg" variant="accent" className="mt-8 h-12 px-8">
            <Link href={`/shop/${hero.slug}`}>
              Shop Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
