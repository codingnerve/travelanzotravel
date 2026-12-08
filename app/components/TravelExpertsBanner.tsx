"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Copy, Info, Phone } from "lucide-react";
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROMO_CODE,
} from "../data/homepage";

export function TravelExpertsBanner() {
  const [copied, setCopied] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard is unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="travel-experts"
      aria-labelledby="travel-experts-heading"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-visible rounded-[2rem] border border-border-warm bg-card shadow-[0_14px_40px_rgba(28,25,23,0.06)]">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* Left Visual Collage: Reef Adventure + Human Advisor Portrait */}
          <div className="relative lg:col-span-4">
            <div className="relative h-52 w-full overflow-hidden rounded-t-[2rem] lg:h-full lg:min-h-[210px] lg:rounded-l-[2rem] lg:rounded-tr-none bg-sand">
              <Image
                src="/images/expert-diving.jpg"
                alt="Scuba diver swimming peacefully beside sunlit tropical reef fish"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/15" />
            </div>

            {/* Overlapping Real Human Advisor Portrait */}
            <div className="absolute -bottom-7 left-6 z-10 lg:top-1/2 lg:bottom-auto lg:left-auto lg:-right-10 lg:-translate-y-1/2">
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-card bg-sand shadow-lg sm:h-28 sm:w-28">
                <Image
                  src="/images/advisor-portrait.jpg"
                  alt={`Friendly ${BRAND_NAME} travel advisor ready to assist 24/7`}
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
              </div>
              <span
                title="Live Advisor Online"
                className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-card bg-sage"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
              </span>
            </div>
          </div>

          {/* Center Copy & Interactive HELLO50 Code */}
          <div className="px-6 pt-8 pb-6 sm:px-8 lg:col-span-6 lg:py-8 lg:pl-14 lg:pr-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-sage">
              Concierge Desk • 24/7
            </span>
            <h2
              id="travel-experts-heading"
              className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]"
            >
              Your trip. Designed by our 24/7 travel experts
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              Enjoy personalized planning with real human support. Call Our
              Travel Experts 24/7. Call{" "}
              <a
                href={PHONE_HREF}
                className="font-mono font-semibold text-ink underline decoration-terracotta/50 underline-offset-2 hover:text-terracotta"
              >
                {PHONE_DISPLAY}
              </a>{" "}
              and say{" "}
              <button
                type="button"
                onClick={handleCopyCode}
                title="Click to copy promo code"
                className="inline-flex items-center gap-1 rounded-md border border-amber/30 bg-amber-soft px-2 py-0.5 font-mono text-xs font-semibold text-ink transition-colors hover:bg-amber/20 cursor-pointer"
              >
                <span>{PROMO_CODE}</span>
                {copied ? (
                  <Check className="h-3 w-3 text-sage" />
                ) : (
                  <Copy className="h-3 w-3 text-ink-muted" />
                )}
              </button>{" "}
              to save.
              <span className="relative inline-block align-middle ml-1.5">
                <button
                  type="button"
                  onClick={() => setShowInfo((prev) => !prev)}
                  aria-label="Offer details for HELLO50"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full text-ink-muted hover:bg-sand hover:text-ink cursor-pointer"
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
                {showInfo && (
                  <span className="absolute bottom-7 left-1/2 z-20 w-60 -translate-x-1/2 rounded-xl border border-border-warm bg-card p-3 text-left text-xs leading-relaxed text-ink-secondary shadow-lg">
                    Mention code <strong className="text-ink">{PROMO_CODE}</strong>{" "}
                    when calling our booking desk for eligible savings on
                    assisted itineraries.
                  </span>
                )}
              </span>
            </p>
            {copied && (
              <p className="mt-1.5 text-xs font-medium text-sage">
                Promo code {PROMO_CODE} copied — mention it on your call.
              </p>
            )}
          </div>

          {/* Right Call Button */}
          <div className="px-6 pb-7 lg:col-span-2 lg:flex lg:justify-end lg:py-8 lg:pr-8 lg:pl-0">
            <a
              href={PHONE_HREF}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-card shadow-[0_8px_20px_rgba(200,90,50,0.28)] transition-all hover:bg-terracotta-hover hover:-translate-y-0.5 lg:w-auto"
            >
              <Phone className="h-4 w-4" />
              <span>Call us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
