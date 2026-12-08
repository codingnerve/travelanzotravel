"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Phone, Plane, ShieldCheck } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

export default function BookingPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("Male");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
          Reservation Checkout
        </span>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Secure your booking
        </h1>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-12">
          {/* Left Passenger & Contact Form */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="rounded-3xl border border-border-warm bg-card p-8 text-center shadow-[0_8px_28px_rgba(28,25,23,0.05)]">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
                  <CheckCircle2 className="h-7 w-7" />
                </span>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                  Passenger details saved
                </h2>
                <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-ink-secondary">
                  Thank you, <strong className="text-ink">{firstName} {lastName}</strong>.
                  To finalize ticketing and confirm live fare availability for{" "}
                  <strong className="font-mono text-ink">DEL → DXB</strong>,
                  call our 24/7 booking desk or await our advisor confirmation at{" "}
                  <strong className="text-ink">{email}</strong>.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-card hover:bg-terracotta-hover transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    <span className="font-mono">Call {PHONE_DISPLAY}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-border-warm bg-linen px-5 py-3 text-xs font-semibold text-ink hover:bg-sand cursor-pointer"
                  >
                    Edit passenger details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1 Passenger Details */}
                <section className="rounded-3xl border border-border-warm bg-card p-6 sm:p-7 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-terracotta font-mono text-xs font-bold text-card">
                      1
                    </span>
                    <h2 className="font-serif text-xl font-semibold text-ink">
                      Passenger Details
                    </h2>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="passenger-first-name"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        First Name (As on ID)
                      </label>
                      <input
                        id="passenger-first-name"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="passenger-last-name"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Last Name
                      </label>
                      <input
                        id="passenger-last-name"
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="passenger-dob"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Date of Birth
                      </label>
                      <input
                        id="passenger-dob"
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 font-mono text-xs text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="passenger-gender"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Gender
                      </label>
                      <select
                        id="passenger-gender"
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Non-binary / Other">
                          Non-binary / Other
                        </option>
                      </select>
                    </div>
                  </div>
                </section>

                {/* 2 Contact Information */}
                <section className="rounded-3xl border border-border-warm bg-card p-6 sm:p-7 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage font-mono text-xs font-bold text-card">
                      2
                    </span>
                    <h2 className="font-serif text-xl font-semibold text-ink">
                      Contact Information
                    </h2>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-booking-email"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Email
                      </label>
                      <input
                        id="contact-booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Tickets will be sent here"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-booking-phone"
                        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                  </div>
                </section>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-6 py-4 text-sm font-semibold text-card shadow-[0_8px_24px_rgba(200,90,50,0.28)] transition-all hover:bg-terracotta-hover cursor-pointer"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Flight Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border-warm bg-card p-6 shadow-[0_8px_28px_rgba(28,25,23,0.06)]">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Flight Summary
              </h2>

              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="font-mono text-xl font-bold text-ink">
                  DEL
                </span>
                <div className="flex flex-1 items-center gap-2 px-2">
                  <span className="h-px flex-1 bg-border-warm" />
                  <Plane className="h-4 w-4 text-terracotta" />
                  <span className="h-px flex-1 bg-border-warm" />
                </div>
                <span className="font-mono text-xl font-bold text-ink">
                  DXB
                </span>
              </div>
              <p className="mt-1.5 text-xs text-ink-muted">
                Sat, Aug 15 • 1 Adult • Economy
              </p>

              <div className="mt-5 space-y-2.5 border-y border-border-warm py-4 text-xs">
                <div className="flex items-center justify-between text-ink-secondary">
                  <span>Flight Fare</span>
                  <span className="font-mono font-semibold text-ink">
                    $847.00
                  </span>
                </div>
                <div className="flex items-center justify-between text-ink-secondary">
                  <span>Taxes &amp; Fees</span>
                  <span className="font-mono font-semibold text-ink">
                    $53.55
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Total to pay
                </span>
                <span className="font-serif text-3xl font-semibold text-ink">
                  $900.55
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-2xl border border-border-warm bg-linen px-3.5 py-2.5 text-[11px] text-ink-secondary">
                <ShieldCheck className="h-4 w-4 shrink-0 text-sage" />
                <span>24/7 advisor assistance: {PHONE_DISPLAY}</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
