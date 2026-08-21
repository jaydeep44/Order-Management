import React, { useState } from "react";
import { FOOD_IMAGE_PLACEHOLDER } from "../lib/menuPresentation";

export function FoodImage({
  src,
  alt,
  className
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      className={className}
      src={failed || !src ? FOOD_IMAGE_PLACEHOLDER : src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
