import React from "react";
import Link from "next/link";
import {
  Calendar,
  ChevronRight,
  Headphones,
  Info,
  Phone,
  Search,
  Ticket,
  TrainFront,
} from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF, PROMO_CODE } from "../data/homepage";
import type { RailServicePageData } from "../data/rail";

function HighlightIcon({
  icon,
}: {
  icon: RailServicePageData["highlights"][number]["icon"];
}) {
  switch (icon) {
    case "search":
      return <Search className="h-4 w-4 text-terracotta" />;
    case "support":
      return <Headphones className="h-4 w-4 text-sage" />;
    case "calendar":
      return <Calendar className="h-4 w-4 text-terracotta" />;
    case "route":
      return <TrainFront className="h-4 w-4 text-sage" />;
  }
}

export function RailServiceView({ data }: { data: RailServicePageData }) {
  return (
    <div>
      {/* Fresh Coastal Gradient Rail Hero Banner */}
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
              href="/train-booking"
              className="hover:text-amber-200 transition-colors"
            >
              Rail
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-card">
              {data.breadcrumbLabel}
            </span>
          </nav>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                {data.eyebrow}
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-card sm:text-5xl">
                {data.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-linen/80">
                {data.heroSubtitle}
              </p>
            </div>

            {/* Right Rail Support Card */}
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="w-full max-w-xs rounded-3xl border border-white/15 bg-deep-elevated p-6 shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-card text-terracotta shadow-sm">
                  <Ticket className="h-5 w-5" />
                </div>
                <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-linen/60">
                  Rail Support
                </p>
                <a
                  href={PHONE_HREF}
                  className="mt-1.5 block font-mono text-2xl font-semibold text-card hover:text-amber-200 transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-start gap-7 lg:grid-cols-12">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-8">
            <article className="rounded-3xl border border-border-warm bg-card p-6 sm:p-8 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
                {data.cardTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {data.cardIntro}
              </p>
            </article>

            {/* 2 Highlight Cards */}
            <div className="grid gap-5 sm:grid-cols-2">
              {data.highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-border-warm bg-card p-6 transition-colors hover:border-terracotta/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border-warm bg-linen">
                    <HighlightIcon icon={item.icon} />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* How It Works */}
            <article className="rounded-3xl border border-border-warm bg-card p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink">
                How it works
              </h2>
              <div className="mt-5 space-y-3">
                {data.steps.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-center gap-4 rounded-2xl border border-border-warm/80 bg-linen/70 px-4 py-3.5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta font-mono text-xs font-bold text-card">
                      {idx + 1}
                    </span>
                    <p className="text-sm font-medium text-ink">{step}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5 lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border-warm bg-card p-6 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Ready to plan?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                Search rail options or call our travel desk for live booking
                help and schedule comparisons.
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
                when speaking with an advisor
              </p>
            </div>

            <div className="rounded-3xl border border-border-warm bg-card p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                <p className="text-xs font-semibold leading-relaxed text-ink">
                  {data.notice}
                </p>
              </div>
            </div>

            {/* Quick links to other rail services */}
            <div className="rounded-3xl border border-border-warm bg-card p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                More Rail Services
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { label: "Train Booking", href: "/train-booking" },
                  { label: "Train Deals", href: "/train-deals" },
                  { label: "Train Schedules", href: "/train-schedules" },
                  { label: "24/7 Train Support", href: "/train-support" },
                  { label: "Family Train Travel", href: "/family-train-travel" },
                  {
                    label: "Business Train Travel",
                    href: "/business-train-travel",
                  },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      link.href === `/${data.slug}`
                        ? "bg-terracotta text-card font-semibold"
                        : "border border-border-warm bg-linen text-ink-secondary hover:border-terracotta/40 hover:text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
