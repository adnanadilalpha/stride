import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-6 py-24 text-center">
      <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold uppercase tracking-tight text-graphite">
        Not found
      </h1>
      <p className="mt-4 text-steel">
        This product or page doesn&apos;t exist in our catalog.
      </p>
      <Button asChild className="mt-8">
        <Link href="/shop">Back to shop</Link>
      </Button>
    </div>
  );
}
