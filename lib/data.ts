import type { Product } from "./types";

const x1Angles = Array.from(
  { length: 8 },
  (_, i) => `/images/products/x1-angle-${i}.png`,
);

function colorToSlug(color: string): string {
  const map: Record<string, string> = {
    Graphite: "",
    Blueprint: "blueprint",
    Chalk: "chalk",
    Steel: "steel",
    "Trail Orange": "hazard",
  };
  return map[color] ?? "";
}

function shoeImages(prefix: string, color: string) {
  const slug = colorToSlug(color);
  const suffix = slug ? `-${slug}` : "";
  const front = `/images/products/${prefix}${suffix}-front.png`;
  const side = `/images/products/${prefix}${suffix}-side.png`;
  if (prefix === "x1" && !slug) {
    return { front, side, angles: x1Angles };
  }
  return { front, side };
}

const defaultSizes = [
  { size: "7", stock: 4 },
  { size: "7.5", stock: 6 },
  { size: "8", stock: 8 },
  { size: "8.5", stock: 5 },
  { size: "9", stock: 3 },
  { size: "9.5", stock: 7 },
  { size: "10", stock: 2 },
  { size: "10.5", stock: 6 },
  { size: "11", stock: 4 },
  { size: "12", stock: 1 },
];

export const products: Product[] = [
  {
    id: "prod-x1",
    slug: "stride-x1",
    name: "Stride X1",
    tagline: "Carbon-plate race geometry",
    description:
      "Built for turnover efficiency. A carbon-infused plate sits beneath a dual-density Pebax midsole, while the engineered mesh upper maps ventilation to heat zones identified in gait analysis.",
    category: "running",
    price: 18500,
    sku: "SC-X1-001",
    isNew: true,
    specs: {
      weight: "7.8 oz",
      drop: "8mm",
      stack: "32/24mm",
      upper: "Engineered mesh",
      midsole: "Dual-density Pebax",
      outsole: "Continental rubber",
    },
    annotations: [
      {
        id: "upper",
        label: "UPPER",
        detail: "Zone-mapped mesh",
        x: 180,
        y: 95,
        lineEndX: 140,
        lineEndY: 130,
      },
      {
        id: "midsole",
        label: "MIDSOLE",
        detail: "Pebax + carbon plate",
        x: 320,
        y: 120,
        lineEndX: 280,
        lineEndY: 165,
      },
      {
        id: "outsole",
        label: "OUTSOLE",
        detail: "Continental rubber",
        x: 350,
        y: 200,
        lineEndX: 310,
        lineEndY: 185,
      },
    ],
    constructionPoints: [
      { label: "MATERIAL", value: "Engineered mesh upper with welded overlays" },
      { label: "SUPPORT", value: "Carbon plate with torsional stabilizer" },
      { label: "DURABILITY", value: "Continental rubber outsole, 500+ mile rating" },
    ],
    variants: [
      {
        id: "x1-graphite",
        color: "Graphite",
        colorHex: "#111111",
        sizes: defaultSizes,
        images: shoeImages("x1", "Graphite"),
      },
      {
        id: "x1-blueprint",
        color: "Blueprint",
        colorHex: "#C6FF00",
        sizes: defaultSizes.map((s) => ({ ...s, stock: Math.max(0, s.stock - 2) })),
        images: shoeImages("x1", "Blueprint"),
      },
      {
        id: "x1-chalk",
        color: "Chalk",
        colorHex: "#D9D9D9",
        sizes: defaultSizes.map((s) => ({ ...s, stock: Math.max(0, s.stock - 4) })),
        images: shoeImages("x1", "Chalk"),
      },
    ],
  },
  {
    id: "prod-flow",
    slug: "stride-flow",
    name: "Stride Flow",
    tagline: "Daily rotation, zero compromise",
    description:
      "A lifestyle silhouette with running-grade internals. Full-grain leather overlays sit atop the same Pebax midsole platform used in our performance line.",
    category: "lifestyle",
    price: 14500,
    sku: "SC-FLW-002",
    specs: {
      weight: "9.2 oz",
      drop: "10mm",
      stack: "28/18mm",
      upper: "Leather + mesh",
      midsole: "EVA + Pebax blend",
      outsole: "Rubber cupsole",
    },
    annotations: [
      {
        id: "upper",
        label: "UPPER",
        detail: "Full-grain leather",
        x: 170,
        y: 100,
        lineEndX: 130,
        lineEndY: 135,
      },
      {
        id: "midsole",
        label: "MIDSOLE",
        detail: "EVA/Pebax blend",
        x: 310,
        y: 125,
        lineEndX: 270,
        lineEndY: 168,
      },
      {
        id: "outsole",
        label: "OUTSOLE",
        detail: "Cupsole construction",
        x: 340,
        y: 198,
        lineEndX: 300,
        lineEndY: 182,
      },
    ],
    constructionPoints: [
      { label: "MATERIAL", value: "Full-grain leather with breathable mesh panels" },
      { label: "SUPPORT", value: "Internal heel counter, no external bulk" },
      { label: "DURABILITY", value: "Cupsole welt, resoleable construction" },
    ],
    variants: [
      {
        id: "flow-graphite",
        color: "Graphite",
        colorHex: "#111111",
        sizes: defaultSizes,
        images: shoeImages("flow", "Graphite"),
      },
      {
        id: "flow-steel",
        color: "Steel",
        colorHex: "#555555",
        sizes: defaultSizes,
        images: shoeImages("flow", "Steel"),
      },
    ],
  },
  {
    id: "prod-ridge",
    slug: "stride-ridge",
    name: "Stride Ridge",
    tagline: "Trail geometry, road manners",
    description:
      "Lug pattern mapped from 200 hours of trail telemetry. Vibram outsole with stone guard and a rock plate that flexes at the forefoot, not the midfoot.",
    category: "trail",
    price: 16500,
    sku: "SC-RDG-003",
    isLimited: true,
    specs: {
      weight: "10.4 oz",
      drop: "6mm",
      stack: "30/24mm",
      upper: "Ripstop + TPU",
      midsole: "Responsive EVA",
      outsole: "Vibram Megagrip",
    },
    annotations: [
      {
        id: "upper",
        label: "UPPER",
        detail: "Ripstop + TPU",
        x: 175,
        y: 98,
        lineEndX: 135,
        lineEndY: 132,
      },
      {
        id: "plate",
        label: "ROCK PLATE",
        detail: "Forefoot flex zone",
        x: 300,
        y: 140,
        lineEndX: 260,
        lineEndY: 170,
      },
      {
        id: "outsole",
        label: "LUGS",
        detail: "4.5mm Vibram",
        x: 345,
        y: 202,
        lineEndX: 305,
        lineEndY: 186,
      },
    ],
    constructionPoints: [
      { label: "MATERIAL", value: "Ripstop upper with welded TPU overlays" },
      { label: "SUPPORT", value: "Forefoot-flex rock plate" },
      { label: "DURABILITY", value: "Vibram Megagrip, 4.5mm lugs" },
    ],
    variants: [
      {
        id: "ridge-graphite",
        color: "Graphite",
        colorHex: "#111111",
        sizes: defaultSizes.map((s) => ({ ...s, stock: Math.max(0, s.stock - 3) })),
        images: shoeImages("ridge", "Graphite"),
      },
      {
        id: "ridge-hazard",
        color: "Trail Orange",
        colorHex: "#C6FF00",
        sizes: defaultSizes.map((s) => ({ ...s, stock: Math.min(s.stock, 2) })),
        images: shoeImages("ridge", "Trail Orange"),
      },
    ],
  },
  {
    id: "prod-lite",
    slug: "stride-lite",
    name: "Stride Lite",
    tagline: "Minimal upper, maximum breathability",
    description:
      "A single-piece knit upper with no overlays. Weight saved goes directly into midsole volume — more foam, same stack height.",
    category: "lifestyle",
    price: 12500,
    sku: "SC-LTE-004",
    specs: {
      weight: "8.1 oz",
      drop: "8mm",
      stack: "26/18mm",
      upper: "Single-piece knit",
      midsole: "Lightweight EVA",
      outsole: "Blown rubber",
    },
    annotations: [
      {
        id: "upper",
        label: "UPPER",
        detail: "Seamless knit",
        x: 185,
        y: 92,
        lineEndX: 145,
        lineEndY: 128,
      },
      {
        id: "midsole",
        label: "MIDSOLE",
        detail: "Lightweight EVA",
        x: 315,
        y: 118,
        lineEndX: 275,
        lineEndY: 162,
      },
      {
        id: "outsole",
        label: "OUTSOLE",
        detail: "Blown rubber",
        x: 348,
        y: 196,
        lineEndX: 308,
        lineEndY: 180,
      },
    ],
    constructionPoints: [
      { label: "MATERIAL", value: "Single-piece engineered knit" },
      { label: "SUPPORT", value: "Integrated knit heel counter" },
      { label: "DURABILITY", value: "Blown rubber outsole pods" },
    ],
    variants: [
      {
        id: "lite-chalk",
        color: "Chalk",
        colorHex: "#D9D9D9",
        sizes: defaultSizes,
        images: shoeImages("lite", "Chalk"),
      },
      {
        id: "lite-blueprint",
        color: "Blueprint",
        colorHex: "#C6FF00",
        sizes: defaultSizes,
        images: shoeImages("lite", "Blueprint"),
      },
    ],
  },
  {
    id: "prod-tempo",
    slug: "stride-tempo",
    name: "Stride Tempo",
    tagline: "Tempo-day responsiveness",
    description:
      "Nylon plate instead of carbon — more forgiving for daily speed work. Nylon weave upper with targeted stretch zones at the flex points.",
    category: "running",
    price: 15500,
    sku: "SC-TMP-005",
    isNew: true,
    specs: {
      weight: "8.4 oz",
      drop: "8mm",
      stack: "30/22mm",
      upper: "Nylon weave",
      midsole: "Pebax with nylon plate",
      outsole: "High-abrasion rubber",
    },
    annotations: [
      {
        id: "upper",
        label: "UPPER",
        detail: "Nylon weave",
        x: 178,
        y: 94,
        lineEndX: 138,
        lineEndY: 129,
      },
      {
        id: "plate",
        label: "PLATE",
        detail: "Nylon composite",
        x: 305,
        y: 135,
        lineEndX: 265,
        lineEndY: 166,
      },
      {
        id: "outsole",
        label: "OUTSOLE",
        detail: "High-abrasion rubber",
        x: 342,
        y: 199,
        lineEndX: 302,
        lineEndY: 183,
      },
    ],
    constructionPoints: [
      { label: "MATERIAL", value: "Nylon weave with stretch zones" },
      { label: "SUPPORT", value: "Nylon composite plate" },
      { label: "DURABILITY", value: "High-abrasion rubber outsole" },
    ],
    variants: [
      {
        id: "tempo-graphite",
        color: "Graphite",
        colorHex: "#111111",
        sizes: defaultSizes,
        images: shoeImages("tempo", "Graphite"),
      },
    ],
  },
  {
    id: "prod-base",
    slug: "stride-base",
    name: "Stride Base",
    tagline: "Foundation trail shoe",
    description:
      "Entry trail geometry without cutting corners. Same lug pattern as the Ridge, simplified upper construction for lower weight and price.",
    category: "trail",
    price: 13500,
    sku: "SC-BAS-006",
    specs: {
      weight: "11.2 oz",
      drop: "8mm",
      stack: "28/20mm",
      upper: "Mesh + suede",
      midsole: "Standard EVA",
      outsole: "Trail rubber",
    },
    annotations: [
      {
        id: "upper",
        label: "UPPER",
        detail: "Mesh + suede",
        x: 172,
        y: 96,
        lineEndX: 132,
        lineEndY: 131,
      },
      {
        id: "midsole",
        label: "MIDSOLE",
        detail: "Standard EVA",
        x: 308,
        y: 122,
        lineEndX: 268,
        lineEndY: 164,
      },
      {
        id: "outsole",
        label: "LUGS",
        detail: "3.5mm trail",
        x: 338,
        y: 200,
        lineEndX: 298,
        lineEndY: 184,
      },
    ],
    constructionPoints: [
      { label: "MATERIAL", value: "Mesh upper with suede heel wrap" },
      { label: "SUPPORT", value: "External TPU heel clip" },
      { label: "DURABILITY", value: "3.5mm trail lugs" },
    ],
    variants: [
      {
        id: "base-graphite",
        color: "Graphite",
        colorHex: "#111111",
        sizes: defaultSizes,
        images: shoeImages("base", "Graphite"),
      },
    ],
  },
];

