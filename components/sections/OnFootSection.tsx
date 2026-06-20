"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";

export function OnFootSection() {
  const hero = products[0];

  return (
    <section className="border-b border-border bg-background py-14 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow-neon">New collection</p>
          <h2 className="mt-4 text-[clamp(1.75rem,5vw,2.5rem)] font-bold uppercase tracking-tight text-graphite">
            See our new
            <br />
            collection
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-steel md:text-base">
            Real-world wear footage — how the silhouette, fit, and finish look
            when you&apos;re moving in the {hero.name}.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-12 rounded-full bg-graphite px-8 text-chalk hover:bg-graphite/90"
          >
            <Link href={`/shop/${hero.slug}`}>
              Shop Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>

          <div className="mt-10 flex flex-wrap gap-4 font-mono text-xs tabular-nums text-steel">
            <span>{hero.specs.weight}</span>
            <span className="text-steel/50">·</span>
            <span>{hero.specs.drop} drop</span>
            <span className="text-steel/50">·</span>
            <span>{hero.specs.stack}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="overflow-hidden rounded-2xl border border-steel/10"
        >
          <div className="relative aspect-video w-full sm:aspect-16/10">
            <video
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster={hero.variants[0].images.front}
            >
              <source src="/10805312-hd_1920_1080_24fps.mp4" type="video/mp4" />
            </video>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
