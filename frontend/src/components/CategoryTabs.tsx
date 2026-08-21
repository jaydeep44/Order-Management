import React from "react";
import { MENU_CATEGORIES, type MenuCategory } from "../lib/menuPresentation";

export function CategoryTabs({
  active,
  onChange
}: {
  active: MenuCategory;
  onChange: (category: MenuCategory) => void;
}) {
  return (
    <div className="categoryTabs" role="tablist" aria-label="Food categories">
      {MENU_CATEGORIES.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`categoryPill ${isActive ? "categoryPillActive" : ""}`}
            onClick={() => onChange(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
