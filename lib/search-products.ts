import type { Product } from "@/lib/types";

export type SearchResult = {
  product: Product;
  score: number;
  matchedFields: string[];
};

function normalize(value: string) {
  return value.toLowerCase().trim();
}

function scoreProduct(product: Product, query: string): SearchResult | null {
  const q = normalize(query);
  if (!q) return null;

  let score = 0;
  const matchedFields: string[] = [];

  const addMatch = (field: string, weight: number, haystack: string) => {
    const normalized = normalize(haystack);
    if (normalized.startsWith(q)) {
      score += weight * 2;
      matchedFields.push(field);
    } else if (normalized.includes(q)) {
      score += weight;
      matchedFields.push(field);
    }
  };

  addMatch("name", 10, product.name);
  addMatch("tagline", 6, product.tagline);
  addMatch("category", 5, product.category);
  addMatch("description", 3, product.description);
  addMatch("sku", 4, product.sku);
  addMatch("slug", 4, product.slug.replace(/-/g, " "));

  for (const variant of product.variants) {
    addMatch("color", 4, variant.color);
  }

  for (const value of Object.values(product.specs)) {
    if (value && value !== "—") addMatch("spec", 2, value);
  }

  if (product.isNew && "new".includes(q)) {
    score += 3;
    matchedFields.push("new");
  }
  if (product.isLimited && "limited".includes(q)) {
    score += 3;
    matchedFields.push("limited");
  }

  if (score === 0) return null;

  return { product, score, matchedFields: [...new Set(matchedFields)] };
}

export function searchProducts(
  query: string,
  catalog: Product[],
  limit = 6,
): SearchResult[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  return catalog
    .map((product) => scoreProduct(product, trimmed))
    .filter((result): result is SearchResult => result !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export const searchSuggestions = [
  { label: "Running", query: "running" },
  { label: "X1", query: "x1" },
  { label: "Trail", query: "trail" },
  { label: "Lite", query: "lite" },
  { label: "New", query: "new" },
];
