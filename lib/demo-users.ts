import type { UserProfile } from "@/lib/types";

/** Demo accounts — mock auth only, no real credentials. */
export const demoUsers: UserProfile[] = [
  {
    id: "demo-marcus",
    firstName: "Marcus",
    lastName: "Chen",
    email: "marcus.chen@email.com",
    onboardingComplete: true,
    preferences: { categories: ["running"], size: "10" },
    memberSince: "2025-11-12",
  },
  {
    id: "demo-priya",
    firstName: "Priya",
    lastName: "Sharma",
    email: "priya.sharma@email.com",
    onboardingComplete: true,
    preferences: { categories: ["lifestyle", "running"], size: "8" },
    memberSince: "2026-01-04",
  },
  {
    id: "demo-james",
    firstName: "James",
    lastName: "Okafor",
    email: "james.okafor@email.com",
    onboardingComplete: true,
    preferences: { categories: ["trail"], size: "11" },
    memberSince: "2026-02-18",
  },
];

export function getInitials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}
