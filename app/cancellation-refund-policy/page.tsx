import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, Mail } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import {
  BRAND_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  SUPPORT_EMAIL,
} from "../data/homepage";

export const metadata: Metadata = {
  title: `Cancellation & Refund Policy | ${BRAND_NAME}`,
  description: `Last updated: December 2026. How cancellations, modifications, and refunds work for airline tickets and car rentals booked through ${BRAND_NAME}.`,
};

const linkClass =
  "font-semibold text-terracotta underline underline-offset-2 hover:text-terracotta-hover";

export default function CancellationRefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-ink-muted"
        >
          <Link href="/" className="hover:text-terracotta transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-ink">
            Cancellation &amp; Refund Policy
          </span>
        </nav>

        <header className="mt-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            Airlines &amp; Car Rentals
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            Last Updated: December 2026
          </p>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
            {BRAND_NAME} (&ldquo;Travelanzo,&rdquo; &ldquo;we,&rdquo;
            &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates as an independent
            travel booking and concierge platform facilitating reservations with
            third-party airlines and car rental suppliers. All cancellations,
            modifications, and refunds are governed by both the respective
            supplier&apos;s fare/rental rules and our service terms below.
          </p>
        </header>

        <article className="mt-8 space-y-8 rounded-3xl border border-border-warm bg-card p-6 sm:p-10 text-sm leading-relaxed text-ink-secondary shadow-[0_8px_30px_rgba(28,25,23,0.04)]">
          {/* 1. Airline Ticket Cancellations & Refunds */}
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              1. Airline Ticket Cancellations &amp; Refunds
            </h2>
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong className="text-ink">
                  24-Hour Risk-Free Cancellation:
                </strong>{" "}
                For eligible flights booked at least seven (7) days prior to
                scheduled departure, cancellation requests submitted within 24
                hours of purchase may qualify for a full refund, subject to the
                operating airline&apos;s specific fare rules and applicable DOT
                regulations.
              </li>
              <li>
                <strong className="text-ink">
                  Refundable vs. Non-Refundable Fares:
                </strong>
                <ul className="mt-2 list-[circle] space-y-1.5 pl-5">
                  <li>
                    <strong className="text-ink">Refundable Tickets:</strong>{" "}
                    Eligible for a refund back to the original form of payment,
                    minus applicable airline penalties and Travelanzo
                    processing/service fees.
                  </li>
                  <li>
                    <strong className="text-ink">
                      Non-Refundable Tickets:
                    </strong>{" "}
                    Most promotional, Basic Economy, and discounted fares are
                    non-refundable. Depending on the airline&apos;s fare rules,
                    the remaining value may be issued as a Future Travel Credit
                    (valid for future travel with the same carrier, subject to
                    airline reissue fees and fare differences).
                  </li>
                </ul>
              </li>
              <li>
                <strong className="text-ink">
                  Schedule Changes &amp; Airline Cancellations:
                </strong>{" "}
                If an airline cancels your flight or implements a significant
                schedule change, our support team will assist you in requesting
                rebooking options or a supplier-approved refund.
              </li>
              <li>
                <strong className="text-ink">No-Show Policy:</strong> Failure to
                cancel a reservation prior to the scheduled flight departure
                time results in a No-Show, forfeiting the entire ticket value
                and any eligibility for a refund or credit.
              </li>
            </ul>
          </section>

          {/* 2. Car Rental Cancellations & Refunds */}
          <section className="space-y-3 border-t border-border-warm pt-7">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              2. Car Rental Cancellations &amp; Refunds
            </h2>
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong className="text-ink">
                  Standard Pay-Later / Flexible Reservations:
                </strong>{" "}
                Reservations canceled at least 48 hours prior to the scheduled
                pick-up time are generally eligible for a full refund without
                supplier cancellation penalties, unless otherwise noted at the
                time of booking.
              </li>
              <li>
                <strong className="text-ink">
                  Late Cancellations (Within 24&ndash;48 Hours):
                </strong>{" "}
                Cancellations made within 24 to 48 hours of the scheduled
                pick-up time may incur a supplier cancellation fee or
                administrative deduction, depending on the rental partner (e.g.,
                Enterprise, Dollar, Hertz, Avis, Budget, National, Alamo) and
                vehicle class.
              </li>
              <li>
                <strong className="text-ink">
                  Prepaid &amp; Non-Refundable Rates:
                </strong>{" "}
                Discounted &ldquo;Pay Now&rdquo; or special promotional car
                rental bookings are strictly non-refundable once confirmed, even
                if canceled prior to pick-up.
              </li>
              <li>
                <strong className="text-ink">
                  No-Shows, Late Pick-Ups &amp; Early Returns:
                </strong>
                <ul className="mt-2 list-[circle] space-y-1.5 pl-5">
                  <li>
                    <strong className="text-ink">No-Show:</strong> If you fail
                    to pick up the vehicle at the scheduled date and time
                    without prior notice, or fail to meet the rental
                    counter&apos;s requirements (such as a valid driver&apos;s
                    license, minimum age, or accepted credit card in the primary
                    driver&apos;s name), no refund will be issued.
                  </li>
                  <li>
                    <strong className="text-ink">Early Return:</strong> Unused
                    rental days resulting from returning a vehicle earlier than
                    the scheduled drop-off time are non-refundable.
                  </li>
                </ul>
              </li>
            </ul>
          </section>

          {/* 3. General Refund Terms & Processing */}
          <section className="space-y-3 border-t border-border-warm pt-7">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              3. General Refund Terms &amp; Processing
            </h2>
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong className="text-ink">
                  Service &amp; Concierge Fees:
                </strong>{" "}
                Travelanzo&apos;s booking, concierge, and administrative service
                fees are non-refundable once the reservation is confirmed,
                except where required by law or covered under our{" "}
                <Link href="/terms-and-conditions#cep" className={linkClass}>
                  Compassion Exception Policy (CEP)
                </Link>
                .
              </li>
              <li>
                <strong className="text-ink">
                  How to Request a Cancellation:
                </strong>{" "}
                All cancellation requests must be submitted prior to scheduled
                departure or pick-up by calling our 24/7 support desk at{" "}
                <a href={PHONE_HREF} className={linkClass}>
                  {PHONE_DISPLAY}
                </a>{" "}
                or emailing{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
                  {SUPPORT_EMAIL}
                </a>{" "}
                with your booking reference number.
              </li>
              <li>
                <strong className="text-ink">Refund Timeline:</strong> Approved
                refunds are credited back to the original payment method. Once
                approved by the airline or car rental supplier, refund
                processing generally takes 30 to 90 days (or 1&ndash;2 billing
                cycles) to appear on your statement, depending on supplier
                settlement and your card issuer&apos;s processing times. If a
                supplier declines a refund request, Travelanzo is not liable for
                issuing reimbursement.
              </li>
            </ul>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 rounded-2xl border border-border-warm bg-linen p-4 transition-colors hover:border-terracotta"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Cancel by phone, 24/7
                  </span>
                  <span className="mt-0.5 block font-mono text-sm font-semibold text-ink">
                    {PHONE_DISPLAY}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="flex items-center gap-3 rounded-2xl border border-border-warm bg-linen p-4 transition-colors hover:border-terracotta"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                    Cancel by email
                  </span>
                  <span className="mt-0.5 block break-all text-sm font-semibold text-ink">
                    {SUPPORT_EMAIL}
                  </span>
                </span>
              </a>
            </div>

            <div className="pt-4">
              <Link
                href="/terms-and-conditions"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-xs font-semibold text-card hover:bg-terracotta-hover transition-colors"
              >
                <span>Read Terms &amp; Conditions</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        </article>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
