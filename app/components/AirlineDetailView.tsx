"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Headphones,
  Luggage,
  Phone,
  Plane,
  PlaneTakeoff,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { HeroSection } from "./HeroSection";
import { AIRLINE_GUIDES, type AirlineGuide } from "../data/airlines";
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROMO_CODE,
} from "../data/homepage";

interface AirlineDetailViewProps {
  airline: AirlineGuide;
}

interface GuideSection {
  id: string;
  tocLabel: string;
  title: string;
  body: string;
  icon:
    | "plane"
    | "calendar"
    | "headset"
    | "briefcase"
    | "refresh"
    | "shield"
    | "luggage"
    | "checkin";
}

function SectionIcon({ icon }: { icon: GuideSection["icon"] }) {
  const cls = "h-4 w-4";
  switch (icon) {
    case "plane":
      return <Plane className={`${cls} text-terracotta`} />;
    case "calendar":
      return <Calendar className={`${cls} text-sage`} />;
    case "headset":
      return <Headphones className={`${cls} text-terracotta`} />;
    case "briefcase":
      return <Briefcase className={`${cls} text-sage`} />;
    case "refresh":
      return <RefreshCw className={`${cls} text-terracotta`} />;
    case "shield":
      return <ShieldAlert className={`${cls} text-amber`} />;
    case "luggage":
      return <Luggage className={`${cls} text-sage`} />;
    case "checkin":
      return <CheckCircle2 className={`${cls} text-terracotta`} />;
  }
}

function buildTailoredSections(airline: AirlineGuide): GuideSection[] {
  const isLowCost = airline.tier === "low-cost";
  const isCharter = airline.tier === "charter";
  const isRegional = airline.tier === "regional";
  const cabinsText = airline.cabinClasses.join(", ");

  return [
    {
      id: "why-book",
      tocLabel: `Why book ${airline.name} flights with ${BRAND_NAME}?`,
      title: `Why book ${airline.name} flights with ${BRAND_NAME}?`,
      icon: "plane",
      body: `${BRAND_NAME} helps travelers compare ${airline.name} (${airline.code}) itineraries alongside partner and competing carriers in one place. Review departure times, stops, cabin options (${cabinsText}), baggage details, and fare conditions before choosing a flight. For urgent help, call our travel advisors at ${PHONE_DISPLAY} for live support and fare guidance.`,
    },
    {
      id: "how-to-book",
      tocLabel: `How to book ${airline.name} flights`,
      title: `How to book ${airline.name} flights`,
      icon: "calendar",
      body: `Use the search bar above to enter your origin, destination, travel dates, and preferred cabin class. Filter for nonstop departures or compare multi-leg schedules operated by ${airline.name} across ${airline.region}. Prefer human assistance for multi-city routing or group seating? Call ${PHONE_DISPLAY} and mention code ${PROMO_CODE}.`,
    },
    {
      id: "manage-booking",
      tocLabel: `Manage your ${airline.name} booking`,
      title: `Manage your ${airline.name} booking`,
      icon: "headset",
      body: `After booking a ${airline.name} (${airline.code}) itinerary, keep your confirmation reference handy to review flight times, update contact details, or request special assistance. If your schedule shifts or you need help coordinating connecting flights, our 24/7 support desk can walk you through available options.`,
    },
    {
      id: "seat-selection",
      tocLabel: "Seat selection and upgrades",
      title: "Seat selection and upgrades",
      icon: "briefcase",
      body: isCharter
        ? `${airline.name} offers streamlined semi-private seating with generous legroom across its ${cabinsText} layout. Seat assignments can be reviewed during booking or ahead of departure with help from our travel desk.`
        : isLowCost
        ? `On ${airline.name} (${airline.code}), base fares often assign seats automatically at check-in, while preferred, extra-legroom, and upfront rows (${cabinsText}) can be selected for an added fee. Ask an advisor before finalizing if your group wants adjacent seats.`
        : `${airline.name} (${airline.code}) typically offers tiered seat selection across ${cabinsText}. Complimentary or discounted seat selection may depend on your fare family or loyalty tier—our advisors can verify seat maps and upgrade availability before you lock in your ticket.`,
    },
    {
      id: "change-policy",
      tocLabel: "Flight change policy",
      title: "Flight change policy",
      icon: "refresh",
      body: isLowCost
        ? `${airline.name} change rules vary by fare bundle. Basic promotional tickets may carry change fees plus any fare difference, while flexible bundles allow date or time adjustments with reduced penalties. Contact ${PHONE_DISPLAY} before departure to compare rebooking options.`
        : `${airline.name} flight change eligibility depends on the ticket class purchased. Main and flexible fares generally allow date or route modifications with fare difference rules, whereas basic economy tickets can carry restrictions. Call ${PHONE_DISPLAY} for quick assistance with schedule changes.`,
    },
    {
      id: "cancellation-policy",
      tocLabel: "Flight cancellation policy",
      title: "Flight cancellation policy",
      icon: "shield",
      body: `Cancellation terms for ${airline.name} (${airline.code}) depend on whether you selected a refundable or non-refundable fare, as well as applicable 24-hour booking rules on eligible routes. Non-refundable tickets may qualify for a future travel credit minus carrier fees. Speak with our team before canceling so no value is lost.`,
    },
    {
      id: "baggage-policies",
      tocLabel: "Baggage policies",
      title: "Baggage policies",
      icon: "luggage",
      body: isLowCost
        ? `As a low-cost carrier, ${airline.name} usually includes one personal item in its base fare, with overhead carry-on bags and checked luggage priced separately or bundled in higher tiers. Adding baggage early typically costs less than airport counter rates.`
        : isRegional
        ? `Because ${airline.name} operates regional aircraft on partner networks, overhead bin dimensions may be more compact than mainline jets, with gate-side valet check offered on smaller cabins. Standard carry-on and checked allowances generally follow the ticketing partner's fare rules.`
        : `${airline.name} (${airline.code}) baggage allowances vary by route (${airline.country} domestic vs. international) and cabin (${cabinsText}). Most standard fares include a carry-on and personal item, while checked bag inclusions depend on fare class. Always verify weight and size limits before heading to the airport.`,
    },
    {
      id: "check-in",
      tocLabel: "Check-in options",
      title: "Check-in options",
      icon: "checkin",
      body: `${airline.name} typically opens online and mobile app check-in 24 hours before scheduled departure (up to 48 hours on select international routes), letting you download a digital boarding pass. Travelers checking luggage, traveling with infants, or needing passport verification should arrive early at the ${airline.name} airport counter.`,
    },
  ];
}

