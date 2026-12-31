"use client";

import { useState } from "react";

export function StarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = (hovered || value) >= star;
        return (
          <button
            key={star}
            type="button"
            aria-label={`${star} estrela${star !== 1 ? "s" : ""}`}
            aria-pressed={value === star}
            className={`min-h-[44px] min-w-[44px] text-3xl leading-none transition-colors ${filled ? "text-gold-500" : "text-olive-900/20"}`}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => onChange(star)}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}
