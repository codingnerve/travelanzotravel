"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { BRAND_NAME, PHONE_DISPLAY } from "../data/homepage";

const FAQ_CATEGORIES = [
  {
    category: "Booking & Reservations",
    items: [
      {
        q: `How do I book a flight on ${BRAND_NAME}?`,
        a: `Use the search widget on our homepage or any airline guide page to enter your departure city, destination, travel dates, and cabin class. You can compare options online or call our 24/7 advisors at ${PHONE_DISPLAY} for live booking assistance.`,
      },
      {
        q: "Are taxes and fees included in the final price?",
        a: "Yes. We prioritize upfront pricing so standard carrier taxes and surcharges are displayed clearly before you confirm your reservation.",
      },
      {
        q: "Can I book a flight for someone else?",
        a: "Yes—simply enter the traveler's exact legal first and last name as shown on their government-issued ID or passport during the passenger details step.",
      },
    ],
  },
  {
    category: "Cancellations & Changes",
    items: [
      {
        q: "What is your cancellation policy?",
        a: "Cancellation eligibility depends on the airline and fare rules attached to your ticket. Many itineraries qualify for a 24-hour flexible cancellation window or travel credit—call our support desk before canceling so an advisor can check all options.",
      },
      {
        q: "How do I change the date of my flight?",
        a: `Contact our 24/7 support line at ${PHONE_DISPLAY} with your booking reference ready, and an advisor will review date-change availability and any applicable fare difference with the carrier.`,
      },
    ],
  },
];

export default function FaqPage() {
  const [openKey, setOpenKey] = useState<string | null>("Booking & Reservations-0");

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            Help Center
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-sm text-ink-secondary sm:text-base">
            Find answers to our most common questions below.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {FAQ_CATEGORIES.map((group) => (
            <section key={group.category}>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                {group.category}
              </h2>
              <div className="mt-4 space-y-3">
                {group.items.map((item, idx) => {
                  const key = `${group.category}-${idx}`;
                  const isOpen = openKey === key;
                  return (
                    <div
                      key={item.q}
                      className="overflow-hidden rounded-2xl border border-border-warm bg-card"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : key)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink hover:bg-linen/70 transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-terracotta transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-border-warm bg-linen/50 px-5 py-4 text-sm leading-relaxed text-ink-secondary">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom Still Have Questions CTA */}
        <div className="mt-12 rounded-[2rem] border border-border-warm bg-gradient-to-br from-[#0C3547] via-[#10475C] to-[#0E6B6B] p-8 text-center text-linen shadow-[0_18px_45px_rgba(12,53,71,0.16)] sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-card">
            Still have questions?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-linen/75">
            Our travel experts are available 24/7 to help you with booking,
            changes, and special requests.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-terracotta px-7 py-3 text-sm font-semibold text-card shadow-md hover:bg-terracotta-hover transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
