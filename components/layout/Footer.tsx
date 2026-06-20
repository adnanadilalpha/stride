import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { products } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mt-auto overflow-hidden border-t-2 border-blueprint bg-graphite text-chalk">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <BrandLogo className="focus-visible:ring-offset-graphite" />

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
          {products.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              href={`/shop/${p.slug}`}
              className="text-3xl font-bold uppercase tracking-tight text-chalk/70 transition-colors hover:text-blueprint md:text-5xl"
            >
              {p.name}
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-3">
          <div>
            <p className="eyebrow-neon">Move different</p>
            <p className="mt-3 max-w-xs text-sm text-on-dark-muted">
              Contemporary footwear for modern movers. Performance, comfort, and
              minimal design — built for your everyday hustle.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-on-dark-muted">
              Shop
            </p>
            <ul className="mt-3 space-y-2">
              {["running", "lifestyle", "trail"].map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${cat}`}
                    className="text-sm capitalize text-chalk/80 transition-colors hover:text-blueprint"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-on-dark-muted">
              Portfolio case study
            </p>
            <p className="mt-3 text-sm text-on-dark-muted">
              Fictional brand. Demo checkout — no real transactions.
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 sm:px-6">
        <p className="mx-auto max-w-7xl font-mono text-[10px] uppercase tabular-nums text-on-dark-subtle">
          © 2026 Stride & Co.
        </p>
      </div>
    </footer>
  );
}
