import React from "react";
import Image from "next/image";

import logo from "../../public/brand/travelanzo-travel-logo.png";

interface TravelanzoLogoProps {
  /**
   * "dark"  – logo sits directly on a light background (header, cards).
   * "light" – logo sits on a dark background, so it gets a white plate
   *           behind it to keep the navy wordmark legible (footer).
   */
  variant?: "dark" | "light";
  className?: string;
  /** Tailwind height classes for the logo image. */
  sizeClassName?: string;
  priority?: boolean;
}

export function TravelanzoLogo({
  variant = "dark",
  className = "",
  sizeClassName = "h-11 sm:h-14",
  priority = false,
}: TravelanzoLogoProps) {
  const image = (
    <Image
      src={logo}
      alt="TravelanzoTravel – Plan • Book • Explore"
      priority={priority}
      sizes="(min-width: 640px) 220px, 175px"
      className={`${sizeClassName} w-auto`}
    />
  );

  if (variant === "light") {
    return (
      <span
        className={`inline-flex select-none items-center rounded-2xl bg-white px-4 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.18)] ${className}`}
      >
        {image}
      </span>
    );
  }

  return (
    <span className={`inline-flex select-none items-center ${className}`}>
      {image}
    </span>
  );
}
