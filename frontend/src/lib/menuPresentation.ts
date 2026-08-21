import type { MenuItem } from "../types";

export type MenuCategory =
  | "All"
  | "Pizza"
  | "Burgers"
  | "Sushi"
  | "Healthy"
  | "Salads"
  | "Desserts"
  | "Drinks";

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Pizza",
  "Burgers",
  "Sushi",
  "Healthy",
  "Salads",
  "Desserts",
  "Drinks"
];

type Presentation = {
  category: Exclude<MenuCategory, "All">;
  rating: number;
  eta: string;
};

/** Display-only metadata keyed by known menu item ids (does not change API models). */
const PRESENTATION: Record<string, Presentation> = {
  "pizza-margherita": { category: "Pizza", rating: 4.8, eta: "20–30 min" },
  "burger-cheeseburger": { category: "Burgers", rating: 4.7, eta: "15–25 min" },
  "sushi-salmon-roll": { category: "Sushi", rating: 4.9, eta: "25–35 min" },
  "salad-caesar": { category: "Salads", rating: 4.6, eta: "15–20 min" }
};

const FALLBACK: Presentation = {
  category: "Healthy",
  rating: 4.5,
  eta: "20–30 min"
};

export function getItemPresentation(item: MenuItem): Presentation {
  return PRESENTATION[item.id] ?? FALLBACK;
}

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory,
  query: string
): MenuItem[] {
  const q = query.trim().toLowerCase();
  return items.filter((item) => {
    const meta = getItemPresentation(item);
    const matchesCategory = category === "All" || meta.category === category;
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      meta.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export const FOOD_IMAGE_PLACEHOLDER =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe8de"/>
          <stop offset="100%" stop-color="#ffd0c0"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="400" cy="260" r="70" fill="#ff7a45" opacity="0.9"/>
      <rect x="250" y="360" width="300" height="18" rx="9" fill="#c2410c" opacity="0.35"/>
      <rect x="300" y="400" width="200" height="14" rx="7" fill="#c2410c" opacity="0.25"/>
    </svg>`
  );
