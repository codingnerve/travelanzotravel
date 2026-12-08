"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock, Phone, ShieldCheck, X } from "lucide-react";
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  POPULAR_ROUTES,
  PROMO_CODE,
  type PopularRouteDeal,
} from "../data/homepage";

function FareMeter({ level }: { level: PopularRouteDeal["valueLevel"] }) {
  return (
    <div className="flex flex-col items-end gap-1" aria-hidden="true">
      <span className="text-[10px] font-semibold text-sage">▼</span>
      <div className="flex items-center gap-1">
        <span
          className={`h-2 w-2 rounded-full ${
            level === "great" ? "bg-sage" : "bg-sage/40"
          }`}
        />
        <span
          className={`h-2 w-2 rounded-full ${
            level === "good" ? "bg-amber" : "bg-amber/50"
          }`}
        />
        <span className="h-2 w-2 rounded-full bg-terracotta/40" />
      </div>
    </div>
  );
}

export function PopularRoutes() {
  const [selectedDeal, setSelectedDeal] = useState<PopularRouteDeal | null>(
    null
  );

  return (
    <section
      id="popular-routes"
      aria-labelledby="popular-routes-heading"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            Explore Deals
          </span>
          <h2
            id="popular-routes-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Popular flight routes
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-secondary sm:text-right">
          Based on recent searches, route demand, and flexible round-trip
          pricing.
        </p>
      </div>

      {/* 4 Route Cards */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {POPULAR_ROUTES.map((route) => (
          <article
            key={route.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border-warm bg-card transition-all duration-200 hover:-translate-y-1 hover:border-terracotta/45 hover:shadow-[0_16px_36px_rgba(28,25,23,0.08)]"
          >
            {/* Destination Photo */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
              <Image
                src={route.image}
                alt={route.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <span className="absolute top-3.5 left-3.5 rounded-full border border-white/30 bg-card/95 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink shadow-sm backdrop-blur-sm">
                {route.tripType}
              </span>
            </div>

            {/* Postcard / Ticket Content */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {route.city}
                  </h3>
                  <span className="font-serif text-2xl font-semibold text-ink">
                    {route.price}
                  </span>
                </div>

                <div className="mt-1 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium tracking-wide text-ink-muted">
                    {route.routeCode}
                  </span>
                  <span className="text-[11px] font-medium text-sage">
                    {route.valueLabel}
                  </span>
                </div>

                {/* Price Context Box */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-border-warm/80 bg-linen px-3.5 py-3">
                  <p className="text-xs leading-relaxed text-ink-secondary">
                    {route.usualRange}
                  </p>
                  <FareMeter level={route.valueLevel} />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedDeal(route)}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-card transition-colors hover:bg-terracotta-hover cursor-pointer"
              >
                <span>View deal</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Deal Detail Modal */}
      {selectedDeal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="deal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDeal(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border-warm bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 w-full bg-sand">
              <Image
                src={selectedDeal.image}
                alt={selectedDeal.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedDeal(null)}
                aria-label="Close deal details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 text-ink shadow-md hover:bg-card cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-card">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-amber-200">
                    {selectedDeal.tripType} • {selectedDeal.routeCode}
                  </span>
                  <h3
                    id="deal-modal-title"
                    className="font-serif text-2xl font-semibold"
                  >
                    {selectedDeal.fromCity} → {selectedDeal.toAirport}
                  </h3>
                </div>
                <span className="font-serif text-3xl font-semibold text-amber-200">
                  {selectedDeal.price}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-3 rounded-2xl border border-border-warm bg-linen p-4 text-xs text-ink-secondary">
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-terracotta" />
                  <span>{selectedDeal.flightDuration}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-sage" />
                  <span>{selectedDeal.airlineNote}</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {selectedDeal.usualRange} Speak directly with a{" "}
                {BRAND_NAME} advisor to lock in flexible dates or apply
                promo code{" "}
                <span className="rounded bg-amber-soft px-1.5 py-0.5 font-mono font-semibold text-ink">
                  {PROMO_CODE}
                </span>
                .
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={PHONE_HREF}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-card transition-colors hover:bg-terracotta-hover"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedDeal(null)}
                  className="inline-flex items-center justify-center rounded-full border border-border-warm bg-linen px-5 py-3 text-sm font-semibold text-ink hover:bg-sand cursor-pointer"
                >
                  Keep browsing
                </button>
              </div>
              <p className="mt-3 text-[11px] text-ink-muted">
                *Sample round-trip fares include taxes and fees; availability
                varies by travel dates and carrier inventory.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
