"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { getInitials } from "@/lib/demo-users";
import { useAuthStore } from "@/lib/store/auth-store";

export default function AccountPage() {
  const user = useAuthStore((s) => s.user);
  const openAuth = useAuthStore((s) => s.openAuth);

  useEffect(() => {
    if (!user) openAuth("sign-in");
  }, [user, openAuth]);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-6 py-20 text-center">
        <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
          Account
        </p>
        <h1 className="mt-2 text-2xl font-bold uppercase tracking-tight text-graphite">
          Sign in required
        </h1>
        <p className="mt-4 text-steel">
          Sign in or create a demo account to view your profile.
        </p>
        <Button className="mt-8" onClick={() => openAuth("sign-in")}>
          Sign in
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 md:py-14">
      <p className="eyebrow-neon">My account</p>
      <h1 className="mt-2 text-3xl font-bold uppercase tracking-tight text-graphite">
        {user.firstName} {user.lastName}
      </h1>
      <p className="mt-1 font-mono text-xs text-steel">{user.email}</p>

      <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-surface p-6">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blueprint font-mono text-lg font-medium text-graphite">
          {getInitials(user.firstName, user.lastName)}
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
            Member since
          </p>
          <p className="mt-1 text-sm text-graphite">
            {new Date(user.memberSince).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>

      {user.preferences && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
              Interests
            </p>
            <p className="mt-2 text-sm capitalize text-graphite">
              {user.preferences.categories.length > 0
                ? user.preferences.categories.join(", ")
                : "Not set"}
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
              Saved size
            </p>
            <p className="mt-2 font-mono text-sm text-graphite">
              {user.preferences.size ? `US ${user.preferences.size}` : "Not set"}
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="accent">
          <Link href="/shop">Continue shopping</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/cart">View bag</Link>
        </Button>
      </div>

      <p className="mt-10 font-mono text-[10px] uppercase tracking-wider text-steel-muted">
        Demo profile — no real account data is stored on a server.
      </p>
    </div>
  );
}
