"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  Car,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Fuel,
  Gauge,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { CarRentalHero } from "./CarRentalHero";
import { CAR_RENTAL_PARTNERS, type CarRentalPartner } from "../data/cars";
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROMO_CODE,
} from "../data/homepage";

interface CarPartnerDetailViewProps {
  partner: CarRentalPartner;
}

interface CarGuideSection {
  id: string;
  tocLabel: string;
  title: string;
  body: string;
  icon:
    | "car"
    | "key"
    | "shield"
    | "fuel"
    | "gauge"
    | "toll"
    | "card"
    | "badge";
}

const POPULAR_PICKUP_LOCATIONS = [
  "Los Angeles Int'l (LAX)",
  "Miami Int'l (MIA)",
  "Orlando Int'l (MCO)",
  "Las Vegas Harry Reid (LAS)",
  "Denver Int'l (DEN)",
  "Atlanta Hartsfield (ATL)",
];

function CarSectionIcon({ icon }: { icon: CarGuideSection["icon"] }) {
  const cls = "h-4 w-4";
  switch (icon) {
    case "car":
      return <Car className={`${cls} text-terracotta`} />;
    case "key":
      return <KeyRound className={`${cls} text-sage`} />;
    case "shield":
      return <ShieldCheck className={`${cls} text-terracotta`} />;
    case "fuel":
      return <Fuel className={`${cls} text-sage`} />;
    case "gauge":
      return <Gauge className={`${cls} text-terracotta`} />;
    case "toll":
      return <Car className={`${cls} text-amber`} />;
    case "card":
      return <CreditCard className={`${cls} text-sage`} />;
    case "badge":
      return <BadgeCheck className={`${cls} text-terracotta`} />;
  }
}

function buildPartnerSections(partner: CarRentalPartner): CarGuideSection[] {
  const fleetList = partner.fleetTypes
    .map((item) => `${item.category} (${item.sampleModel})`)
    .join(", ");

  return [
    {
      id: "why-rent",
      tocLabel: `Why rent with ${partner.brandName}?`,
      title: `Why rent with ${partner.brandName}?`,
      icon: "car",
      body: `${BRAND_NAME} helps travelers compare ${partner.brandName} (${partner.code}) options alongside other major rental companies across ${partner.coverage}. Key advantages include ${partner.highlights.join("; ")}. Review vehicle capacities, insurance add-ons, mileage limits, and toll policies before confirming your reservation, or call ${PHONE_DISPLAY} for live booking support.`,
    },
    {
      id: "how-to-book",
      tocLabel: `How to book ${partner.brandName} cars`,
      title: `How to book ${partner.brandName} cars`,
      icon: "key",
      body: `Enter your pick-up location, travel dates, and pick-up/drop-off times in the search bar above to check live ${partner.brandName} vehicle availability across ${fleetList}. For one-way airport drop-offs, multi-week rentals, or special vehicle requests, call ${PHONE_DISPLAY} and mention code ${PROMO_CODE}.`,
    },
    {
      id: "manage-booking",
      tocLabel: `Manage your ${partner.brandName} booking`,
      title: `Manage your ${partner.brandName} booking`,
      icon: "shield",
      body: `Keep your ${partner.brandName} (${partner.code}) confirmation number accessible to review pick-up branch hours, update arrival flight numbers, or adjust return times. If your travel schedule changes, contacting our support desk early helps avoid late-return or no-show penalties.`,
    },
    {
      id: "insurance-waivers",
      tocLabel: "Insurance & Damage Waivers",
      title: "Insurance & Damage Waivers",
      icon: "card",
      body: `Depending on your rate package, ${partner.brandName} reservations may offer optional Collision Damage Waiver (CDW/LDW), Supplemental Liability Insurance, and Roadside Assistance at checkout or the rental counter. Check whether your personal auto policy or travel credit card already provides primary rental coverage before adding counter extras.`,
    },
    {
      id: "mileage-limitations",
      tocLabel: "Mileage limitations",
      title: "Mileage limitations",
      icon: "gauge",
      body: `Most standard airport and leisure rentals with ${partner.brandName} include unlimited mileage within the country or approved state regions, while specialty luxury trims, cargo vans, or promotional one-way rates may have daily mileage caps. Always review your rate summary for per-mile overage rules prior to pickup.`,
    },
    {
      id: "toll-management",
      tocLabel: "Toll management",
      title: "Toll management",
      icon: "toll",
      body: `${partner.brandName} branches in toll-heavy corridors typically equip vehicles with automated electronic toll transponders or license-plate billing programs. Convenience fees may apply on days a toll is incurred—or you can ask the counter about flat-rate daily toll passes or using your own compatible transponder where permitted.`,
    },
    {
      id: "fuel-policies",
      tocLabel: "Fuel policies",
      title: "Fuel policies",
      icon: "fuel",
      body: `The most transparent and widely chosen option with ${partner.brandName} is "Full-to-Full," where you pick up the car with a full tank and refuel nearby before returning it. Prepaid fuel packages and per-gallon counter refueling charges are also available if you prefer dropping the keys and heading straight to your gate.`,
    },
    {
      id: "age-driver-requirements",
      tocLabel: "Age & Driver requirements",
      title: "Age & Driver requirements",
      icon: "badge",
      body: `Drivers renting with ${partner.brandName} generally need a valid physical driver's license (plus an International Driving Permit if required) and a major credit card in the primary renter's name for the security deposit. Minimum rental age is typically 21 (25 for specialty/luxury classes), with young-driver surcharges applying under age 25 in most states.`,
    },
  ];
}

