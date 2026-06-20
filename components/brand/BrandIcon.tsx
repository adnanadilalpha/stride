import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandIconProps = {
  className?: string;
  size?: number;
  href?: string | null;
  priority?: boolean;
};

export function BrandIcon({
  className,
  size = 36,
  href = "/",
  priority = false,
}: BrandIconProps) {
  const image = (
    <Image
      src="/icon.png"
      alt="Stride & Co."
      width={size}
      height={size}
      className={cn("rounded-lg", className)}
      priority={priority}
    />
  );

  if (href === null) {
    return <span className="inline-flex shrink-0">{image}</span>;
  }

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2 focus-visible:ring-offset-chalk"
      aria-label="Stride & Co. home"
    >
      {image}
    </Link>
  );
}
