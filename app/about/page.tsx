import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Headphones, Phone, ShieldCheck, Zap } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

export const metadata: Metadata = {
  title: `About Us | ${BRAND_NAME}`,
  description: `Learn how ${BRAND_NAME} combines smart search technology with 24/7 human travel advisors to make booking transparent and effortless.`,
};

const STATS = [
  { value: "40M+", label: "Travelers" },
  { value: "20+", label: "Years Exp." },
  { value: "24/7", label: "Support" },
  { value: "1M+", label: "Partners" },
];

const VALUES = [
  {
    title: "Trust & Transparency",
    description:
      "No hidden fees, no surprise charges. The price you see is the price you pay, completely upfront.",
    icon: "shield" as const,
  },
  {
    title: "Smart Technology",
    description:
      "Our algorithms search thousands of routes in seconds to find you the absolute best deals available.",
    icon: "bolt" as const,
  },
  {
    title: "Human Support",
    description:
      "Technology is great, but sometimes you just need to talk to a person. Our experts are here 24/7.",
    icon: "support" as const,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Card + Overlapping Stats Bar */}
        <section className="mx-auto max-w-5xl px-4 pt-10 pb-8 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-border-warm bg-deep px-6 pt-14 pb-24 text-center shadow-[0_24px_60px_rgba(28,25,23,0.14)] sm:px-12 sm:pt-16 sm:pb-28">
            <div className="absolute inset-0">
              <Image
                src="/images/hero-flight.jpg"
                alt="Sunset horizon above the clouds"
                fill
                sizes="1024px"
                className="object-cover opacity-55"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0B2D3D]/88 via-[#10445A]/82 to-[#0D9488]/75" />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                Our Mission
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-card sm:text-5xl">
                Redefining the way you{" "}
                <span className="text-amber-300">travel.</span>
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-linen/80 sm:text-base">
                At {BRAND_NAME}, we believe that exploring the world
                shouldn&apos;t be complicated or overly expensive. We&apos;re on
                a mission to make flight booking transparent, accessible, and
                effortless.
              </p>
            </div>
          </div>

          {/* Overlapping 4-Metric Ribbon */}
          <div className="relative z-20 mx-auto -mt-14 max-w-3xl rounded-3xl border border-border-warm bg-card px-4 py-6 shadow-[0_16px_40px_rgba(28,25,23,0.09)] sm:px-8">
            <div className="grid grid-cols-2 gap-6 divide-y sm:grid-cols-4 sm:divide-y-0 sm:divide-x divide-border-warm">
              {STATS.map((stat) => (
                <div key={stat.label} className="pt-2 text-center sm:pt-0">
                  <p className="font-serif text-3xl font-semibold text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Why choose {BRAND_NAME}?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              We combine cutting-edge technology with real human expertise to
              deliver an unmatched travel booking experience.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {VALUES.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-border-warm bg-card p-7 transition-all hover:-translate-y-1 hover:border-terracotta/40 hover:shadow-[0_14px_32px_rgba(28,25,23,0.06)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border-warm bg-linen">
                  {item.icon === "shield" && (
                    <ShieldCheck className="h-5 w-5 text-sage" />
                  )}
                  {item.icon === "bolt" && (
                    <Zap className="h-5 w-5 text-terracotta" />
                  )}
                  {item.icon === "support" && (
                    <Headphones className="h-5 w-5 text-amber" />
                  )}
                </div>
                <h3 className="mt-5 font-serif text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/airlines"
              className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-card hover:bg-terracotta-hover transition-colors"
            >
              Browse Airline Guides
            </Link>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-full border border-border-warm bg-card px-6 py-3 text-sm font-semibold text-ink hover:bg-sand transition-colors"
            >
              <Phone className="h-4 w-4 text-terracotta" />
              <span className="font-mono">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </section>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
