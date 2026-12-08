"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Phone, Users } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

export default function GroupTravelPage() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [passengers, setPassengers] = useState("10+");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 grid lg:grid-cols-12">
        {/* Left Atmospheric Photography Panel */}
        <div className="relative min-h-[320px] lg:col-span-5 lg:min-h-[640px] bg-deep">
          <Image
            src="/images/group-travel.jpg"
            alt="Group of friends hiking together in scenic mountain peaks"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2D3D]/85 via-[#0B2D3D]/25 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-8 sm:p-10 text-card">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-200 backdrop-blur-sm">
              <Users className="h-3.5 w-3.5" />
              Group Desk
            </span>
            <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Traveling with 10 or more?
            </h1>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-linen/85">
              Coordinate family reunions, destination weddings, corporate
              offsites, or team trips with dedicated group fare protection and
              flexible seat blocks.
            </p>
          </div>
        </div>

        {/* Right Request a Group Quote Form */}
        <div className="lg:col-span-7 flex items-center justify-center px-4 py-12 sm:px-10 lg:px-14">
          <div className="w-full max-w-lg rounded-3xl border border-border-warm bg-card p-6 sm:p-9 shadow-[0_14px_40px_rgba(28,25,23,0.06)]">
            {submitted ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                  Group quote requested
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  Thank you, <strong className="text-ink">{fullName}</strong>.
                  A dedicated group travel specialist will email{" "}
                  <strong className="text-ink">{email}</strong> within 24 hours.
                  Need immediate pricing? Call{" "}
                  <a
                    href={PHONE_HREF}
                    className="font-mono font-semibold text-terracotta underline"
                  >
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-border-warm bg-linen px-5 py-2.5 text-xs font-semibold text-ink hover:bg-sand cursor-pointer"
                >
                  Submit another quote
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
                    Request a Group Quote
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    Fill out the details below and a dedicated group travel
                    expert will contact you within 24 hours.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="group-from"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                    >
                      Leaving From
                    </label>
                    <input
                      id="group-from"
                      type="text"
                      required
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      placeholder="Origin City"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="group-to"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                    >
                      Going To
                    </label>
                    <input
                      id="group-to"
                      type="text"
                      required
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      placeholder="Destination City"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="group-date"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                    >
                      Departure Date
                    </label>
                    <input
                      id="group-date"
                      type="date"
                      required
                      value={departDate}
                      onChange={(e) => setDepartDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 font-mono text-xs text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="group-passengers"
                      className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                    >
                      Passengers
                    </label>
                    <input
                      id="group-passengers"
                      type="text"
                      value={passengers}
                      onChange={(e) => setPassengers(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 font-mono text-sm text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    Contact Details
                  </p>
                  <div className="mt-1.5 grid gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      aria-label="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      aria-label="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-2xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-card shadow-[0_6px_18px_rgba(200,90,50,0.25)] transition-colors hover:bg-terracotta-hover cursor-pointer"
                >
                  Submit Request
                </button>

                <p className="text-center text-xs text-ink-muted">
                  Prefer to speak directly?{" "}
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-1 font-mono font-semibold text-terracotta hover:underline"
                  >
                    <Phone className="h-3 w-3" />
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
