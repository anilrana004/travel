import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { Trek } from "../data/treks";

interface TrekCardProps {
  trek: Trek;
  variant?: "default" | "compact";
  index?: number;
}

function difficultyClass(d: string): string {
  const map: Record<string, string> = {
    Easy: "trek-difficulty-easy",
    "Easy-Moderate": "trek-difficulty-easy",
    Moderate: "trek-difficulty-moderate",
    "Moderate-Difficult": "trek-difficulty-moderate",
    Difficult: "trek-difficulty-difficult",
    "Difficult-Extreme": "trek-difficulty-difficult",
    Extreme: "trek-difficulty-extreme",
  };
  return map[d] ?? "trek-difficulty-moderate";
}

function stateLabel(s: string): string {
  return s === "uttarakhand" ? "Uttarakhand" : "Himachal Pradesh";
}

export default function TrekCard({
  trek,
  variant = "default",
  index,
}: TrekCardProps) {
  const mi = index !== undefined ? `.${index + 1}` : "";
  const stars = Math.round(trek.rating);

  return (
    <div
      className="trek-card flex flex-col h-full group"
      data-ocid={`trek.card${mi}`}
    >
      {/* Image */}
      <div className="trek-card-img relative" style={{ aspectRatio: "4/3" }}>
        <img
          src={trek.image}
          alt={trek.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
        {/* Difficulty badge top-left */}
        <span
          className={`absolute top-2 left-2 ${difficultyClass(trek.difficulty)}`}
        >
          {trek.difficulty}
        </span>
        {/* State badge top-right */}
        <span className="absolute top-2 right-2 badge-orange text-[10px]">
          {stateLabel(trek.state)}
        </span>
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        {/* Rating row */}
        <div className="flex items-center gap-1 mb-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={11}
              className={
                i <= stars
                  ? "fill-[var(--ew-gold)] text-[var(--ew-gold)]"
                  : "fill-none text-[var(--ew-gold)]"
              }
            />
          ))}
          <span className="text-[11px] text-[var(--ew-text)] font-semibold ml-0.5">
            {trek.rating}
          </span>
          <span className="text-[11px] text-[var(--ew-gray-dark)] ml-0.5">
            ({trek.reviewCount})
          </span>
        </div>

        {/* Trek name */}
        <h3
          className="font-semibold text-[15px] leading-snug text-[var(--ew-text)] line-clamp-1 mb-0.5"
          style={{ color: "var(--ew-text)" }}
        >
          {trek.name}
        </h3>

        {/* Duration | State */}
        <p className="text-[12px] text-[var(--ew-gray-dark)] mb-2">
          {trek.duration} Days &nbsp;|&nbsp; {stateLabel(trek.state)}
        </p>

        {variant !== "compact" && (
          <p className="text-[11px] text-[var(--ew-gray-dark)] line-clamp-2 mb-2 flex-1">
            {trek.shortDesc}
          </p>
        )}

        {/* Price */}
        <div className="mb-2">
          <p className="text-[11px] text-[var(--ew-gray-dark)]">
            Starting from
          </p>
          <p className="trek-price text-[18px]">
            ₹{trek.price.toLocaleString("en-IN")}
          </p>
        </div>

        {/* View Details button */}
        <Link
          to="/treks/$slug"
          params={{ slug: trek.slug }}
          className="block text-center text-[13px] font-semibold border-2 border-[var(--ew-red)] text-[var(--ew-red)] rounded py-1.5 hover:bg-[var(--ew-red)] hover:text-white transition-colors"
          data-ocid={`trek.view_details_button${mi}`}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
