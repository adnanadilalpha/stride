"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ProductViewer360Props = {
  angles: string[];
  alt: string;
  className?: string;
};

export function ProductViewer360({
  angles,
  alt,
  className,
}: ProductViewer360Props) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const dragStartX = useRef(0);
  const frameAtDragStart = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handlePointerDown = useCallback(
    (clientX: number) => {
      if (prefersReducedMotion) return;
      setIsDragging(true);
      dragStartX.current = clientX;
      frameAtDragStart.current = frameIndex;
    },
    [frameIndex, prefersReducedMotion],
  );

  const handlePointerMove = useCallback(
    (clientX: number) => {
      if (!isDragging || prefersReducedMotion) return;
      const delta = clientX - dragStartX.current;
      const sensitivity = 30;
      const frameDelta = Math.round(delta / sensitivity);
      const newIndex =
        (((frameAtDragStart.current - frameDelta) % angles.length) +
          angles.length) %
        angles.length;
      setFrameIndex(newIndex);
    },
    [isDragging, angles.length, prefersReducedMotion],
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  if (prefersReducedMotion) {
    return (
      <div
        className={cn(
          "product-image-wrap relative aspect-4/3 overflow-hidden rounded-xl bg-surface",
          className,
        )}
      >
        <Image
          src={angles[0]}
          alt={alt}
          fill
          className="product-image p-4 md:p-8"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <p className="absolute bottom-3 left-3 rounded-full bg-graphite/80 px-3 py-1.5 font-mono text-[10px] uppercase text-chalk backdrop-blur-sm">
          Static view — reduced motion
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "product-image-wrap relative aspect-4/3 cursor-grab overflow-hidden rounded-xl bg-surface active:cursor-grabbing",
        className,
      )}
      onPointerDown={(e) => handlePointerDown(e.clientX)}
      onPointerMove={(e) => handlePointerMove(e.clientX)}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      role="img"
      aria-label={`${alt} — drag to rotate, frame ${frameIndex + 1} of ${angles.length}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={frameIndex}
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.6 }}
          transition={{ duration: 0.1 }}
          className="absolute inset-0"
        >
          <Image
            src={angles[frameIndex]}
            alt={alt}
            fill
            className="product-image pointer-events-none p-4 md:p-8"
            sizes="(max-width: 768px) 100vw, 50vw"
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-graphite/80 px-3 py-1.5 backdrop-blur-sm">
        <span className="font-mono text-[10px] uppercase text-chalk">
          360° — drag to rotate
        </span>
        <span className="font-mono text-[10px] tabular-nums text-chalk/80">
          {String(frameIndex + 1).padStart(2, "0")}/{String(angles.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
