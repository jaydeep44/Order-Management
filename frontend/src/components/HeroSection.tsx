import React from "react";

export function HeroSection({
  searchValue,
  onSearchChange
}: {
  searchValue: string;
  onSearchChange: (value: string) => void;
}) {
  return (
    <section className="hero">
      <div className="heroContent">
        <p className="heroEyebrow">Delivered fresh to your door</p>
        <h1 className="heroTitle">Craving something delicious?</h1>
        <p className="heroSubtitle">
          Order your favorite meals from nearby kitchens — fast, fresh, and ready when you are.
        </p>
        <label className="heroSearch">
          <span className="srOnly">Search restaurants or dishes</span>
          <span className="heroSearchIcon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <path
                d="M20 20l-3.5-3.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search restaurants or dishes..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}
