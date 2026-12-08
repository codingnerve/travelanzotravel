import React from "react";

interface TravelanzoLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function TravelanzoLogo({
  variant = "dark",
  className = "",
}: TravelanzoLogoProps) {
  const textColor = variant === "light" ? "text-card" : "text-ink";
  const accentColor =
    variant === "light" ? "text-amber-300" : "text-terracotta";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl border ${
          variant === "light"
            ? "border-white/20 bg-white/10"
            : "border-border-warm bg-sand/70"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Warm sun horizon */}
          <circle
            cx="21.5"
            cy="10.5"
            r="3.2"
            fill={variant === "light" ? "#E8A948" : "#C85A32"}
            opacity="0.88"
          />
          {/* Sweeping flight arc */}
          <path
            d="M5 20.5C10.5 19.5 14.5 16.5 23.5 9.5"
            stroke={variant === "light" ? "#FAF6F0" : "#1F4E46"}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="2.5 2.5"
          />
          {/* Paper-plane / aircraft silhouette */}
          <path
            d="M25.5 7.2L12.8 12.6L16.9 14.7L18.4 19.2L25.5 7.2Z"
            fill={variant === "light" ? "#FAF6F0" : "#1C1917"}
          />
        </svg>
      </span>
      <span className={`font-serif text-[19px] sm:text-[21px] font-semibold tracking-tight ${textColor}`}>
        travelanzo<span className={accentColor}>travel.com</span>
      </span>
    </span>
  );
}
