"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import {
  COMPANY_ADDRESS_LINE1,
  COMPANY_ADDRESS_LINE2,
  PHONE_DISPLAY,
  PHONE_HREF,
  SUPPORT_EMAIL,
} from "../data/homepage";

export default function ContactPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border-warm bg-card shadow-[0_24px_60px_rgba(28,25,23,0.1)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Coastal Ocean-Teal Info Panel */}
            <div className="bg-gradient-to-br from-[#0C3547] via-[#10475C] to-[#0E6B6B] p-8 text-linen sm:p-10 lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-200">
                  24/7 Traveler Desk
                </span>
                <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-card sm:text-4xl">
                  Get in touch
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-linen/75">
                  Whether you need to make a new booking, change a reservation,
                  or just ask a question, our team is ready to help 24/7.
                </p>

                <div className="mt-8 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-200">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-card">Office</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-linen/70">
                        {COMPANY_ADDRESS_LINE1}
                        <br />
                        {COMPANY_ADDRESS_LINE2}
                      </p>
                    </div>
                  </div>

                  <a
                    href={PHONE_HREF}
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-200 group-hover:bg-terracotta group-hover:text-card transition-colors">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-card">Phone</p>
                      <p className="mt-0.5 font-mono text-xs text-linen/85 group-hover:text-amber-200">
                        {PHONE_DISPLAY}
                      </p>
                      <p className="text-[11px] text-linen/55">Available 24/7</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="flex items-start gap-3.5 group"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-amber-200 group-hover:bg-terracotta group-hover:text-card transition-colors">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-card">Email</p>
                      <p className="mt-0.5 break-all text-xs text-linen/85 group-hover:text-amber-200">
                        {SUPPORT_EMAIL}
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                    Message received
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
                    Thank you{firstName ? `, ${firstName}` : ""}. Our support
                    desk has received your note and will reply to{" "}
                    <strong className="text-ink">{email}</strong>. Need
                    immediate help? Call{" "}
                    <a
                      href={PHONE_HREF}
                      className="font-mono font-semibold text-terracotta underline underline-offset-2"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="mt-6 rounded-full border border-border-warm bg-linen px-5 py-2.5 text-xs font-semibold text-ink hover:bg-sand cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        First name
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="John"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-last-name"
                        className="block text-xs font-semibold text-ink"
                      >
                        Last name
                      </label>
                      <input
                        id="contact-last-name"
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Doe"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-ink"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-ink"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you? Include your booking reference if applicable..."
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-linen/70 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-terracotta focus:bg-card focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-terracotta px-6 py-3.5 text-sm font-semibold text-card shadow-[0_6px_18px_rgba(200,90,50,0.25)] transition-colors hover:bg-terracotta-hover cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
