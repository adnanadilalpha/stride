"use client";

import { ArrowRight, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { demoUsers, getInitials } from "@/lib/demo-users";
import { useAuthStore } from "@/lib/store/auth-store";
import { cn } from "@/lib/utils";

const sizes = ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"];
const categories = [
  { id: "running", label: "Running" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "trail", label: "Trail" },
];

export function AuthSheet() {
  const {
    isOpen,
    view,
    user,
    onboardingDraft,
    closeAuth,
    setView,
    signIn,
    signInWithDemo,
    signUp,
    setOnboardingDraft,
    completeOnboarding,
  } = useAuthStore();

  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInError, setSignInError] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpError, setSignUpError] = useState("");

  const [onboardingStep, setOnboardingStep] = useState(0);

  const resetForms = () => {
    setSignInEmail("");
    setSignInPassword("");
    setSignInError("");
    setFirstName("");
    setLastName("");
    setSignUpEmail("");
    setSignUpPassword("");
    setSignUpError("");
    setOnboardingStep(0);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeAuth();
      if (user?.onboardingComplete !== false) {
        resetForms();
      }
    }
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = signIn(signInEmail, signInPassword);
    if (!ok) {
      setSignInError("No account found. Try a demo profile below or create one.");
      return;
    }
    resetForms();
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = signUp({ firstName, lastName, email: signUpEmail, password: signUpPassword });
    if (!ok) {
      setSignUpError("Please fill in all fields.");
      return;
    }
    setOnboardingStep(0);
  };

  const toggleCategory = (id: string) => {
    const current = onboardingDraft.categories;
    const next = current.includes(id)
      ? current.filter((c) => c !== id)
      : [...current, id];
    setOnboardingDraft({ categories: next });
  };

  const onboardingSteps = [
    {
      title: "What do you move in?",
      subtitle: "Pick all that apply — we'll tailor recommendations.",
    },
    {
      title: "What's your usual size?",
      subtitle: "US men's sizing. You can change this anytime.",
    },
    {
      title: "You're in.",
      subtitle: user
        ? `Welcome to Stride, ${user.firstName}. Your profile is ready.`
        : "Welcome to Stride.",
    },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent className="flex w-full flex-col overflow-y-auto sm:max-w-md">
        {view === "onboarding" && user ? (
          <>
            <SheetHeader className="text-left">
              <p className="eyebrow-neon w-fit">New member</p>
              <SheetTitle className="mt-2 text-xl uppercase">
                {onboardingSteps[onboardingStep].title}
              </SheetTitle>
              <p className="text-sm text-steel">
                {onboardingSteps[onboardingStep].subtitle}
              </p>
            </SheetHeader>

            <div className="mt-6 flex gap-1.5">
              {[0, 1, 2].map((step) => (
                <div
                  key={step}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    step <= onboardingStep ? "bg-blueprint" : "bg-muted",
                  )}
                />
              ))}
            </div>

            <div className="mt-8 flex-1">
              {onboardingStep === 0 && (
                <div className="flex flex-wrap gap-3">
                  {categories.map((cat) => {
                    const selected = onboardingDraft.categories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => toggleCategory(cat.id)}
                        className={cn(
                          "rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors",
                          selected
                            ? "border-blueprint bg-blueprint text-graphite"
                            : "border-steel/35 text-graphite hover:border-graphite",
                        )}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {onboardingStep === 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setOnboardingDraft({ size })}
                      className={cn(
                        "flex h-11 items-center justify-center rounded-full border font-mono text-xs tabular-nums transition-colors",
                        onboardingDraft.size === size
                          ? "border-graphite bg-graphite text-chalk"
                          : "border-steel/35 text-graphite hover:border-graphite",
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              )}

              {onboardingStep === 2 && (
                <div className="rounded-2xl border border-border bg-muted/40 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blueprint font-mono text-sm font-medium text-graphite">
                      {getInitials(user.firstName, user.lastName)}
                    </span>
                    <div>
                      <p className="font-bold uppercase tracking-tight text-graphite">
                        {user.firstName} {user.lastName}
                      </p>
                      <p className="font-mono text-[10px] text-steel">{user.email}</p>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-steel">
                    {onboardingDraft.categories.length > 0 && (
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-blueprint-ink" />
                        Interests: {onboardingDraft.categories.join(", ")}
                      </li>
                    )}
                    {onboardingDraft.size && (
                      <li className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-blueprint-ink" />
                        Size {onboardingDraft.size} saved
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-8 flex gap-3">
              {onboardingStep > 0 && onboardingStep < 2 && (
                <Button
                  type="button"
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setOnboardingStep((s) => s - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                type="button"
                variant={onboardingStep === 2 ? "accent" : "default"}
                className="flex-1"
                disabled={onboardingStep === 0 && onboardingDraft.categories.length === 0}
                onClick={() => {
                  if (onboardingStep < 2) {
                    setOnboardingStep((s) => s + 1);
                  } else {
                    completeOnboarding();
                    resetForms();
                  }
                }}
              >
                {onboardingStep === 2 ? "Start shopping" : "Continue"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </>
        ) : (
          <>
            <SheetHeader className="text-left">
              <p className="eyebrow-neon w-fit">Account</p>
              <SheetTitle className="mt-2 text-xl uppercase">
                {view === "sign-in" ? "Sign in" : "Create account"}
              </SheetTitle>
              <p className="text-sm text-steel">
                Demo store — no real passwords or payments.
              </p>
            </SheetHeader>

            <div className="mt-6 flex rounded-full border border-border bg-muted/40 p-1">
              {(["sign-in", "sign-up"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setView(tab);
                    setSignInError("");
                    setSignUpError("");
                  }}
                  className={cn(
                    "flex-1 rounded-full py-2 font-mono text-[10px] uppercase tracking-wider transition-colors",
                    view === tab
                      ? "bg-graphite text-chalk"
                      : "text-steel hover:text-graphite",
                  )}
                >
                  {tab === "sign-in" ? "Sign in" : "Sign up"}
                </button>
              ))}
            </div>

            {view === "sign-in" ? (
              <form onSubmit={handleSignIn} className="mt-6 space-y-4">
                <AuthField
                  label="Email"
                  type="email"
                  value={signInEmail}
                  onChange={setSignInEmail}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
                <AuthField
                  label="Password"
                  type="password"
                  value={signInPassword}
                  onChange={setSignInPassword}
                  placeholder="Any password works in demo"
                  autoComplete="current-password"
                />
                {signInError && (
                  <p className="text-sm text-blueprint-ink">{signInError}</p>
                )}
                <Button type="submit" className="h-12 w-full">
                  Sign in
                </Button>
              </form>
            ) : (
              <form onSubmit={handleSignUp} className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <AuthField
                    label="First name"
                    value={firstName}
                    onChange={setFirstName}
                    placeholder="Alex"
                    autoComplete="given-name"
                  />
                  <AuthField
                    label="Last name"
                    value={lastName}
                    onChange={setLastName}
                    placeholder="Rivera"
                    autoComplete="family-name"
                  />
                </div>
                <AuthField
                  label="Email"
                  type="email"
                  value={signUpEmail}
                  onChange={setSignUpEmail}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
                <AuthField
                  label="Password"
                  type="password"
                  value={signUpPassword}
                  onChange={setSignUpPassword}
                  placeholder="Create a password"
                  autoComplete="new-password"
                />
                {signUpError && (
                  <p className="text-sm text-blueprint-ink">{signUpError}</p>
                )}
                <Button type="submit" variant="accent" className="h-12 w-full">
                  Create account
                </Button>
              </form>
            )}

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-blueprint-ink" />
                <p className="font-mono text-[10px] uppercase tracking-wider text-steel">
                  Quick demo sign-in
                </p>
              </div>
              <ul className="mt-3 space-y-2">
                {demoUsers.map((demo) => (
                  <li key={demo.id}>
                    <button
                      type="button"
                      onClick={() => {
                        signInWithDemo(demo.id);
                        resetForms();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl border border-border p-3 text-left transition-colors hover:border-steel/40 hover:bg-muted/50"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blueprint font-mono text-xs font-medium text-graphite">
                        {getInitials(demo.firstName, demo.lastName)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-graphite">
                          {demo.firstName} {demo.lastName}
                        </span>
                        <span className="block truncate font-mono text-[10px] text-steel">
                          {demo.email}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-steel-muted" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function AuthField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-wider text-steel">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="field-input mt-1.5 w-full rounded-xl"
        required
      />
    </label>
  );
}
