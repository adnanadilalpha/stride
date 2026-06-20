"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { SpecAnnotation } from "@/lib/types";
import { cn } from "@/lib/utils";

type SpecDiagramProps = {
  imageSrc: string;
  imageAlt: string;
  annotations: SpecAnnotation[];
  className?: string;
  compact?: boolean;
};

const VIEWBOX = { w: 400, h: 280 };

function getLabelStyle(
  annotation: SpecAnnotation,
  compact: boolean,
): CSSProperties {
  const offsetX = compact ? 42 : 58;
  const offsetY = compact ? 14 : 18;
  const onRightEdge = annotation.x > 260;

  let leftPct = ((annotation.x + (onRightEdge ? -offsetX : offsetX)) / VIEWBOX.w) * 100;
  let topPct = ((annotation.y - offsetY) / VIEWBOX.h) * 100;

  leftPct = Math.min(92, Math.max(8, leftPct));
  topPct = Math.min(88, Math.max(10, topPct));

  return {
    left: `${leftPct}%`,
    top: `${topPct}%`,
    transform: onRightEdge ? "translate(-100%, -50%)" : "translate(0, -50%)",
    textAlign: onRightEdge ? "right" : "left",
  };
}

export function SpecDiagram({
  imageSrc,
  imageAlt,
  annotations,
  className,
  compact = false,
}: SpecDiagramProps) {
  return (
    <div className={cn("relative overflow-visible px-1 sm:px-2", className)}>
      <div className="relative aspect-4/3 overflow-visible rounded-xl bg-surface">
        <div className="product-image-wrap relative h-full w-full overflow-hidden rounded-xl">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="product-image p-4 md:p-6"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 400 280"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            {annotations.map((annotation) => (
              <g key={annotation.id}>
                <line
                  x1={annotation.x}
                  y1={annotation.y}
                  x2={annotation.lineEndX}
                  y2={annotation.lineEndY}
                  stroke="#C6FF00"
                  strokeWidth="0.75"
                />
                <circle
                  cx={annotation.lineEndX}
                  cy={annotation.lineEndY}
                  r="2"
                  fill="#C6FF00"
                />
                <line
                  x1={annotation.x}
                  y1={annotation.y}
                  x2={annotation.x + (compact ? 40 : 55)}
                  y2={annotation.y - (compact ? 8 : 12)}
                  stroke="#484848"
                  strokeWidth="0.5"
                />
              </g>
            ))}
          </svg>
        </div>
        {annotations.map((annotation) => (
          <div
            key={`label-${annotation.id}`}
            className="pointer-events-none absolute z-10 max-w-[38%] font-mono text-[10px] uppercase leading-tight tracking-wider md:max-w-[42%] md:text-[11px]"
            style={getLabelStyle(annotation, compact)}
          >
            <span className="block font-bold text-blueprint-ink">
              {annotation.label}
            </span>
            <span className="block text-steel-muted">{annotation.detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
