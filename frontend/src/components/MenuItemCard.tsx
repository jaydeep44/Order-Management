import React from "react";
import type { MenuItem } from "../types";
import { QuantityStepper } from "./QuantityStepper";
import { FoodImage } from "./FoodImage";
import { getItemPresentation } from "../lib/menuPresentation";

export function MenuItemCard({
  item,
  quantity,
  onQuantityChange
}: {
  item: MenuItem;
  quantity: number;
  onQuantityChange: (next: number) => void;
}) {
  const meta = getItemPresentation(item);

  return (
    <article className="foodCard" data-testid={`menu-item-${item.id}`}>
      <div className="foodCardMedia">
        <FoodImage className="foodCardImg" src={item.imageUrl} alt={item.name} />
      </div>
      <div className="foodCardBody">
        <div className="foodCardTop">
          <h3 className="foodCardTitle">{item.name}</h3>
          <span className="foodCardPrice">${item.price.amount.toFixed(2)}</span>
        </div>
        <p className="foodCardDesc">{item.description}</p>
        <div className="foodCardMeta">
          <span className="foodCardRating" aria-label={`Rated ${meta.rating} out of 5`}>
            ★ {meta.rating.toFixed(1)}
          </span>
          <span className="foodCardEta">{meta.eta}</span>
        </div>
        <div className="foodCardActions">
          <span className="foodCardPriceMobile">${item.price.amount.toFixed(2)}</span>
          <QuantityStepper value={quantity} onChange={onQuantityChange} />
        </div>
      </div>
    </article>
  );
}
