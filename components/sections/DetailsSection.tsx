import Image from "next/image";
import { products } from "@/lib/data";

export function DetailsSection() {
  const hero = products[0];
  const variant = hero.variants[0];

  const details = [
    {
      label: "Upper",
      value: hero.specs.upper,
      image: variant.images.front,
    },
    {
      label: "Midsole",
      value: hero.specs.midsole,
      image: variant.images.side,
    },
    {
      label: "Outsole",
      value: hero.specs.outsole,
      image: variant.images.front,
    },
  ];

  return (
    <section className="bg-muted/40 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-bold uppercase tracking-tight text-graphite md:text-3xl">
          Details down to component level
        </h2>
        <p className="mt-2 max-w-xl text-sm text-steel md:text-base">
          Every layer is documented — from zone-mapped mesh to outsole compound.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {details.map((item) => (
            <article
              key={item.label}
              className="overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-[0_20px_40px_rgba(17,17,17,0.06)]"
            >
              <div className="product-image-wrap relative aspect-4/3 bg-transparent">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="product-image p-6"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="border-t border-border bg-surface p-5">
                <p className="eyebrow-neon">{item.label}</p>
                <p className="mt-1 text-sm text-steel">{item.value}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
