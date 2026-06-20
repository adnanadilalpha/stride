import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  /** Dark text wordmark for light backgrounds */
  onLight?: boolean;
  priority?: boolean;
};

export function BrandLogo({
  className,
  onLight = false,
  priority = false,
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint focus-visible:ring-offset-2 focus-visible:ring-offset-chalk",
        className,
      )}
      aria-label="Stride & Co. home"
    >
      <Image
        src={onLight ? "/logo-light.svg" : "/logo.svg"}
        alt="Stride & Co."
        width={158}
        height={40}
        className="h-8 w-auto sm:h-9"
        priority={priority}
      />
    </Link>
  );
}
