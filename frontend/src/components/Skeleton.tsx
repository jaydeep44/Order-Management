import React from "react";

export function MenuSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="menuLayout" aria-busy="true" aria-label="Loading menu">
      <div className="menuMain">
        <div className="skeleton skeletonLine short" />
        <div className="categoryTabs skeletonTabs">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div className="skeleton skeletonPill" key={idx} />
          ))}
        </div>
        <div className="menuGrid">
          {Array.from({ length: count }).map((_, idx) => (
            <div className="foodCard skeletonCard" key={idx}>
              <div className="skeleton skeletonImg" />
              <div className="foodCardBody">
                <div className="skeleton skeletonLine wide" />
                <div className="skeleton skeletonLine" />
                <div className="skeleton skeletonLine short" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="layoutSide">
        <div className="cartPanel">
          <div className="skeleton skeletonLine wide" />
          <div className="skeleton skeletonLine" />
          <div className="skeleton skeletonLine short" />
        </div>
      </aside>
    </div>
  );
}

export function OrderSkeleton() {
  return (
    <div className="timelineCard" aria-busy="true" aria-label="Loading order">
      <div className="skeleton skeletonLine wide" />
      <div className="skeleton skeletonLine" />
      <div className="skeleton skeletonLine short" />
    </div>
  );
}
