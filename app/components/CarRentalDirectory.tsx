"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Car, ChevronRight, Phone, Search, X } from "lucide-react";
import { CAR_RENTAL_PARTNERS } from "../data/cars";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

export function CarRentalDirectory() {
  const [query, setQuery] = useState("");

  const filteredPartners = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAR_RENTAL_PARTNERS;
    return CAR_RENTAL_PARTNERS.filter(
      (partner) =>
        partner.brandName.toLowerCase().includes(q) ||
        partner.code.toLowerCase().includes(q) ||
        partner.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs font-medium text-ink-muted"
      >
        <Link href="/" className="hover:text-terracotta transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-ink">Car Rentals</span>
      </nav>

      {/* Editorial Header */}
      <div className="mt-5 grid items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-sand/70 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
            Rental Partners
          </span>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl">
            Top car rental brands and guides
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            Browse our rental partners, compare vehicle fleets, and use the
            search above to find live car availability for your trip.
          </p>
        </div>
      </div>

      {/* 3-Tile Stat Strip */}
      <div className="mt-8 grid grid-cols-1 gap-3 rounded-3xl border border-border-warm bg-card p-3 sm:grid-cols-3 shadow-[0_4px_20px_rgba(28,25,23,0.04)]">
        <div className="rounded-2xl bg-linen/80 px-5 py-5 text-center">
          <p className="font-serif text-3xl font-semibold text-terracotta">
            Top
          </p>
          <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Rental Brands
          </p>
        </div>
        <div className="rounded-2xl bg-linen/80 px-5 py-5 text-center">
          <p className="font-serif text-3xl font-semibold text-sage">24/7</p>
          <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Booking Support
          </p>
        </div>
        <div className="rounded-2xl bg-linen/80 px-5 py-5 text-center">
          <p className="font-serif text-3xl font-semibold text-ink">Live</p>
          <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Vehicle Search
          </p>
        </div>
      </div>

      {/* Quick Filter Strip */}
      <div className="mt-7 flex flex-col gap-3 rounded-3xl border border-border-warm bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <label htmlFor="car-partner-filter" className="sr-only">
            Filter car rental brands
          </label>
          <input
            id="car-partner-filter"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter rental brands by name or code (e.g. Hertz, Enterprise, Sixt)..."
            className="w-full rounded-2xl border border-border-warm bg-linen/70 py-2.5 pr-10 pl-11 text-sm text-ink placeholder:text-ink-muted focus:border-terracotta focus:bg-card focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear rental brand filter"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-sand hover:text-ink cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="font-mono text-xs text-ink-muted">
            Showing{" "}
            <strong className="text-ink">{filteredPartners.length}</strong> of{" "}
            {CAR_RENTAL_PARTNERS.length}
          </span>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-sand/70 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-terracotta/40 hover:bg-sand"
          >
            <Phone className="h-3.5 w-3.5 text-terracotta" />
            <span className="font-mono">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>

      {/* 13 Rental Partner Cards */}
      {filteredPartners.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-border-warm bg-card p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-ink">
            No matching rental brands found
          </p>
          <p className="mt-2 text-sm text-ink-secondary">
            Reset your search or call{" "}
            <a
              href={PHONE_HREF}
              className="font-mono font-semibold text-terracotta underline underline-offset-2"
            >
              {PHONE_DISPLAY}
            </a>{" "}
            for immediate vehicle availability.
          </p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-card hover:bg-terracotta-hover cursor-pointer"
          >
            Show all brands
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredPartners.map((partner) => (
            <Link
              key={partner.slug}
              href={`/cars/${partner.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-border-warm bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-terracotta/50 hover:shadow-[0_14px_34px_rgba(28,25,23,0.07)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-12 min-w-12 items-center justify-center rounded-2xl border border-border-warm bg-sand/70 px-3 font-mono text-sm font-bold tracking-wider text-sage transition-colors group-hover:border-terracotta/40 group-hover:bg-terracotta/10 group-hover:text-terracotta">
                    {partner.code}
                  </span>
                  <span className="rounded-full border border-border-warm bg-linen px-3 py-1 text-[11px] font-medium text-ink-secondary">
                    {partner.coverage}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-ink group-hover:text-terracotta transition-colors">
                  {partner.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {partner.description}
                </p>
              </div>

              <div className="mt-6 pt-4 ticket-perforation">
                <div className="flex items-center justify-between gap-2 pt-2 text-xs font-semibold text-terracotta">
                  <span className="inline-flex items-center gap-1.5">
                    <Search className="h-3.5 w-3.5" />
                    <span>View guide and search cars</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-ink-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-terracotta">
                    <Car className="h-3.5 w-3.5" />
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
