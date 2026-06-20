"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import type { SpecAnnotation } from "@/lib/types";

const VIEWBOX = { w: 400, h: 280 };

type LabelPlacement = {
  left: string;
  top: string;
  transform: string;
  textAlign: "left" | "right";
};

/** Place callout text near the hotspot dot; flip on right edge for mobile. */
function getLabelPlacement(a: SpecAnnotation): LabelPlacement {
  const { w, h } = VIEWBOX;
  let labelX: number;
  let labelY: number;
  let textAlign: "left" | "right" = "left";

  if (a.x > 280 || (a.x > 240 && a.y > 150)) {
    // Right / bottom-right hotspots — label sits to the left of the dot
    labelX = a.x - 6;
    labelY = a.y - 10;
    textAlign = "right";
  } else if (a.x > 220) {
    labelX = a.x + 14;
    labelY = a.y - 12;
  } else {
    labelX = a.x + 18;
    labelY = a.y - 10;
  }

  const leftPct = Math.min(88, Math.max(12, (labelX / w) * 100));
  const topPct = Math.min(90, Math.max(8, (labelY / h) * 100));

  return {
    left: `${leftPct}%`,
    top: `${topPct}%`,
    transform: textAlign === "right" ? "translate(-100%, -50%)" : "translate(0, -50%)",
    textAlign,
  };
}

function HeroHotspots({
  imageSrc,
  annotations,
}: {
  imageSrc: string;
  annotations: SpecAnnotation[];
}) {
  return (
    <div className="product-image-wrap relative mx-auto aspect-square w-full max-w-[540px] overflow-visible px-1 sm:px-0">
      <Image
        src={imageSrc}
        alt="Stride X1 side profile"
        fill
        className="product-image relative z-10"
        priority
        loading="eager"
        fetchPriority="high"
        sizes="(max-width: 1024px) 90vw, 540px"
      />

      <svg
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        viewBox="0 0 400 280"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        {annotations.map((a) => (
          <g key={a.id}>
            <line
              x1={a.x}
              y1={a.y}
              x2={a.lineEndX}
              y2={a.lineEndY}
              stroke="#C6FF00"
              strokeWidth="0.75"
            />
            <circle
              cx={a.x}
              cy={a.y}
              r="5"
              fill="#F2F2F0"
              stroke="#C6FF00"
              strokeWidth="1.5"
            />
            <circle cx={a.lineEndX} cy={a.lineEndY} r="2.5" fill="#C6FF00" />
          </g>
        ))}
      </svg>

      {annotations.map((a, i) => {
        const placement = getLabelPlacement(a);
        return (
          <motion.span
            key={a.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 + i * 0.1 }}
            className="pointer-events-none absolute z-30 max-w-[42vw] font-mono text-[9px] uppercase leading-tight tracking-wider text-graphite sm:max-w-none sm:text-[10px] md:text-[11px]"
            style={{
              left: placement.left,
              top: placement.top,
              transform: placement.transform,
              textAlign: placement.textAlign,
            }}
          >
            <span className="block font-bold text-blueprint-ink">{a.label}</span>
            <span className="block text-steel-muted">{a.detail}</span>
          </motion.span>
        );
      })}
    </div>
  );
}

export function HeroSection() {
  const hero = products[0];
  const variant = hero.variants[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 md:pb-24 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1"
          >
            <p className="eyebrow-neon">Stride & Co.</p>

            <h1 className="mt-4 text-[clamp(2.75rem,8vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-tight text-graphite">
              Shoes
              <br />
              Collect
              <span className="inline-block rounded-sm bg-blueprint px-2 text-graphite">!</span>
            </h1>

            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-blueprint-ink sm:text-[11px]">
              Engineered state of mind
            </p>

            <p className="mt-5 max-w-md text-base leading-relaxed text-steel">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="accent" className="h-12 px-8">
                <Link href={`/shop/${hero.slug}`}>
                  Shop Now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Button>
              <Link
                href="/shop"
                className="text-neon-link"
              >
                Browse all models →
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-wider text-steel">
              <span className="rounded-full border border-steel/30 px-3 py-1 text-graphite">
                Running
              </span>
              <span className="rounded-full border border-steel/30 px-3 py-1 text-graphite">
                Lifestyle
              </span>
              <span className="rounded-full border border-steel/30 px-3 py-1 text-graphite">
                Trail
              </span>
              <span className="text-steel">3+ categories</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 overflow-visible lg:order-2"
          >
            <HeroHotspots
              imageSrc={variant.images.side}
              annotations={hero.annotations}
            />
            <svg
              className="pointer-events-none absolute -bottom-4 -left-4 hidden h-28 w-40 text-steel/25 lg:block"
              viewBox="0 0 120 80"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 40 Q35 5 60 40 T115 40"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
