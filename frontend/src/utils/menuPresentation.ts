import type { MenuItem } from "../types";

export type CategoryId =
  | "all"
  | "pizza"
  | "burgers"
  | "sushi"
  | "healthy"
  | "salads"
  | "desserts"
  | "drinks";

export type Category = {
  id: CategoryId;
  label: string;
};

export const CATEGORIES: Category[] = [
  { id: "all", label: "All" },
  { id: "pizza", label: "Pizza" },
  { id: "burgers", label: "Burgers" },
  { id: "sushi", label: "Sushi" },
  { id: "healthy", label: "Healthy" },
  { id: "salads", label: "Salads" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks", label: "Drinks" }
];

/** Presentation-only metadata for menu cards (does not change API models). */
const ITEM_META: Record<
  string,
  { category: CategoryId; rating: number; eta: string }
> = {
  "pizza-margherita": { category: "pizza", rating: 4.8, eta: "20–30 min" },
  "burger-cheeseburger": { category: "burgers", rating: 4.7, eta: "15–25 min" },
  "sushi-salmon-roll": { category: "sushi", rating: 4.9, eta: "25–35 min" },
  "salad-caesar": { category: "salads", rating: 4.6, eta: "15–20 min" }
};

export function getItemMeta(item: MenuItem) {
  return (
    ITEM_META[item.id] ?? {
      category: "all" as CategoryId,
      rating: 4.5,
      eta: "20–30 min"
    }
  );
}

export function itemMatchesCategory(item: MenuItem, category: CategoryId) {
  if (category === "all") return true;
  const meta = getItemMeta(item);
  if (meta.category === category) return true;
  if (category === "healthy" && meta.category === "salads") return true;
  return false;
}

export function itemMatchesQuery(item: MenuItem, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
  );
}

export const FOOD_PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe8dc"/>
          <stop offset="100%" stop-color="#ffd0bc"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="400" cy="260" r="70" fill="#ff7a45" opacity="0.9"/>
      <rect x="290" y="350" width="220" height="18" rx="9" fill="#c45a2c" opacity="0.35"/>
      <rect x="320" y="380" width="160" height="14" rx="7" fill="#c45a2c" opacity="0.25"/>
    </svg>`
  );
