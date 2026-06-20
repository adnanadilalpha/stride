"use client";

import Link from "next/link";
import { LogOut, Search, User } from "lucide-react";
import { useEffect, useState } from "react";
import { AuthSheet } from "@/components/auth/AuthSheet";
import { CartSheet } from "@/components/cart/CartSheet";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { MobileNav } from "@/components/layout/MobileNav";
import { SearchModal, useSearchShortcut } from "@/components/search/SearchModal";
import { getInitials } from "@/lib/demo-users";
import { useAuthStore } from "@/lib/store/auth-store";
import { useSearchStore } from "@/lib/store/search-store";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?category=running", label: "Running" },
  { href: "/shop?category=lifestyle", label: "Lifestyle" },
  { href: "/shop?category=trail", label: "Trail" },
];

export function HeaderBar() {
  const user = useAuthStore((s) => s.user);
  const openAuth = useAuthStore((s) => s.openAuth);
  const setView = useAuthStore((s) => s.setView);
  const signOut = useAuthStore((s) => s.signOut);
  const [accountOpen, setAccountOpen] = useState(false);
  const openSearch = useSearchStore((s) => s.openSearch);

  useSearchShortcut();

  useEffect(() => {
    if (user && !user.onboardingComplete) {
      openAuth("onboarding");
      setView("onboarding");
    }
  }, [user, openAuth, setView]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-blueprint bg-graphite backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-18">
          <div className="flex items-center gap-2 md:gap-3">
            <MobileNav onOpenSearch={openSearch} />
            <BrandLogo priority />
          </div>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex lg:gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-chalk/90 transition-colors hover:text-blueprint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-chalk transition-colors hover:border-blueprint hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
              aria-label="Search products"
              title="Search (⌘K)"
            >
              <Search className="h-4 w-4" strokeWidth={2} />
            </button>

            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-1.5 pr-3 text-chalk transition-colors hover:border-blueprint/50 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint"
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blueprint font-mono text-[10px] font-medium text-graphite">
                    {getInitials(user.firstName, user.lastName)}
                  </span>
                  <span className="hidden max-w-[88px] truncate text-xs font-medium sm:inline">
                    {user.firstName}
                  </span>
                </button>

                {accountOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      aria-hidden
                      onClick={() => setAccountOpen(false)}
                    />
                    <div
                      role="menu"
                      className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-surface shadow-lg"
                    >
                      <div className="border-b border-border px-4 py-3">
                        <p className="text-sm font-medium text-graphite">
                          {user.firstName} {user.lastName}
                        </p>
                        <p className="truncate font-mono text-[10px] text-steel">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/account"
                        role="menuitem"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 text-sm text-graphite transition-colors hover:bg-muted"
                      >
                        <User className="h-4 w-4 text-steel" />
                        My account
                      </Link>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          signOut();
                          setAccountOpen(false);
                        }}
                        className="flex w-full items-center gap-2 border-t border-border px-4 py-3 text-left text-sm text-graphite transition-colors hover:bg-muted"
                      >
                        <LogOut className="h-4 w-4 text-steel" />
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => openAuth("sign-in")}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-chalk transition-colors hover:border-blueprint hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blueprint sm:hidden"
                  aria-label="Sign in"
                >
                  <User className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openAuth("sign-in")}
                  className="hidden rounded-full border border-white/25 px-4 py-2 text-xs font-medium uppercase tracking-wider text-chalk transition-colors hover:border-blueprint hover:bg-white/10 sm:inline-flex"
                >
                  Sign in
                </button>
              </>
            )}

            <CartSheet />
          </div>
        </div>
      </header>

      <SearchModal />
      <AuthSheet />
    </>
  );
}