export function CarPartnerDetailView({ partner }: CarPartnerDetailViewProps) {
  const sections = useMemo(() => buildPartnerSections(partner), [partner]);
  const tocItems = useMemo(
    () => [
      ...sections.map((s) => ({ id: s.id, label: s.tocLabel })),
      { id: "popular-pickups", label: "Popular pick-up locations" },
    ],
    [sections]
  );

  const [activeSection, setActiveSection] = useState<string>("why-rent");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentIndex = CAR_RENTAL_PARTNERS.findIndex(
    (item) => item.slug === partner.slug
  );
  const rotatedPool = [
    ...CAR_RENTAL_PARTNERS.slice(currentIndex + 1),
    ...CAR_RENTAL_PARTNERS.slice(0, Math.max(0, currentIndex)),
  ];
  const otherBrands = rotatedPool.slice(0, 8);

  useEffect(() => {
    const ids = [...sections.map((s) => s.id), "popular-pickups"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleLocationClick = (location: string) => {
    window.dispatchEvent(
      new CustomEvent("travelanzo:prefill-pickup", {
        detail: { location },
      })
    );
    const searchEl = document.getElementById("car-search");
    searchEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const faqs = [
    {
      q: `How do I find cheap ${partner.brandName} rentals?`,
      a: `Compare airport vs. neighborhood pick-up locations, book early for peak holiday weekends, and check midweek rates in the search bar above. You can also call ${PHONE_DISPLAY} and mention code ${PROMO_CODE} to ask a ${BRAND_NAME} advisor about flexible rate packages.`,
    },
    {
      q: `Can I modify my ${partner.brandName} reservation?`,
      a: `Yes—most pay-later and flexible ${partner.brandName} reservations allow pick-up time, vehicle class, or return date updates prior to pick-up, subject to current rates. Call ${PHONE_DISPLAY} if your flight is delayed or your trip dates shift.`,
    },
    {
      q: `What documents do I need at the ${partner.brandName} counter?`,
      a: `Bring an unexpired physical driver's license matching the primary renter's name, your reservation confirmation, and a major credit card (or qualifying debit card where accepted) for the refundable security deposit.`,
    },
  ];

  return (
    <div id="top">
      {/* Fresh Coastal Gradient Rental Partner Banner */}
      <section className="bg-gradient-to-br from-[#0C3547] via-[#10475C] to-[#0E6B6B] text-linen border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-linen/65"
          >
            <Link href="/" className="hover:text-amber-200 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/cars"
              className="hover:text-amber-200 transition-colors"
            >
              Car Rentals
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-card">{partner.brandName}</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                Rental Partner Guide
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-card sm:text-5xl">
                {partner.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-linen/80">
                {partner.description} Search live availability, compare vehicle
                classes, and get booking support for your next road trip.
              </p>
            </div>

            {/* Right Partner Code Card */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="w-full max-w-xs rounded-3xl border border-white/15 bg-deep-elevated p-6 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-linen/60">
                  Partner Code
                </p>
                <p className="mt-2 font-serif text-4xl font-semibold tracking-tight text-card">
                  {partner.code}
                </p>
                <div className="mt-4 inline-flex w-full items-center justify-between rounded-full bg-card px-4 py-2 text-xs font-semibold text-ink">
                  <span>{partner.coverage}</span>
                  <span className="font-mono text-[10px] uppercase text-sage">
                    {partner.brandName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Car Rental Hero & Search Widget */}
      <CarRentalHero
        embedded={true}
        brandContext={{ brandName: partner.brandName, code: partner.code }}
      />

      {/* 3-Column Editorial Car Rental Guide */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left Sticky Contents Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border-warm bg-card p-5 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <p className="px-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Contents
              </p>
              <nav aria-label="Rental guide sections" className="mt-3 space-y-1">
                {tocItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setActiveSection(item.id)}
                      className={`block rounded-xl px-3 py-2 text-xs leading-snug transition-colors ${
                        isActive
                          ? "bg-sand font-semibold text-terracotta"
                          : "font-medium text-ink-secondary hover:bg-linen hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Center Editorial Guide Cards */}
          <div className="space-y-6 lg:col-span-6">
            {/* Intro Guide Card */}
            <article className="rounded-3xl border border-border-warm bg-card p-6 sm:p-8 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                {partner.brandName} car rental guide
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {partner.brandName} rentals can be searched directly on{" "}
                {BRAND_NAME}. Choose your pick-up and drop-off locations, travel
                dates, and vehicle class, then compare available rates in one
                place. Our booking flow is designed for quick comparison,
                transparent pricing, and support when your travel plans change.
              </p>

              {/* Fleet Class Snapshot */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {partner.fleetTypes.map((fleet) => (
                  <div
                    key={fleet.category}
                    className="rounded-2xl border border-border-warm bg-linen/70 p-3.5"
                  >
                    <p className="text-xs font-semibold text-ink">
                      {fleet.category}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      {fleet.sampleModel}
                    </p>
                    <p className="mt-2 font-serif text-lg font-semibold text-terracotta">
                      ${fleet.dailyRate}
                      <span className="font-sans text-[11px] font-normal text-ink-muted">
                        /day*
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* 8 Policy & Guide Sections */}
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-3xl border border-border-warm bg-card p-6 sm:p-8 transition-colors hover:border-terracotta/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border-warm bg-linen">
                  <CarSectionIcon icon={section.icon} />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {section.body}
                </p>
              </article>
            ))}

            {/* Popular Pick-up Locations Card */}
            <article
              id="popular-pickups"
              className="scroll-mt-24 rounded-3xl border border-border-warm bg-card p-6 sm:p-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border-warm bg-linen">
                <MapPin className="h-4 w-4 text-terracotta" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
                Popular pick-up locations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                We help travelers compare {partner.brandName} options alongside
                other rental companies. Click any major airport hub below to
                populate the search bar above, or call our booking advisors at{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline underline-offset-2"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                for live support and guidance.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {POPULAR_PICKUP_LOCATIONS.map((location) => (
                  <button
                    key={location}
                    type="button"
                    onClick={() => handleLocationClick(location)}
                    className="group flex items-center gap-2.5 rounded-2xl border border-border-warm bg-linen/70 px-4 py-3 text-left text-xs font-semibold text-ink transition-all hover:border-terracotta/50 hover:bg-sand/70 cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-sage group-hover:text-terracotta transition-colors" />
                    <span className="truncate">{location}</span>
                  </button>
                ))}
              </div>
            </article>

            {/* Quick Answers Accordion */}
            <article className="rounded-3xl border border-border-warm bg-card p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                Quick answers
              </h2>
              <div className="mt-5 space-y-3">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="overflow-hidden rounded-2xl border border-border-warm bg-linen/60"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-xs font-semibold text-ink hover:bg-sand/50 transition-colors cursor-pointer sm:text-sm"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-terracotta transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-border-warm/80 bg-card px-4 py-3.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="space-y-6 lg:col-span-3 lg:sticky lg:top-24">
            {/* Need Help Booking */}
            <div className="rounded-3xl border border-border-warm bg-card p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Need help booking?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                Speak with a travel advisor for vehicle and rate assistance.
              </p>
              <a
                href={PHONE_HREF}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-card shadow-[0_6px_18px_rgba(200,90,50,0.25)] transition-all hover:bg-terracotta-hover"
              >
                <Phone className="h-4 w-4" />
                <span className="font-mono">Call {PHONE_DISPLAY}</span>
              </a>
              <p className="mt-3 text-center text-[11px] text-ink-muted">
                Mention{" "}
                <span className="rounded bg-amber-soft px-1.5 py-0.5 font-mono font-semibold text-ink">
                  {PROMO_CODE}
                </span>{" "}
                for assisted savings
              </p>
            </div>

            {/* Other Popular Brands */}
            <div className="rounded-3xl border border-border-warm bg-card p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Other popular brands
              </h2>
              <div className="mt-4 space-y-2.5">
                {otherBrands.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/cars/${other.slug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-border-warm/80 bg-linen/70 p-2.5 transition-all hover:border-terracotta/50 hover:bg-sand/70"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-card font-mono text-xs font-bold text-sage group-hover:text-terracotta">
                      {other.code}
                    </span>
                    <span className="truncate text-xs font-semibold text-ink group-hover:text-terracotta transition-colors">
                      {other.brandName}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Driver & Rental Conditions Notice */}
            <div className="rounded-3xl border border-border-warm bg-card p-5 space-y-3">
              <div className="flex items-start gap-3">
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <p className="text-xs font-semibold text-ink">
                  Age and driver requirements apply.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <p className="text-xs font-semibold text-ink">
                  Review rental conditions before checkout.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
