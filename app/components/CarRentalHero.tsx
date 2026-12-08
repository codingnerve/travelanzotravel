"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Calendar,
  Car,
  Check,
  Clock,
  MapPin,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  PROMO_CODE,
} from "../data/homepage";

const TIME_OPTIONS = [
  "08:00 AM",
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
];

interface FleetResult {
  category: string;
  sample: string;
  brand: string;
  transmission: string;
  seats: string;
  dailyRate: number;
}

interface CarRentalHeroProps {
  brandContext?: {
    brandName: string;
    code: string;
  };
  embedded?: boolean;
}

export function CarRentalHero({
  brandContext,
  embedded = false,
}: CarRentalHeroProps) {
  const [sameLocation, setSameLocation] = useState(true);
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [pickupDate, setPickupDate] = useState("2026-12-08");
  const [pickupTime, setPickupTime] = useState("10:00 AM");
  const [dropoffDate, setDropoffDate] = useState("2026-12-09");
  const [dropoffTime, setDropoffTime] = useState("10:00 AM");
  const [results, setResults] = useState<FleetResult[] | null>(null);

  useEffect(() => {
    const handlePrefillPickup = (event: Event) => {
      const custom = event as CustomEvent<{ location: string }>;
      if (!custom.detail?.location) return;
      setPickupLocation(custom.detail.location);
      setResults(null);
    };
    window.addEventListener("travelanzo:prefill-pickup", handlePrefillPickup);
    return () => {
      window.removeEventListener(
        "travelanzo:prefill-pickup",
        handlePrefillPickup
      );
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const labelBrand = brandContext ? brandContext.brandName : "Partner Fleet";
    setResults([
      {
        category: "Economy / Compact",
        sample: "Toyota Corolla or similar",
        brand: brandContext ? `${labelBrand} (${brandContext.code})` : "Budget / Alamo",
        transmission: "Automatic • Unlimited mi",
        seats: "5 seats",
        dailyRate: 39,
      },
      {
        category: "Midsize SUV",
        sample: "Nissan Rogue or similar",
        brand: brandContext ? `${labelBrand} (${brandContext.code})` : "Enterprise / Hertz",
        transmission: "AWD • Unlimited mi",
        seats: "5 seats",
        dailyRate: 58,
      },
      {
        category: "Premium Sedan",
        sample: "BMW 3 Series or similar",
        brand: brandContext ? `${labelBrand} (${brandContext.code})` : "Sixt / Avis",
        transmission: "Automatic • Express pickup",
        seats: "5 seats",
        dailyRate: 86,
      },
    ]);
  };

  const pickupLabel = pickupLocation.trim() || "Your Pick-up Location";

  return (
    <section
      id={embedded ? undefined : "top"}
      className="mx-auto max-w-7xl px-4 pt-5 pb-4 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-deep shadow-[0_24px_60px_rgba(28,25,23,0.14)]">
        {/* Scenic Mountain Highway Photography */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-cars.jpg"
            alt="Car driving along a scenic winding mountain highway"
            fill
            preload={true}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17211F]/92 via-[#1C2623]/75 to-[#271C16]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17211F]/90 via-transparent to-[#17211F]/40" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 px-5 pt-10 pb-7 sm:px-9 sm:pt-14 sm:pb-9 lg:px-12 lg:pt-16">
          <div className="max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
              <Car className="h-3.5 w-3.5 text-amber-300" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-linen">
                US Car Rental Platform
              </span>
            </div>

            {embedded ? (
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-card sm:text-5xl lg:text-[3.4rem]">
                Hit the road with top brands.
              </h2>
            ) : (
              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-card sm:text-5xl lg:text-[3.4rem]">
                Hit the road with top brands.
              </h1>
            )}

            <p className="mt-4 max-w-xl text-base leading-relaxed text-linen/85 sm:text-lg">
              Compare premium fleets, transparent pricing, and flexible pick-up
              locations across the country.
            </p>
          </div>

          {/* Car Rental Search Voucher Bar */}
          <form
            id="car-search"
            onSubmit={handleSearch}
            className="mt-8 rounded-[1.75rem] border border-border-warm bg-card p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
          >
            {/* Top Return-to-same-location toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 ticket-perforation">
              <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border-warm bg-linen px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-terracotta/40">
                <input
                  type="checkbox"
                  checked={sameLocation}
                  onChange={(e) => setSameLocation(e.target.checked)}
                  className="sr-only"
                />
                <span>Return to same location</span>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                    sameLocation
                      ? "border-terracotta bg-terracotta text-card"
                      : "border-ink-muted/50 bg-card"
                  }`}
                >
                  {sameLocation && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </label>

              <span className="text-xs text-ink-muted">
                Free advisor assistance at{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta hover:underline"
                >
                  {PHONE_DISPLAY}
                </a>
              </span>
            </div>

            {/* Pick-up (& optional Drop-off) Location Row */}
            <div
              className={`mt-4 grid gap-3 ${
                sameLocation ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              <div className="rounded-2xl border border-border-warm bg-linen/70 px-4 py-3 transition-colors focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="car-pickup-location"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <MapPin className="h-3 w-3 text-terracotta" />
                  Pick-up Location
                </label>
                <input
                  id="car-pickup-location"
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder="City, Airport, or Address"
                  className="mt-1 w-full bg-transparent text-sm font-medium text-ink placeholder:text-ink-muted/70 focus:outline-none"
                />
              </div>

              {!sameLocation && (
                <div className="rounded-2xl border border-border-warm bg-linen/70 px-4 py-3 transition-colors focus-within:border-terracotta focus-within:bg-card">
                  <label
                    htmlFor="car-dropoff-location"
                    className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    <MapPin className="h-3 w-3 text-sage" />
                    Drop-off Location
                  </label>
                  <input
                    id="car-dropoff-location"
                    type="text"
                    value={dropoffLocation}
                    onChange={(e) => setDropoffLocation(e.target.value)}
                    placeholder="Different City or Airport"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-ink placeholder:text-ink-muted/70 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Dates, Times & Search Button Row */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
              {/* Pick-up Date */}
              <div className="lg:col-span-3 rounded-2xl border border-border-warm bg-linen/70 px-4 py-2.5 focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="car-pickup-date"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Calendar className="h-3 w-3 text-terracotta" />
                  Pick-up Date
                </label>
                <input
                  id="car-pickup-date"
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="mt-1 w-full bg-transparent font-mono text-xs font-semibold text-ink focus:outline-none"
                />
              </div>

              {/* Pick-up Time */}
              <div className="lg:col-span-2 rounded-2xl border border-border-warm bg-linen/70 px-4 py-2.5 focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="car-pickup-time"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Clock className="h-3 w-3 text-terracotta" />
                  Time
                </label>
                <select
                  id="car-pickup-time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="mt-1 w-full appearance-none bg-transparent font-mono text-xs font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  {TIME_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Drop-off Date */}
              <div className="lg:col-span-3 rounded-2xl border border-border-warm bg-linen/70 px-4 py-2.5 focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="car-dropoff-date"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Calendar className="h-3 w-3 text-sage" />
                  Drop-off Date
                </label>
                <input
                  id="car-dropoff-date"
                  type="date"
                  value={dropoffDate}
                  onChange={(e) => setDropoffDate(e.target.value)}
                  className="mt-1 w-full bg-transparent font-mono text-xs font-semibold text-ink focus:outline-none"
                />
              </div>

              {/* Drop-off Time */}
              <div className="lg:col-span-2 rounded-2xl border border-border-warm bg-linen/70 px-4 py-2.5 focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="car-dropoff-time"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Clock className="h-3 w-3 text-sage" />
                  Time
                </label>
                <select
                  id="car-dropoff-time"
                  value={dropoffTime}
                  onChange={(e) => setDropoffTime(e.target.value)}
                  className="mt-1 w-full appearance-none bg-transparent font-mono text-xs font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  {TIME_OPTIONS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search CTA */}
              <div className="sm:col-span-2 lg:col-span-2 flex">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-5 py-3.5 text-sm font-semibold text-card shadow-[0_6px_18px_rgba(200,90,50,0.28)] transition-all hover:bg-terracotta-hover active:scale-[0.99] cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            {/* Sample Fleet Availability Drawer */}
            {results && (
              <div className="mt-5 rounded-2xl border border-border-warm bg-linen p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-terracotta" />
                      <h2 className="font-serif text-lg font-semibold text-ink">
                        Sample rental availability: {pickupLabel}
                      </h2>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      Pick-up {pickupDate} ({pickupTime}) → Drop-off{" "}
                      {dropoffDate} ({dropoffTime})
                      {!sameLocation && dropoffLocation.trim()
                        ? ` at ${dropoffLocation.trim()}`
                        : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResults(null)}
                    aria-label="Close car availability preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-warm bg-card text-ink-secondary hover:text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 grid gap-3 lg:grid-cols-3">
                  {results.map((car) => (
                    <div
                      key={car.category}
                      className="flex flex-col justify-between rounded-2xl border border-border-warm bg-card p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-ink">
                            {car.category}
                          </span>
                          <span className="rounded-full bg-sage-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-sage">
                            {car.seats}
                          </span>
                        </div>
                        <p className="mt-2 font-serif text-base font-semibold text-ink">
                          {car.sample}
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">
                          {car.brand} • {car.transmission}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3">
                        <div>
                          <span className="block font-mono text-[10px] uppercase text-ink-muted">
                            Est. daily rate
                          </span>
                          <span className="font-serif text-xl font-semibold text-ink">
                            ${car.dailyRate}
                            <span className="text-xs font-normal text-ink-muted">
                              /day*
                            </span>
                          </span>
                        </div>
                        <a
                          href={PHONE_HREF}
                          className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3.5 py-2 text-xs font-semibold text-card transition-colors hover:bg-deep"
                        >
                          <Phone className="h-3 w-3" />
                          Reserve
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs text-ink-secondary">
                  Need airport counter guidance, child seats, or long-term
                  rates? Call{" "}
                  <a
                    href={PHONE_HREF}
                    className="font-mono font-semibold text-terracotta underline underline-offset-2"
                  >
                    {PHONE_DISPLAY}
                  </a>{" "}
                  and mention code{" "}
                  <span className="rounded bg-amber-soft px-1.5 py-0.5 font-mono font-semibold text-ink">
                    {PROMO_CODE}
                  </span>
                  .
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
