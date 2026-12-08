"use client";

import React, { useState } from "react";
import { Accessibility, Check, CheckCircle2, Info, Phone } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

const ASSISTANCE_OPTIONS = [
  "Wheelchair (to ramp)",
  "Wheelchair (to seat)",
  "Hearing Impaired Support",
  "Visually Impaired Support",
  "Service Animal",
  "Medical Equipment (CPAP)",
];

export default function SpecialAssistancePage() {
  const [pnr, setPnr] = useState("");
  const [lastName, setLastName] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pnr.trim() || !lastName.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-border-warm bg-card text-sage shadow-sm">
            <Accessibility className="h-6 w-6" />
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-ink">
            Accessible Travel for Everyone
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            We are committed to making your journey comfortable. Let us know
            how we can assist you.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-border-warm bg-card p-6 sm:p-9 shadow-[0_14px_40px_rgba(28,25,23,0.06)]">
          {submitted ? (
            <div className="py-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
                <CheckCircle2 className="h-7 w-7" />
              </span>
              <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                Assistance request logged
              </h2>
              <p className="mt-2 max-w-md mx-auto text-sm leading-relaxed text-ink-secondary">
                We have noted your special assistance request for booking{" "}
                <strong className="font-mono text-ink">{pnr.toUpperCase()}</strong>{" "}
                ({lastName}). Please call{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                if your departure is within 48 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-border-warm bg-linen px-5 py-2.5 text-xs font-semibold text-ink hover:bg-sand cursor-pointer"
              >
                Update request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-border-warm pb-4">
                <h2 className="font-serif text-xl font-semibold text-ink">
                  Request Assistance for an Existing Booking
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="assistance-pnr"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Booking Reference (PNR)
                  </label>
                  <input
                    id="assistance-pnr"
                    type="text"
                    required
                    value={pnr}
                    onChange={(e) => setPnr(e.target.value)}
                    placeholder="e.g. X7B9Q2"
                    className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 font-mono text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="assistance-last-name"
                    className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                  >
                    Passenger Last Name
                  </label>
                  <input
                    id="assistance-last-name"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink focus:border-terracotta focus:bg-card focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  Select Required Assistance
                </p>
                <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                  {ASSISTANCE_OPTIONS.map((option) => {
                    const checked = selected.includes(option);
                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-xs font-medium transition-colors ${
                          checked
                            ? "border-terracotta bg-sand/70 text-ink"
                            : "border-border-warm bg-linen/50 text-ink-secondary hover:border-terracotta/40"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOption(option)}
                          className="sr-only"
                        />
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? "border-terracotta bg-terracotta text-card"
                              : "border-ink-muted/50 bg-card"
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="assistance-details"
                  className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted"
                >
                  Additional Details
                </label>
                <textarea
                  id="assistance-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Please provide any extra context we should share with the airline..."
                  className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-sage/20 bg-sage-soft px-4 py-3 text-xs text-sage">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Please submit requests at least 48 hours before departure to
                  ensure airlines can accommodate your needs.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-2xl bg-terracotta px-7 py-3 text-sm font-semibold text-card shadow-sm hover:bg-terracotta-hover transition-colors cursor-pointer"
                >
                  Submit Request
                </button>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-ink-secondary hover:text-terracotta"
                >
                  <Phone className="h-3.5 w-3.5 text-terracotta" />
                  <span>Need urgent help? Call {PHONE_DISPLAY}</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