export function AirlineDetailView({ airline }: AirlineDetailViewProps) {
  const sections = useMemo(() => buildTailoredSections(airline), [airline]);
  const tocItems = useMemo(
    () => [
      ...sections.map((s) => ({ id: s.id, label: s.tocLabel })),
      { id: "popular-routes", label: "Popular routes" },
    ],
    [sections]
  );

  const [activeSection, setActiveSection] = useState<string>("why-book");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Pick 8 other airlines starting right after the current airline for variety
  const currentIndex = AIRLINE_GUIDES.findIndex(
    (item) => item.flightSlug === airline.flightSlug
  );
  const rotatedPool = [
    ...AIRLINE_GUIDES.slice(currentIndex + 1),
    ...AIRLINE_GUIDES.slice(0, Math.max(0, currentIndex)),
  ];
  const otherAirlines = rotatedPool.slice(0, 8);

  useEffect(() => {
    const ids = [
      ...sections.map((s) => s.id),
      "popular-routes",
    ];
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

  const handleRouteChipClick = (from: string, to: string, label: string) => {
    window.dispatchEvent(
      new CustomEvent("travelanzo:prefill-route", {
        detail: { from, to, label },
      })
    );
    const searchEl = document.getElementById("flight-search");
    searchEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const faqs = [
    {
      q: `How do I find cheap ${airline.name} flights?`,
      a: `Compare flexible departure dates in the search box above, check midweek departures, and review nearby airports. You can also call our 24/7 booking desk at ${PHONE_DISPLAY} (mention code ${PROMO_CODE}) to check unpublished or flexible ${airline.name} (${airline.code}) itinerary combinations.`,
    },
    {
      q: `Can I change my ${airline.name} booking?`,
      a: `Most ${airline.name} tickets allow itinerary changes subject to fare rules and any difference in ticket price, while basic or promotional fares may carry change fees. Call ${PHONE_DISPLAY} before your scheduled flight so an advisor can check the lowest-cost modification option.`,
    },
    {
      q: `Are baggage fees included?`,
      a: `Baggage inclusions depend on your ${airline.name} fare class and route. Standard full-service fares often include a carry-on and select checked bags on international trips, whereas basic economy and low-cost fares may charge separately for carry-ons or checked luggage. Review your ticket breakdown before checkout.`,
    },
  ];

  return (
    <div id="top">
      {/* Fresh Coastal Gradient Carrier Banner */}
      <section className="bg-gradient-to-br from-[#0C3547] via-[#10475C] to-[#0E6B6B] text-linen border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-linen/65"
          >
            <Link href="/" className="hover:text-amber-200 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/airlines"
              className="hover:text-amber-200 transition-colors"
            >
              Airlines
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-card font-semibold">{airline.name}</span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                Airline Guide
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-card sm:text-5xl">
                {airline.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-linen/80">
                {airline.description} Search live fares, compare routes, and get
                booking support for your next trip.
              </p>
            </div>

            {/* Right Airline Code Stamp Card */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="w-full max-w-xs rounded-3xl border border-white/15 bg-deep-elevated p-6 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-linen/60">
                  Airline Code
                </p>
                <p className="mt-2 font-serif text-4xl font-semibold tracking-tight text-card">
                  {airline.code}
                </p>
                <div className="mt-4 inline-flex w-full items-center justify-between rounded-full bg-card px-4 py-2 text-xs font-semibold text-ink">
                  <span>{airline.country}</span>
                  <span className="font-mono text-[10px] uppercase text-sage">
                    {airline.region}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flight Search Hero Widget (same interactive search experience) */}
      <HeroSection
        embedded={true}
        airlineContext={{ name: airline.name, code: airline.code }}
      />

      {/* 3-Column Editorial Booking Guide */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left Sticky Contents Sidebar */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border-warm bg-card p-5 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted px-2">
                Contents
              </p>
              <nav aria-label="Guide sections" className="mt-3 space-y-1">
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
                {airline.name} flight booking guide
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {airline.name} flights can be searched directly on {BRAND_NAME}.
                Choose your origin, destination, dates, cabin class, and trip
                type, then compare available fares in one place. Our booking
                flow is designed for quick comparison, transparent pricing, and
                support when plans change.
              </p>
            </article>

            {/* 8 Guide Sections */}
            {sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className="scroll-mt-24 rounded-3xl border border-border-warm bg-card p-6 sm:p-8 transition-colors hover:border-terracotta/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border-warm bg-linen">
                  <SectionIcon icon={section.icon} />
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {section.body}
                </p>
              </article>
            ))}

            {/* Popular Routes Card */}
            <article
              id="popular-routes"
              className="scroll-mt-24 rounded-3xl border border-border-warm bg-card p-6 sm:p-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border-warm bg-linen">
                <PlaneTakeoff className="h-4 w-4 text-terracotta" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-ink">
                Popular routes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {BRAND_NAME} helps travelers compare {airline.name} options
                alongside other carriers. Click any popular route below to
                populate the flight search above, or call our travel advisors at{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline underline-offset-2"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                for live support and fare guidance.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {airline.popularRoutes.map((route) => (
                  <button
                    key={route.label}
                    type="button"
                    onClick={() =>
                      handleRouteChipClick(route.from, route.to, route.label)
                    }
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-border-warm bg-linen/70 px-4 py-3 text-left transition-all hover:border-terracotta/50 hover:bg-sand/70 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 text-xs font-semibold text-ink">
                      <PlaneTakeoff className="h-3.5 w-3.5 shrink-0 text-sage group-hover:text-terracotta transition-colors" />
                      <span>{route.label}</span>
                    </span>
                    <span className="font-mono text-[11px] font-medium text-ink-muted group-hover:text-terracotta">
                      {route.estimate}
                    </span>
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
            {/* Need Help Booking Card */}
            <div className="rounded-3xl border border-border-warm bg-card p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Need help booking?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                Speak with a travel advisor for route and fare assistance.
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

            {/* Other Popular Airlines */}
            <div className="rounded-3xl border border-border-warm bg-card p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Other popular airlines
              </h2>
              <div className="mt-4 space-y-2.5">
                {otherAirlines.map((other) => (
                  <Link
                    key={other.flightSlug}
                    href={`/flights/${other.flightSlug}`}
                    className="group flex items-center gap-3 rounded-2xl border border-border-warm/80 bg-linen/70 p-2.5 transition-all hover:border-terracotta/50 hover:bg-sand/70"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border-warm bg-card font-mono text-xs font-bold text-sage group-hover:text-terracotta">
                      {other.code}
                    </span>
                    <span className="truncate text-xs font-semibold text-ink group-hover:text-terracotta transition-colors">
                      {other.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Fare & Baggage Notice */}
            <div className="rounded-3xl border border-border-warm bg-card p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Luggage className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <p className="text-xs font-semibold text-ink">
                  Baggage and fare rules vary by ticket.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <p className="text-xs font-semibold text-ink">
                  Review conditions before checkout.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
