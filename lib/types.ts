export type Category = "running" | "lifestyle" | "trail";

export type SpecAnnotation = {
  id: string;
  label: string;
  detail: string;
  x: number;
  y: number;
  lineEndX: number;
  lineEndY: number;
};

export type ProductVariant = {
  id: string;
  color: string;
  colorHex: string;
  sizes: {
    size: string;
    stock: number;
  }[];
  images: {
    front: string;
    side: string;
    angles?: string[];
  };
};

export type ProductSpec = {
  weight: string;
  drop: string;
  stack: string;
  upper: string;
  midsole: string;
  outsole: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  price: number;
  sku: string;
  isNew?: boolean;
  isLimited?: boolean;
  specs: ProductSpec;
  annotations: SpecAnnotation[];
  variants: ProductVariant[];
  constructionPoints: {
    label: string;
    value: string;
  }[];
};

export type CartItem = {
  productId: string;
  variantId: string;
  size: string;
  quantity: number;
};

export type SortOption = "newest" | "price-asc" | "price-desc";

export type UserPreferences = {
  categories: string[];
  size?: string;
};

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  onboardingComplete: boolean;
  preferences?: UserPreferences;
  memberSince: string;
};