export const accessories: Product[] = [
  {
    id: "acc-socks",
    slug: "stride-socks",
    name: "Stride Socks",
    tagline: "Merino blend, mapped cushioning",
    description: "Lightweight merino with zone-mapped cushioning under the ball and heel.",
    category: "lifestyle",
    price: 1800,
    sku: "SC-SCK-010",
    specs: {
      weight: "1.2 oz",
      drop: "—",
      stack: "—",
      upper: "Merino blend",
      midsole: "—",
      outsole: "—",
    },
    annotations: [],
    constructionPoints: [],
    variants: [
      {
        id: "socks-chalk",
        color: "Chalk",
        colorHex: "#D9D9D9",
        sizes: [{ size: "S", stock: 20 }, { size: "M", stock: 15 }, { size: "L", stock: 12 }],
        images: {
          front: "/images/products/accessory-socks.png",
          side: "/images/products/accessory-socks.png",
        },
      },
    ],
  },
  {
    id: "acc-tee",
    slug: "stride-tee",
    name: "Stride Tee",
    tagline: "Technical cotton, flatlock seams",
    description: "180gsm technical cotton with flatlock seams and a relaxed athletic cut.",
    category: "lifestyle",
    price: 4500,
    sku: "SC-TEE-011",
    specs: {
      weight: "5.6 oz",
      drop: "—",
      stack: "—",
      upper: "180gsm cotton",
      midsole: "—",
      outsole: "—",
    },
    annotations: [],
    constructionPoints: [],
    variants: [
      {
        id: "tee-graphite",
        color: "Graphite",
        colorHex: "#111111",
        sizes: [{ size: "S", stock: 8 }, { size: "M", stock: 10 }, { size: "L", stock: 6 }, { size: "XL", stock: 4 }],
        images: {
          front: "/images/products/accessory-tee.png",
          side: "/images/products/accessory-tee.png",
        },
      },
    ],
  },
];

