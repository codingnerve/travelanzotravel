"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  PlaneTakeoff,
  Send,
  X,
} from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

const SUPPORT_FAQS = [
  {
    q: "How do I cancel my flight?",
    a: "You can cancel your flight directly through the 'Manage Booking' portal or by speaking with a 24/7 advisor. Cancellation fees depend on your specific airline's fare rules.",
  },
  {
    q: "What happens if my flight is delayed?",
    a: "We monitor flights 24/7. If your flight is delayed or canceled, we will automatically notify you and help rebook you on the next available option.",
  },
  {
    q: "Can I correct a name on my ticket?",
    a: "Minor name corrections (up to 3 letters) are usually free. Please call our 24/7 support line immediately to process the change before departure.",
  },
];

export default function SupportPage() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatSent, setChatSent] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            24/7 Traveler Support
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            We&apos;re here to help, 24/7.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Whether you have a question about your booking or need urgent
            assistance while traveling, our human experts are always ready.
          </p>
        </div>

        {/* 3 Support Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-3xl border border-border-warm bg-card p-7 text-center transition-all hover:-translate-y-1 hover:border-terracotta/40">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-terracotta/10 text-terracotta">
              <Phone className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-xl font-semibold text-ink">
              Call Us Now
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Speak directly with an agent. No hold times.
            </p>
            <a
              href={PHONE_HREF}
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-terracotta hover:text-terracotta-hover"
            >
              <span>{PHONE_DISPLAY}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-col items-center rounded-3xl border border-border-warm bg-card p-7 text-center transition-all hover:-translate-y-1 hover:border-terracotta/40">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sage-soft text-sage">
              <MessageCircle className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-xl font-semibold text-ink">
              Live Chat
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Chat instantly with our support team online.
            </p>
            <button
              type="button"
              onClick={() => {
                setChatOpen(true);
                setChatSent(false);
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-terracotta-hover cursor-pointer"
            >
              <span>Start Chat</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col items-center rounded-3xl border border-border-warm bg-card p-7 text-center transition-all hover:-translate-y-1 hover:border-terracotta/40">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-soft text-amber">
              <PlaneTakeoff className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-xl font-semibold text-ink">
              Manage Booking
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              Change dates, cancel, or upgrade flights.
            </p>
            <Link
              href="/booking"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-terracotta-hover"
            >
              <span>Go to My Trips</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Inline Live Chat Quick Panel */}
        {chatOpen && (
          <div className="mt-8 rounded-3xl border border-terracotta/40 bg-card p-6 shadow-md">
            <div className="flex items-center justify-between border-b border-border-warm pb-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <p className="font-serif text-lg font-semibold text-ink">
                  Connect with a 24/7 Support Advisor
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close chat panel"
                className="rounded-full p-1 text-ink-muted hover:bg-sand hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {chatSent ? (
              <p className="mt-4 text-sm text-sage font-medium">
                Thanks! An advisor has received your request. For urgent changes,
                please call{" "}
                <a href={PHONE_HREF} className="font-mono underline">
                  {PHONE_DISPLAY}
                </a>
                .
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (chatMessage.trim()) {
                    setChatSent(true);
                    setChatMessage("");
                  }
                }}
                className="mt-4 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  type="text"
                  required
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Describe your booking question or PNR..."
                  className="flex-1 rounded-xl border border-border-warm bg-linen px-4 py-2.5 text-sm text-ink focus:border-terracotta focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-terracotta px-5 py-2.5 text-sm font-semibold text-card hover:bg-terracotta-hover cursor-pointer"
                >
                  <span>Send</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        )}

        {/* Frequently Asked Questions Card */}
        <section className="mt-10 rounded-3xl border border-border-warm bg-card p-6 sm:p-9">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-border-warm">
            {SUPPORT_FAQS.map((item) => (
              <div key={item.q} className="py-5 first:pt-2 last:pb-2">
                <h3 className="text-sm font-semibold text-ink sm:text-base">
                  {item.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
