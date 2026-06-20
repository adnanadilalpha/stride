import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider tabular-nums transition-colors",
  {
    variants: {
      variant: {
        default: "border-steel/35 bg-secondary text-graphite/80",
        new: "border-blueprint bg-blueprint text-graphite",
        limited: "border-steel/40 bg-secondary text-graphite/80",
        low: "border-steel/40 bg-muted text-graphite",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