export const allProducts = [...products, ...accessories];

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export const categories = [
  {
    slug: "running",
    name: "Running",
    description: "Race-day geometry and daily trainers",
    image: "/images/products/x1-side.png",
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    description: "Performance internals, everyday silhouettes",
    image: "/images/products/flow-side.png",
  },
  {
    slug: "trail",
    name: "Trail",
    description: "Lug patterns from trail telemetry",
    image: "/images/products/ridge-side.png",
  },
] as const;

export const sizeGuideData = {
  headers: ["US", "UK", "EU", "CM"],
  rows: [
    ["7", "6", "40", "25.0"],
    ["7.5", "6.5", "40.5", "25.4"],
    ["8", "7", "41", "25.8"],
    ["8.5", "7.5", "42", "26.2"],
    ["9", "8", "42.5", "26.6"],
    ["9.5", "8.5", "43", "27.0"],
    ["10", "9", "44", "27.4"],
    ["10.5", "9.5", "44.5", "27.8"],
    ["11", "10", "45", "28.2"],
    ["12", "11", "46", "29.0"],
  ],
  fitNotes: [
    { model: "X1 / Tempo", fit: "Snug race fit — size up 0.5 if between sizes" },
    { model: "Flow / Lite", fit: "True to size — standard width" },
    { model: "Ridge / Base", fit: "Roomy toe box — true to size for trail" },
  ],
};
