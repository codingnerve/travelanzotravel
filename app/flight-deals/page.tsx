"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

interface FlightDealCard {
  id: string;
  badge: string;
  badgeTone: "terracotta" | "amber" | "sage";
  from: string;
  city: string;
  region: "Europe" | "Asia" | "North America";
  price: string;
  image: string;
  alt: string;
}

const EXCLUSIVE_DEALS: FlightDealCard[] = [
  {
    id: "paris",
    badge: "HOT DEAL",
    badgeTone: "terracotta",
    from: "NEW YORK TO",
    city: "Paris",
    region: "Europe",
    price: "$345",
    image: "/images/deal-paris.jpg",
    alt: "Warm sunset skyline over Paris and the Eiffel Tower",
  },
  {
    id: "tokyo",
    badge: "WEEKEND SPECIAL",
    badgeTone: "amber",
    from: "SAN FRANCISCO TO",
    city: "Tokyo",
    region: "Asia",
    price: "$499",
    image: "/images/deal-tokyo.jpg",
    alt: "Vibrant evening lights at Shibuya Crossing in Tokyo",
  },
  {
    id: "rome",
    badge: "LAST MINUTE",
    badgeTone: "sage",
    from: "CHICAGO TO",
    city: "Rome",
    region: "Europe",
    price: "$389",
    image: "/images/deal-rome.jpg",
    alt: "Illuminated Colosseum arches in Rome at twilight",
  },
  {
    id: "vancouver",
    badge: "ROUND TRIP",
    badgeTone: "sage",
    from: "MIAMI TO",
    city: "Vancouver",
    region: "North America",
    price: "$447*",
    image: "/images/dest-vancouver.jpg",
    alt: "Vancouver waterfront harbor and mountains",
  },
  {
    id: "san-francisco",
    badge: "COAST TO COAST",
    badgeTone: "terracotta",
    from: "MIAMI TO",
    city: "San Francisco",
    region: "North America",
    price: "$370*",
    image: "/images/dest-san-francisco.jpg",
    alt: "Golden Gate Bridge in warm morning sunlight",
  },
  {
    id: "toronto",
    badge: "CITY BREAK",
    badgeTone: "amber",
    from: "MIAMI TO",
    city: "Toronto",
    region: "North America",
    price: "$317*",
    image: "/images/dest-toronto.jpg",
    alt: "Toronto skyline from Polson Pier at dusk",
  },
];

export default function FlightDealsPage() {
  const [regionFilter, setRegionFilter] = useState("All Destinations");

  const visibleDeals = useMemo(() => {
    if (regionFilter === "All Destinations") return EXCLUSIVE_DEALS;
    return EXCLUSIVE_DEALS.filter((deal) => deal.region === regionFilter);
  }, [regionFilter]);

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              Limited-Time Fares
            </span>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink">
              Exclusive Flight Deals
            </h1>
            <p className="mt-2 text-sm text-ink-secondary">
              Grab these limited-time offers before they&apos;re gone.
            </p>
          </div>

          <div>
            <label htmlFor="deal-region-filter" className="sr-only">
              Filter by destination region
            </label>
            <select
              id="deal-region-filter"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="rounded-2xl border border-border-warm bg-card px-4 py-2.5 text-xs font-semibold text-ink shadow-sm focus:border-terracotta focus:outline-none cursor-pointer"
            >
              <option value="All Destinations">All Destinations</option>
              <option value="Europe">Europe</option>
              <option value="Asia">Asia</option>
              <option value="North America">North America</option>
            </select>
          </div>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleDeals.map((deal) => (
            <article
              key={deal.id}
              className="group overflow-hidden rounded-3xl border border-border-warm bg-card transition-all duration-200 hover:-translate-y-1 hover:border-terracotta/45 hover:shadow-[0_16px_36px_rgba(28,25,23,0.08)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                <Image
                  src={deal.image}
                  alt={deal.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <span
                  className={`absolute top-3.5 left-3.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-card shadow-sm ${
                    deal.badgeTone === "terracotta"
                      ? "bg-terracotta"
                      : deal.badgeTone === "amber"
                      ? "bg-amber"
                      : "bg-sage"
                  }`}
                >
                  {deal.badge}
                </span>
              </div>

              <div className="flex items-end justify-between p-5">
                <div>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    {deal.from}
                  </span>
                  <h2 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                    {deal.city}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                    Starting At
                  </span>
                  <span className="font-serif text-2xl font-semibold text-terracotta">
                    {deal.price}
                  </span>
                </div>
              </div>

              <div className="border-t border-border-warm bg-linen/50 px-5 py-3.5 flex items-center justify-between gap-3">
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-ink hover:text-terracotta transition-colors"
                >
                  <span>Reserve fare</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sage hover:text-terracotta transition-colors"
                >
                  <Phone className="h-3 w-3" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
