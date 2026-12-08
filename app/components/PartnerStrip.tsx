import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_PARTNERS } from "../data/homepage";

function PartnerInsignia({ id }: { id: string }) {
  switch (id) {
    case "etihad":
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <path
            d="M5 21C12 18 21 12 31 6C25 14 19 20 10 23L5 21Z"
            fill="#A67C52"
          />
          <path d="M12 15C18 12 24 8 29 5L22 14L12 15Z" fill="#C9A26B" />
        </svg>
      );
    case "turkish":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <circle cx="16" cy="16" r="12" fill="#B91C1C" />
          <path
            d="M10 19C14 18 19 14 23 10C20 16 16 20 11 21L10 19Z"
            fill="#FFFDF9"
          />
        </svg>
      );
    case "saudia":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <circle cx="16" cy="16" r="12" stroke="#9A7B3E" strokeWidth="1.5" />
          <path d="M16 9V21M12 13L16 10L20 13M11 19L21 15M11 15L21 19" stroke="#9A7B3E" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "british":
      return (
        <svg viewBox="0 0 40 24" className="h-6 w-10" fill="none">
          <path d="M4 13C14 10 24 10 36 12C28 15 18 15 4 13Z" fill="#B91C1C" />
          <path d="M10 15C18 15 27 14 35 12C31 16 20 17 10 15Z" fill="#1E3A5F" />
        </svg>
      );
    case "emirates":
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <path
            d="M6 19C11 12 16 9 20 12C23 14 26 9 30 8M9 22C16 20 24 18 30 14"
            stroke="#B48A3E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "singapore":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <path
            d="M7 22C13 18 19 11 24 6C22 14 18 20 11 24L7 22Z"
            fill="#D4942A"
          />
          <path d="M14 13L25 7L19 16L14 13Z" fill="#E6B655" />
        </svg>
      );
    case "lufthansa":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <circle cx="16" cy="16" r="11.5" stroke="#1E3A5F" strokeWidth="1.8" />
          <path
            d="M9 17L23 13L18 18L22 20L9 17Z"
            fill="#1E3A5F"
          />
        </svg>
      );
    case "airfrance":
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <path d="M8 21L21 7H28L15 21H8Z" fill="#C81E1E" />
        </svg>
      );
    case "srilankan":
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <path d="M6 18C14 16 21 11 29 7C25 14 20 19 12 21L6 18Z" fill="#B91C1C" />
          <path d="M13 15L22 11L18 16L13 15Z" fill="#D97706" />
        </svg>
      );
    case "malaysia":
      return (
        <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
          <path d="M7 10L27 14L17 17L24 21L8 20L14 15L7 10Z" fill="#1E3A5F" />
          <path d="M15 11L27 14L18 16L15 11Z" fill="#B91C1C" />
        </svg>
      );
    case "qatar":
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <path
            d="M11 23C11 16 14 11 21 8C19 12 20 16 23 19C19 20 15 21 11 23Z"
            fill="#6D1D3A"
          />
          <path d="M16 10L24 6" stroke="#6D1D3A" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
          <path d="M16 6L26 23H6L16 6Z" fill="#991B1B" />
          <path d="M16 14L24 23H8L16 14Z" fill="#DC2626" />
        </svg>
      );
  }
}

export function PartnerStrip() {
  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="mx-auto max-w-7xl px-4 pt-10 pb-4 sm:px-6 lg:px-8"
    >
      <div className="relative rounded-3xl border border-border-warm bg-card px-5 py-6 sm:px-8 shadow-[0_2px_12px_rgba(28,25,23,0.03)]">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span
            id="partners-heading"
            className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-sand/70 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-secondary"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            Featured Partners
          </span>
          <div className="flex items-center gap-4">
            <p className="hidden sm:block text-xs text-ink-muted">
              Connecting travelers with global full-service &amp; regional carriers
            </p>
            <Link
              href="/airlines"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-terracotta-hover transition-colors"
            >
              <span>Explore airline guides</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12">
          {FEATURED_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              title={`${partner.name} • ${partner.region}`}
              className="group flex flex-col items-center justify-center rounded-2xl border border-transparent bg-linen/70 px-2 py-3.5 transition-all hover:border-border-warm hover:bg-sand/50"
            >
              <div className="transition-transform duration-200 group-hover:scale-110">
                <PartnerInsignia id={partner.id} />
              </div>
              <span className="mt-1.5 max-w-full truncate text-[10px] font-medium text-ink-muted group-hover:text-ink transition-colors">
                {partner.name.split(" ")[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
