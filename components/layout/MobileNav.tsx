"use client";

import Link from "next/link";
import { Menu, Search, User } from "lucide-react";
import { useState } from "react";
import { BrandIcon } from "@/components/brand/BrandIcon";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuthStore } from "@/lib/store/auth-store";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=running", label: "Running" },
  { href: "/shop?category=lifestyle", label: "Lifestyle" },
  { href: "/shop?category=trail", label: "Trail" },
];

export function MobileNav({ onOpenSearch }: { onOpenSearch?: () => void }) {
  const [open, setOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const openAuth = useAuthStore((s) => s.openAuth);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-chalk transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(100vw-2rem,320px)]">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-3">
            <BrandIcon size={32} href={null} />
            <span>Menu</span>
          </SheetTitle>
        </SheetHeader>
        <nav className="mt-8 flex flex-col gap-1">
          {onOpenSearch && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenSearch();
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-graphite transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
            >
              <Search className="h-4 w-4 text-steel" />
              Search products
            </button>
          )}
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-graphite transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-6 border-t border-border pt-6">
          {user ? (
            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-graphite transition-colors hover:bg-muted"
            >
              <User className="h-4 w-4 text-steel" />
              {user.firstName}&apos;s account
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openAuth("sign-in");
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-graphite transition-colors hover:bg-muted"
            >
              <User className="h-4 w-4 text-steel" />
              Sign in / Create account
            </button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
