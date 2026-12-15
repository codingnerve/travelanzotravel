"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Info, Mail, MapPin, Phone, Send } from "lucide-react";
import { TravelanzoLogo } from "./TravelanzoLogo";
import {
  BRAND_NAME,
  COMPANY_ADDRESS_LINE1,
  COMPANY_ADDRESS_LINE2,
  FOOTER_COLUMNS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SUPPORT_EMAIL,
} from "../data/homepage";

export function NewsletterAndFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact-footer"
      className="mt-auto bg-gradient-to-b from-[#0C3547] to-[#092938] text-linen pt-14 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter Card */}
        <div className="rounded-3xl border border-white/10 bg-deep-elevated p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-200">
                Traveler Dispatch
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-card sm:text-4xl">
                Get the best travel deals in your inbox.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-linen/75">
                Subscribe to our newsletter for exclusive airline offers, car
                rental discounts, and early access to holiday sales.
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="flex items-start gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-950/50 p-4 text-sm text-emerald-100">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <div>
                    <p className="font-semibold">You&apos;re on the list.</p>
                    <p className="mt-0.5 text-xs text-emerald-200/80">
                      Watch your inbox for seasonal fare alerts and subscriber
                      savings.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col gap-2.5 sm:flex-row sm:items-center rounded-2xl border border-white/15 bg-deep/80 p-1.5 focus-within:border-amber-300/60"
                >
                  <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
                    <Mail className="h-4 w-4 shrink-0 text-linen/50" />
                    <label htmlFor="newsletter-email" className="sr-only">
                      Enter your email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full bg-transparent text-sm text-card placeholder:text-linen/45 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-3 text-sm font-semibold text-card transition-colors hover:bg-terracotta-hover cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="mt-14 grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-3">
            <Link href="/" aria-label={`${BRAND_NAME} Home`} className="inline-block">
              <TravelanzoLogo variant="light" sizeClassName="h-11" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-linen/70">
              {BRAND_NAME} provides independent booking assistance for travelers
              looking to arrange flights, rent cars, compare fares, and get 24/7
              support during their journey.
            </p>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-6">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-sm font-semibold tracking-wide text-card">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-linen/65 transition-colors hover:text-amber-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Us Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-card">
              Contact Us
            </h3>
            <div className="mt-4 space-y-4">
              <a
                href={PHONE_HREF}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-deep-elevated/70 p-3 transition-colors hover:border-amber-300/40"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-terracotta/20 text-amber-200">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-linen/50">
                    CALL US 24/7
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-card">
                    {PHONE_DISPLAY}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-deep-elevated/70 p-3 transition-colors hover:border-amber-300/40"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-linen/80">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-linen/50">
                    EMAIL US
                  </span>
                  <span className="mt-0.5 block break-all text-xs font-medium text-card">
                    {SUPPORT_EMAIL}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-deep-elevated/70 p-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 text-linen/80">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-linen/50">
                    LOCATION
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-card">
                    {COMPANY_ADDRESS_LINE1}
                    <br />
                    {COMPANY_ADDRESS_LINE2}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Independent Service Disclaimer */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-deep-elevated/60 p-4 sm:p-5">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-300/15 text-amber-200">
              <Info className="h-4 w-4" />
            </span>
            <p className="text-xs leading-relaxed text-linen/70">
              <strong className="font-semibold text-card">
                Independent Service Disclaimer:
              </strong>{" "}
              {BRAND_NAME} is an online platform that helps users compare travel
              information and connect with booking support. We are not a licensed
              airline or car rental provider, nor do we provide our own flights
              or vehicles. While we aim to provide useful availability and deals,
              rates can change at any time and the cheapest rate cannot be
              guaranteed. We act solely as an independent intermediary.
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 text-xs text-linen/55 sm:flex-row">
          <p>&copy; 2026 {BRAND_NAME}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-linen transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-linen transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/cancellation-refund-policy" className="hover:text-linen transition-colors">
              Cancellation &amp; Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
