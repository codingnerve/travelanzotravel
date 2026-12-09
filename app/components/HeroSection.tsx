"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowLeftRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Phone,
  PlaneLanding,
  PlaneTakeoff,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  PROMO_CODE,
  QUICK_ROUTE_PRESETS,
  type QuickRoutePreset,
} from "../data/homepage";

interface SearchResultPreview {
  airline: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  stops: string;
  fare: number;
  tag: string;
}

interface HeroSectionProps {
  airlineContext?: {
    name: string;
    code: string;
  };
  embedded?: boolean;
}

export function HeroSection({
  airlineContext,
  embedded = false,
}: HeroSectionProps) {
  const [tripType, setTripType] = useState<"return" | "one-way">("return");
  const [directOnly, setDirectOnly] = useState(false);
  const [leavingFrom, setLeavingFrom] = useState("");
  const [goingTo, setGoingTo] = useState("");
  const [departDate, setDepartDate] = useState("2026-12-08");
  const [returnDate, setReturnDate] = useState("2026-12-09");
  const [cabinClass, setCabinClass] = useState("Economy");
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<SearchResultPreview[] | null>(
    null
  );

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<{ from: string; to: string; label: string }>;
      if (!custom.detail) return;
      setLeavingFrom(custom.detail.from);
      setGoingTo(custom.detail.to);
      setActivePreset(custom.detail.label);
      setSearchResults(null);
    };
    window.addEventListener("travelanzo:prefill-route", handlePrefill);
    return () => {
      window.removeEventListener("travelanzo:prefill-route", handlePrefill);
    };
  }, []);

  const handlePresetClick = (preset: QuickRoutePreset) => {
    setLeavingFrom(preset.from);
    setGoingTo(preset.to);
    setActivePreset(preset.label);
    setSearchResults(null);
  };

  const handleSwap = () => {
    setLeavingFrom(goingTo);
    setGoingTo(leavingFrom);
    setActivePreset(null);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const classMultiplier =
      cabinClass === "First"
        ? 3.1
        : cabinClass === "Business"
        ? 2.2
        : cabinClass === "Premium Economy"
        ? 1.45
        : 1;
    const base = tripType === "return" ? 418 : 249;
    const adjusted = Math.round(base * classMultiplier);

    const results: SearchResultPreview[] = [
      {
        airline: airlineContext
          ? `${airlineContext.name} (${airlineContext.code}) • Direct/Partner`
          : "Delta / Partner Flex",
        departTime: "08:35 AM",
        arriveTime: "02:50 PM",
        duration: "6h 15m",
        stops: directOnly ? "Nonstop" : "Nonstop",
        fare: adjusted,
        tag: "Best value • Taxes included",
      },
      {
        airline: airlineContext
          ? `${airlineContext.name} Flex Fare`
          : "British Airways / Alliance",
        departTime: "01:20 PM",
        arriveTime: "08:05 PM",
        duration: "6h 45m",
        stops: directOnly ? "Nonstop" : "1 quick stop",
        fare: adjusted + 64,
        tag: "Flexible date change",
      },
      {
        airline: airlineContext
          ? `${airlineContext.name} / Alliance Cabin`
          : "Lufthansa / Star Partner",
        departTime: "06:40 PM",
        arriveTime: "07:10 AM+1",
        duration: "7h 30m",
        stops: directOnly ? "Nonstop" : "Overnight",
        fare: adjusted + 112,
        tag: "Extra legroom eligible",
      },
    ];
    setSearchResults(results);
  };

  const originLabel = leavingFrom.trim() || "Your Departure City";
  const destLabel = goingTo.trim() || "Destination Airport";

  return (
    <section
      id={embedded ? undefined : "top"}
      className={
        embedded
          ? "mx-auto max-w-7xl px-4 pt-6 pb-4 sm:px-6 lg:px-8"
          : "mx-auto max-w-7xl px-4 pt-5 pb-4 sm:px-6 lg:px-8"
      }
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-deep shadow-[0_24px_60px_rgba(28,25,23,0.14)]">
        {/* Atmospheric Warm Hero Photography */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-flight.jpg"
            alt="Commercial aircraft flying above sunlit golden clouds at dusk"
            fill
            preload={true}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2D3D]/85 via-[#114357]/60 to-[#0D9488]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D3D]/80 via-transparent to-[#0B2D3D]/25" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 px-5 pt-9 pb-7 sm:px-9 sm:pt-12 sm:pb-9 lg:px-12 lg:pt-14">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Headline & Quick Routes */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-md">
                <PlaneTakeoff className="h-3.5 w-3.5 text-amber-300" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-linen">
                  Premium Flight Booking
                </span>
                <span className="hidden sm:inline-block h-3 w-px bg-white/20" />
                <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Advisors online
                </span>
              </div>

              <h1 className="mt-5 max-w-2xl font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-card sm:text-5xl lg:text-[3.4rem]">
                Your Journey Deserves More Than Just a Booking.
              </h1>

              <p className="mt-4 max-w-xl text-lg font-medium leading-snug text-linen sm:text-xl">
                Travel Smarter. Travel Better. Travel with Confidence.
              </p>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-linen/85 sm:text-lg">
                Discover personalized travel solutions, thoughtfully selected
                flight and hotel options, and dedicated assistance at every
                step of your journey.
              </p>

              <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                TRAVELANZO TRAVEL TECHSOLUTIONS INC
              </p>

              {/* Quick route chips */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {QUICK_ROUTE_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.label;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handlePresetClick(preset)}
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? "border-amber-300 bg-amber-300/20 text-card shadow-sm"
                          : "border-white/20 bg-white/10 text-linen/90 backdrop-blur-sm hover:border-white/40 hover:bg-white/20"
                      }`}
                    >
                      <span>{preset.label}</span>
                      <span className="font-mono text-[10px] text-amber-200/90">
                        {preset.fromCode}→{preset.toCode}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Concierge Support Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/30 bg-white/15 p-5 sm:p-6 backdrop-blur-xl shadow-[0_16px_40px_rgba(12,53,71,0.25)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-card text-sage shadow-sm">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-serif text-lg font-semibold text-card">
                        Trusted booking support
                      </h2>
                      <p className="text-xs text-linen/80">
                        Transparent options before you choose
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3 Stat Tiles */}
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                    <p className="font-serif text-xl font-semibold text-card">
                      24/7
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-wider text-linen/75">
                      Live Support
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                    <p className="font-serif text-xl font-semibold text-card">
                      500+
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-wider text-linen/75">
                      Route Options
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                    <p className="font-serif text-xl font-semibold text-card">
                      Secure
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-wider text-linen/75">
                      Booking Help
                    </p>
                  </div>
                </div>

                {/* Bottom Human Help Strip */}
                <div className="mt-3.5 flex items-center gap-2.5 rounded-2xl border border-emerald-300/25 bg-emerald-950/45 px-4 py-3 text-xs font-medium text-emerald-100">
                  <Star className="h-4 w-4 shrink-0 fill-amber-300 text-amber-300" />
                  <span>Fast fare comparison with human help</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tactile Boarding-Pass Flight Search Widget */}
          <form
            id="flight-search"
            onSubmit={handleSearch}
            className="mt-8 rounded-[1.75rem] border border-border-warm bg-card p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
          >
            {/* Top Controls: Return / One-way & Direct flights */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 ticket-perforation">
              <div
                role="tablist"
                aria-label="Trip type"
                className="inline-flex rounded-full border border-border-warm bg-sand/70 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tripType === "return"}
                  onClick={() => setTripType("return")}
                  className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    tripType === "return"
                      ? "bg-terracotta text-card shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  Return
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tripType === "one-way"}
                  onClick={() => setTripType("one-way")}
                  className={`rounded-full px-5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    tripType === "one-way"
                      ? "bg-terracotta text-card shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  One-way
                </button>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-border-warm bg-linen px-4 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-terracotta/40 hover:text-ink">
                <input
                  type="checkbox"
                  checked={directOnly}
                  onChange={(e) => setDirectOnly(e.target.checked)}
                  className="sr-only"
                />
                <span>Direct flights only</span>
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                    directOnly
                      ? "border-terracotta bg-terracotta text-card"
                      : "border-ink-muted/50 bg-card"
                  }`}
                >
                  {directOnly && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </label>
            </div>

            {/* Inputs Grid */}
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-stretch">
              {/* Leaving From & Going To with Swap */}
              <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-5">
                <div className="rounded-2xl border border-border-warm bg-linen/70 px-4 py-2.5 transition-colors focus-within:border-terracotta focus-within:bg-card">
                  <label
                    htmlFor="leaving-from"
                    className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    <PlaneTakeoff className="h-3 w-3 text-terracotta" />
                    Leaving From
                  </label>
                  <input
                    id="leaving-from"
                    type="text"
                    value={leavingFrom}
                    onChange={(e) => {
                      setLeavingFrom(e.target.value);
                      setActivePreset(null);
                    }}
                    placeholder="City or Airport"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-ink placeholder:text-ink-muted/70 focus:outline-none"
                  />
                </div>

                {/* Swap Button */}
                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label="Swap departure and destination"
                  className="hidden sm:flex absolute left-1/2 top-1/2 z-10 h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border-warm bg-card text-ink-secondary shadow-sm transition-all hover:border-terracotta hover:text-terracotta hover:rotate-180 cursor-pointer"
                >
                  <ArrowLeftRight className="h-3.5 w-3.5" />
                </button>

                <div className="rounded-2xl border border-border-warm bg-linen/70 px-4 py-2.5 sm:pl-6 transition-colors focus-within:border-terracotta focus-within:bg-card">
                  <label
                    htmlFor="going-to"
                    className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    <PlaneLanding className="h-3 w-3 text-sage" />
                    Going To
                  </label>
                  <input
                    id="going-to"
                    type="text"
                    value={goingTo}
                    onChange={(e) => {
                      setGoingTo(e.target.value);
                      setActivePreset(null);
                    }}
                    placeholder="City or Airport"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-ink placeholder:text-ink-muted/70 focus:outline-none"
                  />
                </div>
              </div>

              {/* Depart Date */}
              <div className="md:col-span-2 rounded-2xl border border-border-warm bg-linen/70 px-3.5 py-2.5 transition-colors focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="depart-date"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Calendar className="h-3 w-3 text-terracotta" />
                  Depart
                </label>
                <input
                  id="depart-date"
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="mt-1 w-full bg-transparent font-mono text-xs font-semibold text-ink focus:outline-none"
                />
              </div>

              {/* Return Date */}
              <div
                className={`md:col-span-2 rounded-2xl border border-border-warm px-3.5 py-2.5 transition-colors ${
                  tripType === "one-way"
                    ? "bg-sand/40 opacity-55"
                    : "bg-linen/70 focus-within:border-terracotta focus-within:bg-card"
                }`}
              >
                <label
                  htmlFor="return-date"
                  className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <Calendar className="h-3 w-3 text-sage" />
                  Return
                </label>
                <input
                  id="return-date"
                  type="date"
                  disabled={tripType === "one-way"}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="mt-1 w-full bg-transparent font-mono text-xs font-semibold text-ink focus:outline-none disabled:cursor-not-allowed"
                />
              </div>

              {/* Cabin Class */}
              <div className="relative md:col-span-2 rounded-2xl border border-border-warm bg-linen/70 px-3.5 py-2.5 transition-colors focus-within:border-terracotta focus-within:bg-card">
                <label
                  htmlFor="cabin-class"
                  className="flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  <ChevronDown className="h-3 w-3 text-terracotta" />
                  Class
                </label>
                <select
                  id="cabin-class"
                  value={cabinClass}
                  onChange={(e) => setCabinClass(e.target.value)}
                  className="mt-1 w-full appearance-none bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  <option value="Economy">Economy</option>
                  <option value="Premium Economy">Premium Economy</option>
                  <option value="Business">Business</option>
                  <option value="First">First</option>
                </select>
              </div>

              {/* Search CTA */}
              <div className="md:col-span-1 flex">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-4 py-3.5 text-sm font-semibold text-card shadow-[0_6px_18px_rgba(200,90,50,0.28)] transition-all hover:bg-terracotta-hover active:scale-[0.99] cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                  <span className="md:hidden lg:inline">Search</span>
                </button>
              </div>
            </div>

            {/* Interactive Fare Preview Panel (shown after clicking Search) */}
            {searchResults && (
              <div className="mt-5 rounded-2xl border border-border-warm bg-linen p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-warm pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-terracotta" />
                      <h3 className="font-serif text-lg font-semibold text-ink">
                        Sample itinerary options: {originLabel} → {destLabel}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {tripType === "return" ? "Round trip" : "One-way"} •{" "}
                      {cabinClass} • Depart {departDate}
                      {tripType === "return" ? ` • Return ${returnDate}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSearchResults(null)}
                    aria-label="Close fare preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border-warm bg-card text-ink-secondary hover:text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 grid gap-3 lg:grid-cols-3">
                  {searchResults.map((item) => (
                    <div
                      key={item.airline}
                      className="flex flex-col justify-between rounded-2xl border border-border-warm bg-card p-4"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-ink">
                            {item.airline}
                          </span>
                          <span className="rounded-full bg-sage-soft px-2.5 py-0.5 font-mono text-[10px] font-medium text-sage">
                            {item.stops}
                          </span>
                        </div>
                        <div className="mt-2.5 flex items-center gap-2 font-mono text-sm font-semibold text-ink">
                          <span>{item.departTime}</span>
                          <span className="text-ink-muted">→</span>
                          <span>{item.arriveTime}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-ink-muted">
                          <Clock className="h-3 w-3" />
                          <span>{item.duration}</span>
                          <span>•</span>
                          <span>{item.tag}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-border-warm pt-3">
                        <div>
                          <span className="block font-mono text-[10px] uppercase text-ink-muted">
                            Est. fare
                          </span>
                          <span className="font-serif text-xl font-semibold text-ink">
                            ${item.fare}*
                          </span>
                        </div>
                        <a
                          href={PHONE_HREF}
                          className="inline-flex items-center gap-1.5 rounded-full bg-sage px-3.5 py-2 text-xs font-semibold text-card transition-colors hover:bg-deep"
                        >
                          <Phone className="h-3 w-3" />
                          Book by phone
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs text-ink-secondary">
                  Want unpublished flexible fares or multi-leg routing? Call{" "}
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
