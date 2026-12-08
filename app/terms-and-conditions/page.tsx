import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUp, ChevronRight } from "lucide-react";
import { SiteHeader } from "../components/SiteHeader";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import {
  BRAND_NAME,
  COMPANY_ADDRESS_FULL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SUPPORT_EMAIL,
} from "../data/homepage";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${BRAND_NAME}`,
  description: `Please read these Terms & Conditions carefully before using ${BRAND_NAME} or booking travel services.`,
};

const TOC_SECTIONS = [
  { id: "introduction", label: "Introduction & Safe Shopping" },
  { id: "important-notice", label: "Important Notice & Disclaimers" },
  { id: "cep", label: "Compassion Exception Policy (CEP)" },
  { id: "price-match", label: "Price Match Promise" },
  { id: "price-drop", label: "Price Drop Assurance" },
  { id: "liability", label: "Limitations of Liability" },
  { id: "waivers", label: "Waiver, Indemnification & Release" },
  { id: "privacy", label: "Privacy & Security" },
  { id: "site-usage", label: "Site Usage & Ticket Purchase" },
  { id: "disputes", label: "Resolution of Disputes & Arbitration" },
  { id: "prohibited", label: "Prohibited Activities" },
  { id: "booking-process", label: "Booking Process & Service Fees" },
  { id: "promo-codes", label: "Promo Codes, Newsletters & SMS" },
  { id: "payment-policy", label: "Fare Changes & Payment Acceptance" },
  { id: "clubmiles", label: "ClubMiles Terms & Conditions" },
  { id: "airline-policies", label: "Airline, Baggage & Schedule Policies" },
  { id: "hotel-rules", label: "Hotel Reservations Rules" },
  { id: "car-rules", label: "Car Bookings Rules" },
  { id: "vacation-packages", label: "Vacation Package Rules" },
  { id: "submissions", label: "Submissions, DMCA & Miscellaneous" },
];

export default function TermsAndConditionsPage() {
  return (
    <div id="terms-top" className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-ink-muted"
        >
          <Link href="/" className="hover:text-terracotta transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-ink">Terms &amp; Conditions</span>
        </nav>

        <header className="mt-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            Legal Agreement
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-secondary">
            Please read these Terms &amp; Conditions carefully before using the
            website or booking travel services.
          </p>
        </header>

        <div className="mt-8 grid items-start gap-7 lg:grid-cols-12">
          {/* Left Sticky Section Navigator */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border-warm bg-card p-5 shadow-[0_4px_20px_rgba(28,25,23,0.03)]">
              <p className="px-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Sections
              </p>
              <nav
                aria-label="Terms & Conditions sections"
                className="mt-3 max-h-[65vh] overflow-y-auto space-y-1 pr-1"
              >
                {TOC_SECTIONS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-xl px-3 py-1.5 text-xs font-medium text-ink-secondary hover:bg-sand/60 hover:text-terracotta transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Terms Content */}
          <article className="lg:col-span-9 space-y-10 rounded-3xl border border-border-warm bg-card p-6 sm:p-10 text-sm leading-relaxed text-ink-secondary shadow-[0_8px_30px_rgba(28,25,23,0.04)]">
            {/* Preamble */}
            <section className="space-y-3">
              <p>
                Welcome to the {BRAND_NAME} (&ldquo;{BRAND_NAME}&rdquo;,
                &ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) website
                (collectively, the &ldquo;Site&rdquo;). This Site is provided by
                us solely to assist customers in gathering travel information,
                determining the availability of travel-related goods and
                services, making legitimate reservations or otherwise
                transacting business with Travel Suppliers, and for no other
                purposes. Use of the Site is governed by the following Terms
                &amp; Conditions. By using the Site, whether to review
                information or to book travel reservations (through this Site or
                telephone with our call center), or for any other purpose, you
                agree to these Terms &amp; Conditions and agree they control any
                travel reservations made with us. Please read these Terms &amp;
                Conditions carefully. They contain a mandatory arbitration
                clause, limitation on damages, limitations on class actions, and
                waiver of jury trial among other things. If you do not agree
                with any part of these Terms &amp; Conditions, you must not use
                the Site or book travel reservations with us. We reserve the
                right to amend these Terms &amp; Conditions at any time without
                prior notice. All amended terms automatically take effect when
                these Terms &amp; Conditions are updated. Your continued use of
                the Site following the posting of changes to the Terms &amp;
                Conditions will mean you accept those changes. Please return to
                this page periodically to review any changes.
              </p>
              <p>
                Any and all statements made in these Terms &amp; Conditions
                related to {BRAND_NAME} are also made on behalf of our
                affiliates, subsidiaries, and parent companies, including all
                disclaimers.
              </p>
            </section>

            {/* INTRODUCTION & SAFE SHOPPING GUARANTEE */}
            <section
              id="introduction"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                INTRODUCTION
              </h2>
              <p className="font-semibold text-ink">
                BY ACCEPTING THESE TERMS, YOU ARE AGREEING TO THE MANDATORY
                ARBITRATION AND CLASS ACTION WAIVER CONTAINED BELOW.
              </p>

              <h3 className="text-base font-semibold text-ink pt-2">
                SAFE SHOPPING GUARANTEE
              </h3>
              <p>
                {BRAND_NAME} values your trust. We seek to use reasonable
                organizational, technical, and administrative measures to
                protect your personal information within our organization.
                Unfortunately, no data transmission or storage system can be
                guaranteed to be 100% secure. If you have reason to believe that
                your interaction with us is no longer secure (for example, if
                you feel that the security of your account has been
                compromised), please immediately notify customer service at{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                or{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                so that we have an opportunity to try to address your concerns.
              </p>
            </section>

            {/* IMPORTANT NOTICE */}
            <section
              id="important-notice"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                IMPORTANT NOTICE
              </h2>
              <p>
                <strong className="text-ink">General Disclaimer:</strong>{" "}
                {BRAND_NAME} does not act as principal but simply makes
                arrangements with third-party vendors, such as, but not limited
                to airlines, hotels, cruise lines, railroads, car rental
                agencies, tour operators and consolidators, traveler assist
                service providers, insurance providers and activities suppliers
                (each a &ldquo;Travel Supplier&rdquo;) for travel-related
                services you seek to purchase from them through our Site which
                include, without limitation, air transportation, lodging, and
                car rental (each a &ldquo;Service Element&rdquo;).
              </p>
              <p>
                By using this Site, you acknowledge that the rates offered by{" "}
                {BRAND_NAME} and affiliate companies on the Site are a result of
                negotiation between {BRAND_NAME} and the Travel Suppliers and
                include certain fees retained by us or them for services, taxes
                and other charges. When booking with any Travel Supplier through
                this Site, you authorize {BRAND_NAME} and affiliate companies to
                book reservations or enter a contract on your behalf with Travel
                Suppliers for the total price displayed, including such fees and
                any applicable taxes or charges related to the Travel
                Supplier&apos;s or {BRAND_NAME}&apos;s services.
              </p>
              <p>
                You acknowledge and agree that {BRAND_NAME} shall have no
                liability to you for errors or inaccuracies on the Site, or for
                any failure of any kind by Travel Suppliers from whom you obtain
                services through this Site, including but not limited to
                airlines, hotels, cruise lines, railroads, car rental agencies,
                tour operators and consolidators, vacation packages, activities
                suppliers, traveler assist service providers and insurance
                providers. {BRAND_NAME}, in providing travel reservation
                services, does not endorse, guarantee or insure the (a) products
                or services which are provided by a Travel Supplier or other
                external supplier, or (b) the financial position of such Travel
                Supplier or other external suppliers or the reimbursement to you
                from any loss as a result of the financial condition or other
                failure of any such Travel Supplier or other external supplier.
                In the event that a supplier defaults prior to providing the
                service to you where a payment has been made by you, you
                acknowledge and agree that your sole recourse for a refund shall
                be the defaulting Travel Supplier (or other external supplier),
                from insurance covering such defaults, if any, or from other
                responsible third party unless such loss was caused solely by
                the direct actions of {BRAND_NAME}. In situations in which a
                Travel Supplier or other external supplier defaults prior to
                providing services you may pursue any recourse solely against
                that supplier for a refund, as permitted by law or statute.
              </p>
              <p>
                Except as expressly stated herein, {BRAND_NAME} assumes no
                responsibility for actions relating to travel services beyond
                the sole control of {BRAND_NAME} or its employees. You
                acknowledge and agree that {BRAND_NAME} is not responsible or
                liable for any act, error, omission, injury, loss, accident,
                damage, delay, nonperformance, irregularity, or any consequence
                thereof, which may be occasioned through neglect, or default or
                any other act or inaction of any Travel Supplier or other
                external supplier. You acknowledge and agree that {BRAND_NAME}{" "}
                shall not be liable for any fluctuation in price or change in
                schedule or equipment or accommodations for any travel service,
                which occurs subsequent to booking and payment for such service.
                You acknowledge and agree that {BRAND_NAME} shall not be liable
                for (directly or indirectly) any cancellation, overbooking,
                delay, re-routing, missed connections, lost baggage, rebooking
                or new booking costs, strike, equipment failure, mechanical
                failure, any weather occurrence, or any governmental occurrence
                as it affects your travel reservation made with us. You
                acknowledge and agree that {BRAND_NAME} is not liable for the
                depiction of travel products and services made available by any
                supplier of travel products and services, including but not
                limited to photographs, listed amenities, ratings, and discounts
                appearing on the Site.
              </p>
              <p>
                You understand that {BRAND_NAME} acts as an intermediary service
                that provides value added service to retail travel agents and
                consumers. You acknowledge and agree that {BRAND_NAME} has no
                control over and assumes no liability for the actions of the
                Travel Suppliers or other external suppliers from whom it
                obtains travel products or services.
              </p>
              <p>
                You acknowledge and agree that {BRAND_NAME} shall not be liable
                for final currency conversion or rates when paid after a travel
                reservation is made with us for international travel products
                and services. You agree and acknowledge that currency rates vary
                and any quoted price on the Site in local currency is a
                guideline, and not binding on us or the Travel Supplier.
              </p>
              <p>
                Once certain Bookings and/or travel reservations are made and
                paid for by you they may be non-refundable or there may be a
                penalty involved in cancellation or seeking a refund from the
                Travel Supplier or other supplier of the travel products and
                services in question. Once tickets have been issued there may be
                a penalty involved for cancellations and you may or may not be
                entitled to a refund. You acknowledge and agree that a
                non-refundable purchase made by you on this Site is, indeed,
                non-refundable and that we do not have control over printed
                prices on the tickets, although some tickets may have BT (bulk
                fare) printed on them, some may have a specific value on them,
                which may be different (lower or higher) than the fare
                collected from you. You acknowledge and agree that we are not
                responsible for nor liable to you in any way for any such fare
                printed on a ticket.
              </p>
              <p>
                Discounts offered by Travel Suppliers may vary depending on a
                number of factors including airlines utilized, class of service,
                destination, time of year (low, mid or high season), advance
                notice provided, minimum stay requirements fulfilled and flight
                load.
              </p>
              <p>
                {BRAND_NAME} does not guarantee, endorse, validate or promote
                other advertiser&apos;s products and services that are
                advertised on our Site. And you acknowledge and agree that we
                are not responsible to you in any manner of the same.
              </p>
              <p>
                By booking with us a contract may be formed between you and a
                Travel Supplier or other supplier, and additional terms &amp;
                conditions may apply to your booking and purchase of
                travel-related goods and services. Please read the additional
                Terms &amp; Conditions provided by such Travel Supplier
                carefully. You hereby agree to be bound by all the Terms &amp;
                Conditions of purchase imposed by any Travel Supplier with whom
                you choose to contract, including, but not limited to, payment
                of all amounts when due and compliance with the Travel
                Supplier&apos;s rules and restrictions regarding availability
                and use of fares, products, or services. Some Travel Suppliers
                may require you to present a credit card or cash deposit upon
                check-in to cover additional expenses incurred during your stay
                or during the use of the reserved products or services. Such
                deposit is unrelated to any payment received by {BRAND_NAME} for
                your hotel, car, or airline ticket booking. You acknowledge and
                agree that any violation of a Travel Supplier&apos;s rules and
                restrictions may result in the cancellation of your
                reservation(s), in denial of access to the respective Service
                Element or services, in your forfeiting any amount paid for such
                reservation(s), and/or in our debiting your account for any
                costs we incur because of such violation. Moreover, you
                acknowledge and agree that we are not responsible to you in any
                manner for the Travel Supplier&apos;s terms &amp; conditions.
              </p>
            </section>

            {/* COMPASSION EXCEPTION POLICY (CEP) */}
            <section
              id="cep"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                COMPASSION EXCEPTION POLICY (CEP)
              </h2>
              <p>
                Certain customers may be eligible to receive a discount off
                cancellation, refund or ticket change service fees, as
                described in our Compassion Exception Policy (CEP) below:
              </p>

              <div className="overflow-x-auto rounded-2xl border border-border-warm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-sand/80 text-ink font-semibold">
                    <tr>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Eligibility Requirements</th>
                      <th className="p-3.5">New Booking</th>
                      <th className="p-3.5">Exchange / Refund / Cancel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-warm bg-linen/40">
                    <tr>
                      <td className="p-3.5 font-semibold text-ink">
                        U.S Military (traveler and Immediate family*)
                      </td>
                      <td className="p-3.5">
                        Proof of Active Duty or Veteran Status**
                      </td>
                      <td className="p-3.5">Up to $35</td>
                      <td className="p-3.5">
                        100% discount off our cancellation, refund or ticket
                        change service fees
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-ink">
                        Bereavement (affecting traveler and Immediate family*)
                      </td>
                      <td className="p-3.5">
                        Letter from the funeral director is required
                      </td>
                      <td className="p-3.5">Up to $35</td>
                      <td className="p-3.5">
                        100% discount off our cancellation, refund or ticket
                        change service fees
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-ink">
                        Customers with visual impairments
                      </td>
                      <td className="p-3.5">
                        Customer must state that he or she has a visual
                        impairment and is unable to use the web site
                      </td>
                      <td className="p-3.5">Always Match The Website Fare</td>
                      <td className="p-3.5">
                        50% discount off our cancellation, refund or ticket
                        change service fees.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs">
                *Immediate family is defined as: spouse, domestic partner,
                children, parents, siblings, grandparents, grandchildren, aunts,
                uncles, nieces, and nephews. Eligibility applies whether the
                relationship is biological, adoptive, step, in-law or domestic
                partner, foster, or ward/legal guardian.
              </p>
              <p className="text-xs">
                **Active Duty &ndash; Acceptable forms of ID are .mil Email
                Address, Active Duty ID Card, Guard/Reserves ID Card, Common
                Access Card (CAC); Veterans &ndash; Acceptable forms of ID are
                Military Retiree ID Card, Veterans ID card, Veteran Health ID
                Card, Uniformed Services ID Card, State Driver&apos;s License
                stamped &ldquo;VETERAN&rdquo;.
              </p>
              <p>
                Please note: The above CEP only applies to {BRAND_NAME}&apos;s
                own cancellation, refund, or ticket change service fees. To
                avail yourself of this benefit, please identify yourself to our
                agent and ask for this benefit. This benefit is only available
                by phone. Customers may still be responsible for airline and/or
                other supplier imposed penalties, as well as any fare
                difference. {BRAND_NAME} does not control the policies of these
                airlines and/or other suppliers.
              </p>
            </section>

            {/* PRICE MATCH PROMISE */}
            <section
              id="price-match"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                PRICE MATCH PROMISE
              </h2>
              <p>
                When booking with {BRAND_NAME}, we want you to be confident that
                you have found a great deal. That&apos;s why, if you see a lower
                price (including taxes and fees) for the same flight itinerary
                offered and available for booking on a Major OTA
                Competitor&apos;s site within twenty-four (24) hours of
                booking, we will match that lower price by refunding the
                difference in price, or if you prefer, we will cancel your
                booking with us for a full refund. That&apos;s our Price Match
                Promise (&ldquo;PMP&rdquo;).
              </p>
              <p>
                <strong className="text-ink">
                  What does &ldquo;the same itinerary&rdquo; mean?
                </strong>{" "}
                The same itinerary means that each and every element of each
                offer matches; airline(s), flight number(s), itinerary, date(s),
                number of customers and seat type.
              </p>
              <p>
                <strong className="text-ink">
                  What does &ldquo;offered and available for booking&rdquo;
                  mean?
                </strong>{" "}
                It means that the itinerary you found is actually live on a Major
                OTA Competitor&apos;s site and available to be booked by the
                general public at the time you contact us, as determined by our
                customer service representatives.
              </p>
              <p>
                <strong className="text-ink">
                  What is a &ldquo;Major OTA Competitor&rdquo;?
                </strong>{" "}
                For purposes of the PMP, it means the U.S. English-language
                websites of Expedia.com, Orbitz.com, Priceline.com and
                Travelocity.com.
              </p>
              <p>
                <strong className="text-ink">
                  How do I notify you that I want to invoke the PMP?
                </strong>{" "}
                To invoke the PMP, all you need to do is contact us at{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                with your {BRAND_NAME} booking number and all of the key details
                of the lower priced itinerary (airline(s), flight(s), itinerary,
                date(s), number of customers and seat type), along with
                documentation such as the exact URL or screen shots that will
                enable our customer service representatives to verify that such
                itinerary satisfies the terms and conditions of the PMP. Customer
                service must be able to locate the lower fare from the
                information you provide; we reserve the right to deny any claims
                that cannot be reasonably verified, or for which you have
                provided incomplete information. Once our representative has
                verified that the PMP applies, you will be given the choice to
                either keep your itinerary with a refund of the difference in
                total price, or cancel your booking with us for a full refund.
              </p>
              <p>
                <strong className="text-ink">
                  Are there exceptions that apply to the PMP?
                </strong>{" "}
                The PMP does not apply to fares offered on membership program
                websites, corporate discounts or rates; group, charter, rewards
                program, incentive, meeting, convention, or consolidator fares;
                or fares available only by using a coupon or other promotion not
                offered to the general public. Military, student, government,
                tour operator, bulk, vacation package or &ldquo;Web Only&rdquo;
                fares are excluded. The PMP does not apply to &ldquo;opaque&rdquo;
                tickets (where the airline booking details are unknown until
                after purchase) or tickets issued under a &ldquo;bidding&rdquo;
                or &ldquo;auction&rdquo; model. Fare errors are also excluded.
              </p>
            </section>

            {/* PRICE DROP ASSURANCE */}
            <section
              id="price-drop"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                PRICE DROP ASSURANCE TERMS &amp; CONDITIONS
              </h2>
              <p>
                Price Drop Assurance is an opt-in service in which you authorize
                us to look for additional savings on airline ticket(s) that you
                booked with us, which we then share with you in the form of a{" "}
                {BRAND_NAME} gift card.
              </p>
              <p>
                When you purchase the Price Drop Assurance service, we will
                search your exact itinerary (travel dates, airports, passengers,
                airlines &amp; flights) for 24 hours after you book your
                ticket(s) to look for opportunities to realize additional
                savings on those ticket(s). If we identify an opportunity to
                realize additional savings, you authorize us to rebook your
                ticket(s) for the same exact itinerary that you already
                purchased. We will then share those savings with you in the form
                of a gift card good toward any future flight booking on{" "}
                {BRAND_NAME}. We will also retain a portion of the savings as a
                rebooking fee for providing this service.
              </p>
              <p>
                The Price Drop Assurance service is not a guarantee of savings.
                If we are unable to find meaningful additional savings on your
                exact itinerary (typically $30 or more), your original tickets
                will remain in place and we will be unable to offer you any
                additional value. Price Drop Assurance is not available for all
                itineraries or all airlines, but will only be offered when
                available.
              </p>
              <p>
                Please be aware that if we reissue your tickets to realize
                additional savings as described above, you will receive a new
                confirmation email with new ticket number(s) for the new tickets
                that we have issued to you. We strongly recommend that if you
                sign up for the Price Drop Assurance service, you do not
                purchase any ancillary services, such as seats or prepaid bags,
                directly from the airline until after the 24-hour search period
                has ended. IF YOU HAVE PURCHASED ANY ANCILLARY SERVICES, SUCH AS
                SEATS OR PREPAID BAGS, DIRECTLY FROM THE AIRLINE IN THE
                INTERIM, YOU WILL NEED TO CALL THE AIRLINE AND REQUEST THAT THEY
                ASSOCIATE THOSE ITEMS WITH YOUR NEW TICKET NUMBER(S), RATHER
                THAN YOUR ORIGINAL ONE(S). Airline rules may restrict the
                transferability of ancillary services to new tickets or specify
                that such items are non-refundable; therefore, {BRAND_NAME}{" "}
                cannot guarantee that these requests will be honored. Note that
                if you use a debit card for this service, depending upon your
                issuing bank it may take up to five to seven business days for
                you to regain access to the funds held for purchase of your
                original ticket.
              </p>
              <p className="text-xs font-medium text-ink">
                NOTE THAT THE ORIGINAL FARE MAY BE ELIGIBLE FOR A FULL REFUND IF
                REQUESTED WITHIN 24-HOURS OF BOOKING. OTHER FARES MAY BE
                REFUNDABLE PURSUANT TO THE ORIGINAL FARE RULES. BY SIGNING UP
                FOR PRICE DROP ASSURANCE, YOU UNDERSTAND THAT ONCE WE HAVE
                COMMENCED THE REBOOKING PROCESS, YOU WAIVE YOUR RIGHT TO A REFUND
                (IF ELIGIBLE) ON THE ORIGINAL TICKET AND ELECT TO APPLY ANY
                REFUND TO THE PURCHASE OF THE REBOOKED TICKET AND{" "}
                {BRAND_NAME.toUpperCase()}&apos;S REBOOKING FEE. THE REBOOKED
                TICKET(S) WILL BE ELIGIBLE FOR A REFUND TO THE SAME EXTENT AS
                THE ORIGINAL TICKET(S), AND WILL BE SUBJECT TO THE
                AIRLINE&apos;S RULES AND RESTRICTIONS, AS WELL AS{" "}
                {BRAND_NAME.toUpperCase()}&apos;S TERMS AND CONDITIONS.
              </p>
            </section>

            {/* LIMITATIONS OF LIABILITY/DISCLAIMER */}
            <section
              id="liability"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                LIMITATIONS OF LIABILITY/DISCLAIMER
              </h2>
              <p className="text-xs font-semibold text-ink">
                NOTE TO NEW JERSEY RESIDENTS: THE SECTION BELOW ENTITLED
                &ldquo;NOTICE TO NEW JERSEY RESIDENTS&rdquo; SHALL SUPERSEDE AND
                REPLACE THIS PARAGRAPH FOR ALL NEW JERSEY RESIDENTS
              </p>
              <p>
                Please read the following carefully as it sets out the limits of
                our liability (and the liability of the Travel Suppliers) to you
                hereunder. As to each you acknowledge and agree:
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  The information and offers contained on the site (including
                  text, graphics, links, or other material) are provided on an
                  &ldquo;as is,&rdquo; and &ldquo;where available&rdquo; basis.{" "}
                  {BRAND_NAME} is not responsible for, has no liability for, and
                  makes no representation or warranty, express or implied, to
                  you or another person or entity as to the accuracy, results,
                  timeliness, completeness, merchantability, fitness for any
                  particular purpose, including but not limited to warranties
                  arising by statute or otherwise in law or from a course of
                  dealing or usage of trade, with respect to the site or any
                  related materials, products, services, or information.
                </li>
                <li>
                  Under no circumstances, including, but not limited to
                  negligence, shall we, our providers or distributors, be liable
                  for any damages to, or viruses that may infect your computer
                  equipment or other property, or any loss of data, on account
                  of your access to, use of, or browsing on the site, or your
                  downloading of any materials, data, text, images, video,
                  audio, or other information from the site or associated with
                  any email or links sent to you by {BRAND_NAME}.
                </li>
                <li>
                  In no event shall we, our providers or distributors, be liable
                  for any injury, loss, claim, damage, or any special, punitive,
                  exemplary, direct, indirect, incidental, or consequential
                  damages of any kind (including, but not limited to, lost
                  profits, lost business, or lost savings), whether based in
                  contract, tort, strict liability, or otherwise, that arise out
                  of or are in any way connected with the use, or the inability
                  to use, the site or the services or materials on the site or
                  the travel reservations booked through {BRAND_NAME} (whether
                  through this site or call center), even if advised of the
                  possibility of such damages. If applicable law does not allow
                  the limitation or exclusion of liability of incidental or
                  consequential damages, the above limitation or exclusion may
                  not apply to you.
                </li>
                <li>
                  In no event shall our aggregate liability, or that of our
                  Travel Suppliers or distributors, to you exceed the total
                  charges set forth in the itinerary giving rise to any such
                  liability.
                </li>
                <li>
                  Any claim or cause of action arising from, or relating to,
                  your access and use of, or purchase of products and/or
                  services from, the Site must be brought within one-hundred and
                  eighty (180) days from the date on which such claim or action
                  arose or accrued, or purchase was completed.
                </li>
                <li>
                  Your use of the Site is at your own risk. We are acting only
                  as an intermediary or an agent for providers of travel-related
                  products and/or services by promoting, selling, or accepting
                  reservations or bookings for such products and/or services
                  (such as air and ground transportation, hotel accommodations,
                  meals, tours, cruises, travel insurance, etc.) and are in no
                  way liable to you for such providers&apos; products and
                  services.
                </li>
              </ul>

              <h3 className="text-base font-semibold text-ink pt-2">
                NOTICE TO NEW JERSEY RESIDENTS
              </h3>
              <p>
                The following modifications to the Limitations of
                Liability/Disclaimer section of these Terms &amp; Conditions
                apply only to residents of New Jersey:
              </p>
              <div className="space-y-3 rounded-2xl border border-border-warm bg-linen/60 p-4 text-xs">
                <p>
                  THE INFORMATION AND OFFERS (INCLUDING TEXT, GRAPHICS, LINKS OR
                  OTHER MATERIAL) CONTAINED IN THE SITE ARE PROVIDED ON AN
                  &ldquo;AS IS&rdquo; AND &ldquo;WHERE AVAILABLE&rdquo; BASIS.{" "}
                  {BRAND_NAME.toUpperCase()} MAKES NO REPRESENTATION OR
                  WARRANTY, EXPRESS OR IMPLIED AS TO THE ACCURACY, RESULTS,
                  TIMELINESS, COMPLETENESS, MERCHANTABILITY, FITNESS FOR ANY
                  PARTICULAR PURPOSE, INCLUDING BUT NOT LIMITED TO WARRANTIES
                  ARISING BY STATUTE OR OTHERWISE IN LAW OR FROM A COURSE OF
                  DEALING OR USAGE OF TRADE, WITH RESPECT TO THE SITE OR ANY
                  RELATED MATERIALS, PRODUCTS, SERVICES, OR INFORMATION.
                </p>
                <p>
                  UNDER NO CIRCUMSTANCES SHALL OUR PROVIDERS OR DISTRIBUTORS BE
                  LIABLE FOR ANY INJURIES, LOSSES, CLAIMS OR DAMAGES, FOR ANY
                  VIRUSES THAT MAY INFECT YOUR COMPUTER EQUIPMENT, SMART PHONE
                  OR OTHER PROPERTY, FOR ANY LOSS OF DATA ON ACCOUNT OF YOUR
                  ACCESS TO, OR BROWSING ON THE SITE, OR YOUR DOWNLOADING OF ANY
                  MATERIALS, DATA, TEXT, IMAGES, VIDEO, AUDIO, OR OTHER
                  INFORMATION FROM THE SITE OR FROM ANY EMAIL OR LINKS SENT TO
                  YOU BY {BRAND_NAME.toUpperCase()}. IN NO EVENT SHALL OUR
                  PROVIDERS OR DISTRIBUTORS BE LIABLE FOR ANY INJURY, LOSS,
                  CLAIM, DAMAGE, OR ANY SPECIAL, PUNITIVE, EXEMPLARY, DIRECT,
                  INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES OF ANY KIND
                  (INCLUDING, BUT NOT LIMITED TO, LOST PROFITS, LOST BUSINESS,
                  OR LOST SAVINGS), WHETHER BASED IN CONTRACT, TORT, STRICT
                  LIABILITY, OR OTHERWISE, THAT ARISE OUT OF OR ARE IN ANY WAY
                  CONNECTED WITH THE USE, OR THE INABILITY TO USE, THE SITE OR
                  THE SERVICES OR MATERIALS ON THE SITE OR THE TRAVEL
                  RESERVATIONS BOOKED THROUGH {BRAND_NAME.toUpperCase()}{" "}
                  (WHETHER THROUGH THIS SITE OR CALL CENTER), EVEN IF ADVISED OF
                  THE POSSIBILITY OF SUCH DAMAGES. IN NO EVENT SHALL THE
                  AGGREGATE LIABILITY OF OUR PROVIDERS OR DISTRIBUTORS EXCEED
                  THE TOTAL CHARGES SET FORTH IN THE ITINERARY GIVING RISE TO
                  ANY SUCH LIABILITY.
                </p>
                <p>
                  YOUR USE OF THE SITE SHALL BE AT YOUR OWN RISK. WE ARE ACTING
                  ONLY AS AN INTERMEDIARY OR AN AGENT FOR PROVIDERS OF
                  TRAVEL-RELATED PRODUCTS AND/OR SERVICES BY PROMOTING, SELLING
                  OR ACCEPTING RESERVATIONS OR BOOKINGS FOR SUCH PRODUCTS AND/OR
                  SERVICES (SUCH AS AIR AND GROUND TRANSPORTATION, HOTEL
                  ACCOMMODATIONS, MEALS, TOURS, CRUISES, TRAVEL INSURANCE, ETC.)
                  AND ARE IN NO WAY LIABLE FOR SUCH PROVIDERS&apos; PRODUCTS AND
                  SERVICES.
                </p>
                <p>
                  THE LIMITATION OF LIABILITY CONTAINED IN THESE TERMS &amp;
                  CONDITIONS DOES NOT APPLY TO YOU FOR DAMAGES ARISING OUT OF
                  OUR NEGLIGENCE OR WILLFUL MISCONDUCT OR ANY OTHER CAUSE OF
                  ACTION ARISING FROM OUR ACTS BUT DOES APPLY TO THE ACTS OR
                  OMISSION OF OTHERS. OUR AGGREGATE LIABILITY FOR ALL CLAIMS
                  UNDER ANY CIRCUMSTANCES WILL NOT EXCEED $1,000.00 OR YOUR
                  ACTUAL, OUT-OF-POCKET COSTS AND DAMAGES. IN NO EVENT SHALL WE
                  BE LIABLE FOR LOST PROFITS, SPECIAL, INCIDENTAL, OR
                  CONSEQUENTIAL DAMAGES AS STATED IN THESE TERMS AND CONDITIONS.
                </p>
              </div>
            </section>

            {/* WAIVER, TRAVEL PROTECTION, INDEMNIFICATION, RELEASE */}
            <section
              id="waivers"
              className="scroll-mt-24 space-y-5 border-t border-border-warm pt-8"
            >
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  WAIVER
                </h2>
                <p className="mt-2">
                  By using the Site, you agree to irrevocably waive any claim
                  against {BRAND_NAME}, its subsidiaries or affiliates, and any
                  of such party&apos;s officers, directors, managers, agents,
                  contractors, or employees, and expressly agree that neither{" "}
                  {BRAND_NAME} nor any of its subsidiaries, affiliates,
                  officers, directors, managers, agents, contractors, or
                  employees, shall be held liable for:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    any loss of or damage to property or injury to any person
                    caused by reason of any defect, negligence, or other
                    wrongful act of omission of, or any failure of performance
                    of any kind by any Travel Supplier;
                  </li>
                  <li>
                    any inconvenience, loss of enjoyment, mental distress, or
                    other similar matter;
                  </li>
                  <li>
                    any delayed departure, missed connections, substitutions of
                    accommodations, terminations of service, or changes in fares
                    and rates;
                  </li>
                  <li>
                    any cancellation or double-booking of reservations or
                    tickets beyond the reasonable control of {BRAND_NAME}; and
                  </li>
                  <li>
                    any claim of any nature arising out of or in connection with
                    air or other transportation services, products or other
                    features performed (or not) or occurring (or not) in
                    connection with your itinerary.
                  </li>
                </ul>
                <p className="mt-2">
                  For avoidance of doubt (and without limiting the foregoing),{" "}
                  {BRAND_NAME} does not assume any liability whatsoever for
                  cancelled flights, flights that are missed, or flights not
                  connecting due to any schedule changes made by the relevant
                  airline.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  TRAVEL PROTECTION PLAN DISCLAIMER
                </h2>
                <p className="mt-2">
                  If you purchased the travel protection plan you must agree to
                  the Description of Coverage as provided by the travel
                  protection supplier. {BRAND_NAME} is not liable for any
                  actions or omissions of the insurance supplier.
                </p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  INDEMNIFICATION
                </h2>
                <p className="mt-2">
                  You agree to defend and indemnify {BRAND_NAME}, its
                  affiliates, partners, joint ventures and/or their respective
                  suppliers and any of their respective officers, directors,
                  managers, employees, and agents from and against any claims,
                  causes of action, demands, recoveries, losses, damages, fines,
                  penalties or other costs or expenses of any kind or nature
                  including but not limited to reasonable legal and accounting
                  fees, brought by:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    you in violation of these Terms &amp; Conditions or in
                    excess of the liability described above, or otherwise herein;
                  </li>
                  <li>
                    claims brought on your behalf in violations of these Terms
                    &amp; Conditions or in excess of the liability described
                    above or otherwise herein (unless that such limitation of
                    liability is prohibited by applicable law);
                  </li>
                  <li>
                    by third parties as a result of your failure to comply with
                    or your breach of these Terms &amp; Conditions, notices or
                    documents referenced on the Site;
                  </li>
                  <li>
                    a third party due to your violation of any law or the rights
                    of such third party; or
                  </li>
                  <li>anyone relating in any manner to your use of the Site.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  RELEASE
                </h2>
                <p className="mt-2">
                  If you have a dispute with a travel product or service
                  supplier(s), including but not limited to airlines, hotels,
                  cruise lines, railroads, car rental agencies, tour operators
                  and consolidators, vacation packages and activities
                  suppliers, traveler assist service providers and insurance
                  providers, you acknowledge and agree to release us, our
                  affiliates, partners, joint ventures and their respective
                  officers, directors, managers, agents and employees from
                  claims, demands and damages (direct, indirect, incidental, and
                  consequential) of every kind and nature, known and unknown,
                  arising out of or in any way connected with such disputes. You
                  also agree to indemnify us for all costs associated with any
                  claim brought against us by any person, including yourself, in
                  violation of this clause, including paying our reasonable
                  attorneys&apos; fees related to defending such claim or
                  seeking to dismiss such claim.
                </p>
              </div>
            </section>

            {/* PRIVACY */}
            <section
              id="privacy"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                PRIVACY
              </h2>
              <p>
                The Transportation Security Administration (&ldquo;TSA&rdquo;)
                of the U.S. Department of Homeland Security requires us to
                collect information from you for purposes of watch list
                screening, under the authority of 49 U.S.C. &sect; 114, and the
                Intelligence Reform and Terrorism Prevention Act of 2004.
                Providing this information is voluntary; however, if it is not
                provided, you may be subject to additional screening or denied
                transport or authorization to enter a sterile area. TSA may
                share information you provide with law enforcement or
                intelligence agencies or others under its published system of
                records notice. For more on TSA Privacy policies, or to view the
                system of records notice and the privacy impact assessment,
                please see TSA&apos;s Web site at{" "}
                <a
                  href="https://www.tsa.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-terracotta underline"
                >
                  www.tsa.gov
                </a>
                .
              </p>
              <p>
                Please review our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-terracotta underline"
                >
                  Privacy Policy
                </Link>
                , which also governs your visit to this Site to understand our
                practices. The {BRAND_NAME} Privacy Policy will provide a
                description of how we protect and use your personal information.
                If you object to your information being transferred or used in
                this way please do not use our services.
              </p>
              <h3 className="text-base font-semibold text-ink pt-1">
                Protecting Your Security
              </h3>
              <p>
                To ensure that your credit, debit, or charge card is not being
                used without your consent, we may validate your name, address
                and contact number supplied by you during the booking process
                against appropriate third-party databases. By accepting these
                Terms &amp; Conditions you agree and authorize us to carry out
                such verification checks as stated herein. In performing these
                checks, you acknowledge and concur that such personal
                information you provide to us may be disclosed to a registered
                Credit Reference Agency which may keep a record of such
                information in whole or in part. The verification process is
                performed for the sole purpose to verify and confirm your
                identity, and that this process does not perform a credit check,
                and your credit rating will not be affected.
              </p>
            </section>

            {/* SITE USAGE AND TICKET PURCHASE */}
            <section
              id="site-usage"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                SITE USAGE AND TICKET PURCHASE
              </h2>
              <p>
                You warrant that you are at least 18 years of age and possess
                the legal authority to enter into this agreement and to use the
                Site in accordance with all Terms &amp; Conditions herein. If
                you are using this Site and/or making travel reservations or
                bookings for another person you agree to inform that person(s)
                about the Terms &amp; Conditions that apply to the travel
                reservations and bookings you have made on their behalf,
                including all rules and restrictions applicable thereto and these
                Terms &amp; Conditions. You agree to be financially responsible
                for all of your use of the Site (as well as for use of your
                account by others). You are responsible for any bookings and
                travel reservations made by persons under your direction or
                control. You also warrant that all information supplied by you
                or on your behalf, or by members of your household in using the
                Site is true, current, complete and accurate. Furthermore you
                also confirm that the traveler is not an unaccompanied minor.
                Without limitation, any exploratory, speculative, false, or
                fraudulent reservation or any reservation in anticipation of
                demand is prohibited.
              </p>
              <p>
                Whenever you make use of a Site feature that allows you to
                upload material to the Site, or to make contact with other users
                of the Site, you must comply with applicable laws and the best
                standards of internet courtesy and behavior. You undertake that
                any such contribution does comply as aforementioned, and you
                irrevocably undertake to fully indemnify us at all times for any
                breach of that warranty and undertaking. Any material you upload
                to the Site will be considered non-confidential and
                non-proprietary and we have the right to use, copy, store,
                distribute and disclose to third parties any such material for
                any purpose. We also have the right to disclose your identity to
                any third party who is claiming that any material posted or
                uploaded by you to the Site constitutes a violation of their
                intellectual property rights, or of their right to privacy. We
                will not be responsible or liable to any third party for the
                content or accuracy of any materials posted by you or any other
                user of the Site. We have the right to remove any material or
                posting you make on the Site if, in our opinion, such material
                does not comply with these Terms &amp; Conditions.
              </p>
            </section>

            {/* RESOLUTION OF DISPUTES */}
            <section
              id="disputes"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                RESOLUTION OF DISPUTES
              </h2>
              <p className="text-xs font-semibold text-ink">
                PLEASE READ THIS SECTION CAREFULLY. IT AFFECTS YOUR RIGHTS AND
                WILL HAVE A SUBSTANTIAL IMPACT ON HOW CLAIMS YOU AND WE MAY HAVE
                AGAINST EACH OTHER ARE RESOLVED. THIS SECTION INCLUDES AN
                AGREEMENT TO ARBITRATE DISPUTES, WAIVE TRIAL BY JURY, AND WAIVE
                RIGHTS INVOLVING CLASS ACTION LITIGATION.
              </p>
              <p>
                Customer satisfaction is important to us. That is why, if a
                dispute arises between us, our goal is to resolve the dispute
                quickly in a fair and cost-effective way. Accordingly, you
                acknowledge and agree that before taking any other action, you
                will first reach out to us by contacting customer service at{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                or at{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                so we have an opportunity to try to address your concerns. You
                agree that any such claim will contain the following
                information: (1) your name, (2) your address, (3) the email
                address you used to make your reservation, (4) a brief
                description of the nature of your complaint, (5) the resolution
                that you are seeking, and (6) your signature. We shall have 60
                days from when you so contact us to try to resolve your issues.
                Once the 60 days has passed and if the issue is not otherwise
                resolved, then you and we agree that any dispute, claim or
                controversy between you and us, including our agents or any
                representatives acting on our behalf, arising out of or relating
                to your use of the Site, these Terms &amp; Conditions, or the
                breach, termination, enforcement, interpretation or validity
                thereof, or our relationship in connection with the Site or these
                or previous versions of these Terms &amp; Conditions (each, a
                &ldquo;Claim&rdquo;), shall be resolved in accordance with the
                arbitration process set forth below or as otherwise mutually
                agreed by the parties in writing.
              </p>

              <h3 className="text-base font-semibold text-ink">
                GOVERNING LAW; CLAIMS
              </h3>
              <p>
                These Terms &amp; Conditions and the rights of the parties
                hereunder shall be governed by and construed in accordance with
                the laws of the State of New York, USA, exclusive of conflict or
                choice of law rules. Unless otherwise prohibited by applicable
                law, any Claim must be brought within one-hundred eighty days
                (180) from the date on which such Claim arose or accrued, or it
                is otherwise forfeited. You agree to indemnify us for any costs
                incurred, including reasonable attorneys&apos; fees, for any
                Claim brought forward in violation of this section. The
                preceding 180-day limitation does not apply to New Jersey
                residents.
              </p>

              <h3 className="text-base font-semibold text-ink">
                WAIVER OF TRIAL BY JURY AND CLASS, REPRESENTATIVE, AND PRIVATE
                ATTORNEY GENERAL ACTIONS
              </h3>
              <p className="text-xs">
                YOU UNDERSTAND AND AGREE THAT, BY ENTERING INTO THESE TERMS
                &amp; CONDITIONS, WE ARE EACH AGREEING TO BINDING ARBITRATION OF
                ANY DISPUTES, WAIVING THE RIGHT TO A TRIAL BY JURY.
                ADDITIONALLY, WE EACH AGREE THAT ANY AND ALL DISPUTES MUST BE
                BROUGHT IN THE PARTIES&apos; INDIVIDUAL CAPACITY. WE ARE ALSO
                EACH WAIVING THE RIGHT TO PARTICIPATE IN A CLASS, MASS,
                REPRESENTATIVE, PRIVATE ATTORNEY GENERAL ACTION OR PROCEEDING,
                OR SIMILAR PROCEEDING, WITH RESPECT TO THE CLAIMS COVERED BY
                THIS PROVISION, WHETHER SUCH CLAIMS ARE SUBJECT TO MANDATORY
                ARBITRATION OR ARE BROUGHT IN ANY OTHER COURT OR TRIBUNAL,
                INCLUDING SMALL CLAIMS, AS SET FORTH BELOW. YOU AGREE THAT YOU
                HAVE EXPRESSLY AND KNOWINGLY WAIVED THESE RIGHTS. ANY DISPUTE
                ABOUT WHETHER A CLAIM IS BROUGHT AS A CLASS, MASS,
                REPRESENTATIVE, PRIVATE ATTORNEY GENERAL ACTION OR PROCEEDING,
                OR SIMILAR PROCEEDING, MUST BE DECIDED BY THE ARBITRATOR. YOU
                AGREE TO INDEMNIFY US FOR ANY COSTS INCURRED, INCLUDING
                REASONABLE ATTORNEYS&apos; FEES, FOR ANY CLAIM BROUGHT FORWARD
                IN VIOLATION OF THIS SECTION.
              </p>

              <h3 className="text-base font-semibold text-ink">
                DISPUTE RESOLUTION AND MANDATORY ARBITRATION OR SMALL CLAIMS
                COURT
              </h3>
              <p>
                For disputes or claims you have against {BRAND_NAME}, you must
                first, as described above, give us 60 days to resolve your claim
                by sending a written description of your claim to{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                or calling{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline"
                >
                  {PHONE_DISPLAY}
                </a>
                . You and we each agree to negotiate your claim in good faith.
                You agree that you may not commence any arbitration unless you
                and we are unable to resolve the claim within 60 days after we
                receive your claim description and you have made a good faith
                effort to resolve your claim directly with us during that time.
              </p>
              <p>
                If we are unable to resolve your claim within 60 days despite
                those good faith efforts, then either you or we may start
                arbitration. Arbitration is more informal than a lawsuit in
                court. Arbitration uses a neutral arbitrator instead of a judge
                or jury, and court review of an arbitration award is very
                limited if at all. However, except as set forth below, an
                arbitrator can award the same damages and relief on an
                individual basis that a court can award to an individual. An
                arbitrator will apply these Terms &amp; Conditions as a court
                would.
              </p>
              <p>
                Any and all disputes of any nature arising out of or relating to
                the parties hereunder, including the breach, termination or
                validity thereof, shall be finally resolved by binding
                arbitration in accordance with the International Institute for
                Conflict Prevention and Resolution (&ldquo;CPR&rdquo;) Rules for
                Administered Arbitration (the &ldquo;Administered Rules&rdquo; or
                &ldquo;Rules&rdquo;) by a sole neutral arbitrator appointed by
                the CPR. The arbitrator, and not any court, shall have sole
                responsibility to hear and determine challenges to the
                jurisdiction of the arbitrator. Additionally, the arbitration
                shall be governed by New York law and the Federal Arbitration
                Act, 9 U.S.C. &sect;&sect; 1 et seq., and judgment upon the
                award rendered by the arbitrator, if any, may be entered by any
                court having jurisdiction thereof. The place of the arbitration
                shall be New York City, New York or by, at the request of either
                party, via remote video conferencing tool (e.g., Zoom or
                similar video conferencing tool). The arbitrator shall have no
                power to award damages beyond what is provided for in these
                Terms &amp; Conditions. The arbitrator shall award the
                prevailing party its costs so incurred, including reasonable
                attorneys&apos; fees. If either party fails to participate in
                the arbitration the arbitrator shall award judgment in favor of
                the other party. If a party fails to comply with the requirement
                to bring any dispute between them via the CPR arbitration
                process, that party shall be responsible for and pay the other
                party&apos;s costs, including reasonable attorneys&apos; fees,
                to defend such an action and seek to have the matter put before
                the CPR.
              </p>
              <p>
                The arbitrator may award injunctive or declaratory relief only in
                favor of the party specifically seeking such relief and only to
                the limited extent necessary to provide relief warranted by that
                party&apos;s claim; and unless otherwise mutually agreed by the
                parties in writing, the arbitrator may not consolidate more than
                one person&apos;s claims, and may not otherwise preside over any
                form of a representative or class proceeding. The arbitrator
                shall decide all issues relating to jurisdiction and
                arbitrability and the interpretation, applicability, formation,
                existence, validity, scope, or enforceability of this Mandatory
                Arbitration provision. Claims, if any, determined by the
                arbitrator not to be within the scope of this Mandatory
                Arbitration provision must be brought exclusively in a Federal
                or State court located in New York County, the State of New
                York, USA. Judgment on the award issued by the arbitrator may be
                entered in any court having jurisdiction. This Mandatory
                Arbitration provision shall not preclude parties from seeking
                provisional remedies in aid of arbitration from a court of
                appropriate jurisdiction.
              </p>
            </section>

            {/* PROHIBITED ACTIVITIES */}
            <section
              id="prohibited"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                PROHIBITED ACTIVITIES
              </h2>
              <p>
                You agree that the travel services reservations facilities of
                the Site shall be used only to make legitimate reservations or
                purchases for you or for another person for whom you are legally
                authorized to act. You understand that overuse or abuse of the
                travel services reservation facilities of the Site may result in
                you being denied access to such facilities. You may not use this
                Site for any commercial purpose. You agree you will not access,
                monitor or copy any content or information of this Site using
                any robot, spider, scraper or other automated means or any
                manual process for any purpose without our written permission.
                You agree that you will not violate the restrictions in any
                robot exclusion headers on this Site, or bypass or circumvent
                other measures employed to prevent or limit access to this Site.
                You agree you will not modify, copy, distribute, transmit,
                display, perform, reproduce, publish, license, create derivative
                works from, transfer, or sell or re-sell any information,
                content, graphics, software, products, or services obtained from
                or through this Site or call center. You agree you will not use
                a frame or border environment around the Site, or other framing
                technique to enclose any portion or aspect of the Site, or
                mirror or replicate any portion of the Site, and that you will
                not sell, offer for sale, transfer, or license any portion of
                the Site in any form to any third parties.
              </p>
              <p>
                You agree you will not use any device, software, or routine that
                interferes, or attempts to interfere, with the normal operation
                of our Site, or take any action that imposes an unreasonable
                load on our equipment. You will not disguise the origin of the
                information you transmit through the Site, whether to navigate
                the Site, make a travel reservation or booking, or post any
                content. You must not misuse the Site by knowingly introducing
                viruses, trojans, worms, logic bombs or other material, which
                is malicious, offensive, defamatory or technologically harmful.
                You must not attempt to gain unauthorized access to the Site,
                the server on which the Site is stored or any server, computer
                or database connected to the Site.
              </p>
              <p>
                You must not attack the Site via a denial-of-service attack or a
                distributed denial-of service attack. We will not be liable for
                any loss or damage caused by a distributed denial-of-service
                attack, viruses or other technologically harmful material that
                may infect your computer equipment, computer programs, data or
                other proprietary material due to your use of the Site or to your
                downloading of any material posted on it, or on any website
                linked to it. We reserve the right to cancel your {BRAND_NAME}{" "}
                account and terminate your use of the Site if you violate any of
                the above prohibitions.
              </p>
            </section>

            {/* BOOKING PROCESS & SERVICE FEES */}
            <section
              id="booking-process"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                BOOKING PROCESS
              </h2>
              <p>
                For your convenience, our use of the following terms in these
                Terms &amp; Conditions shall have the applicable meaning below:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong className="text-ink">&ldquo;Service Element&rdquo;</strong>{" "}
                  &ndash; a singular product or service listed on the Site that
                  can be booked independently of any other service (e.g., car,
                  hotel, flight).
                </li>
                <li>
                  <strong className="text-ink">&ldquo;Travel Supplier&rdquo;</strong>{" "}
                  &ndash; a vendor of one or more Service Elements (e.g.,
                  hotels, car suppliers, airlines). {BRAND_NAME} does not act as
                  principal but makes arrangements with third-party vendor
                  Travel Suppliers for Service Elements, all as defined above.
                </li>
                <li>
                  <strong className="text-ink">&ldquo;Booking&rdquo;</strong>{" "}
                  &ndash; a negotiation process with the Travel Supplier carried
                  out by you while using this Site for the purpose of obtaining
                  one or more Service Elements that may result in a contract
                  with the Travel Supplier at the time we receive full payment
                  and accept your offer.
                </li>
              </ul>
              <p>
                In order to complete a Booking the following steps are taken to
                ensure its validity: When we place Service Elements on our Site,
                we are inviting you to make an offer for their purchase. You do
                not make this offer until you press &ldquo;Book&rdquo; on the
                payment page (entitled &ldquo;Review Trip Details and
                Book&rdquo;) of the Site. Once you have done so you have made{" "}
                {BRAND_NAME} an offer (which cannot be withdrawn if you change
                your mind) to purchase the relevant Service Element(s) from the
                relevant Travel Supplier(s) (your &ldquo;Booking&rdquo;). We are
                free to accept your offer on behalf of the relevant Travel
                Supplier or to reject it, at our sole discretion. The{" "}
                {BRAND_NAME} email confirmation is NOT the contractual acceptance
                of the Booking, but merely an acknowledgement that we have
                received your offer. We will need to check the availability of
                the relevant Service Element(s). If the relevant Service Element
                is available, your Booking will be processed. The contract
                pertaining to the relevant Booking is formed when payment in
                full has been received.
              </p>
              <p>
                Each Service Element listed in your Booking is provided by the
                respective Travel Supplier. Frequent traveler points and/or miles
                may or may not be available for any portion of your Booking. You
                must check this with the relevant Travel Supplier. You
                acknowledge and agree that we have no responsibility for whether
                or not you receive frequent travel points and/or miles from
                Travel Suppliers for your Booking. Once you have completed your
                Booking, you cannot transfer or change the name(s) or
                destination(s) listed in your Booking. Your Booking will be
                fulfilled on the delivery date set out in your ticket
                information email or, if no delivery date is specified, then on
                the date the ticket is issued, unless there are exceptional
                circumstances.
              </p>
              <p>
                These Terms &amp; Conditions and any tickets issued hereunder
                incorporate by reference the terms of each airline&apos;s
                contract of carriage. Passengers may inspect the full text of
                the contract of carriage at each airline&apos;s airport or city
                ticket offices. Passengers have the right, upon request to the
                airlines, to receive free of charge by mail or other delivery
                service the full text of the contract of carriage. The
                incorporated terms of the contract of carriage may include: (1)
                Limits on the airline&apos;s liability for personal injury or
                death of passengers, and for loss, damage, or delay of goods and
                baggage, including fragile or perishable goods; (2) Claim
                restrictions, including time periods within which passengers
                must file a claim or bring an action against the airline for its
                acts or omissions or those of its agents; (3) Rights of the
                airline to change terms of the contract; (4) Rules about
                reconfirmation of reservations, check-in times, and refusal to
                carry; (5) Rights of the airline and limitations concerning
                delay or failure to perform service, including schedule changes,
                substitution of alternate airline or aircraft, and rerouting.
              </p>

              <h3 className="text-base font-semibold text-ink pt-2">
                Pricing, Taxes/Fees, and Payment
              </h3>
              <p>
                Our total prices include all taxes and fees applicable to
                airfare, hotel accommodation, car rentals and activities
                included in your Booking, unless stated otherwise in your ticket
                information email or in these Terms &amp; Conditions. Additional
                fuel surcharges, security, baggage, seat reservation, hotel
                incidentals, and other applicable service charges may apply
                which will be charged by the relevant Travel Supplier at time of
                check-in. You are solely responsible for any such additional
                charges due to the Travel Supplier and acknowledge and agree that
                we have no liability or responsibility to you for the same. If
                you have any questions about such charges, please contact the
                relevant Travel Supplier directly.
              </p>
              <p>
                Prices quoted for Service Element(s) do not include liability
                insurance, collision damage waiver, personal accident insurance,
                personal effects protection, drop-off charges, gas, child safety
                seats, ski racks or incidental room charges at the hotel
                (telephone, movies, energy surcharges and any applicable
                increases in taxes). All such charges must be paid at the car
                rental pick-up location and/or at the check-in counter at the
                hotel. Prices quoted also do not include any additional flight
                fuel surcharges or other surcharges which may be imposed from
                time to time by the relevant Travel Supplier or authorities, all
                of which must be paid by you.
              </p>
              <p>
                Payment by you must be made in full with a valid credit or debit
                card at the time of Booking. {BRAND_NAME} accepts all major
                credit or debit cards with a verifiable billing address. You
                hereby authorize {BRAND_NAME} and its authorized third party to
                process the charge to the credit or debit card you provide to us
                for the total amount of your Booking. Prior to your travel, if
                your credit or debit card payment has not been processed in
                full, we may reach out to you to complete your payment against
                the itinerary you reserved and/or tickets issued for your
                travel. If we are unable to reach you or don&apos;t receive your
                payment prior to your travel date, we reserve the right to
                cancel your reservation without liability. A reservation is not
                complete until confirmed and ticketed.
              </p>

              {/* Service Fees & Post-Ticketing Fees */}
              <div className="rounded-2xl border border-border-warm bg-linen/70 p-5 space-y-4">
                <h3 className="text-base font-semibold text-ink">
                  1. Transaction &amp; Booking Service Fees (up to $40.00)
                </h3>
                <p className="text-xs">
                  Service fees will be converted into your local currency on the
                  payment page. ** Passenger types = Adult, child, senior,
                  infant, student, military. Transaction service fees are
                  generally non-refundable and are subject to change without
                  notice. Transaction Service Fee for cancellations requested
                  within 24 hours of making the booking are refundable.
                  Transaction Service Fee for cancellations requested beyond 24
                  hours of making the booking are non-refundable. You will only
                  be charged the final total amount as shown.
                </p>
                <ul className="list-disc space-y-1 pl-5 text-xs">
                  <li>
                    Online vacation package booking service fees are up to $50
                    per passenger.
                  </li>
                  <li>
                    Business and First Class Airfares &ndash; Service fees are
                    up to $200 per passenger.
                  </li>
                  <li>
                    Multi-city and Open-jaw trips &ndash; Service fees are up to
                    $100 per passenger.
                  </li>
                  <li>
                    Alternate Date &amp; Nearby Airport &ndash; Service fees are
                    up to $55 per passenger.
                  </li>
                  <li>
                    Fusion Fares/Value Deals &ndash; Service fees are up to $100
                    per passenger.
                  </li>
                  <li>
                    Unaccompanied Minor Tickets &ndash; Service fees are up to
                    $100 per passenger.
                  </li>
                  <li>
                    Call Center booking service fees (including complex
                    multi-city trips) can range from $15 to $250 per Economy
                    passenger and up to $500 for Premium Economy/Business and
                    First Class passenger (up to $125 for senior citizens for
                    Economy and $250 for Premium Economy/Business and First
                    Class).
                  </li>
                </ul>
                <p className="text-xs font-semibold text-ink">
                  Important Note: All service fees are subject to change without
                  notice. YOU WILL BE CHARGED THE FINAL TOTAL PRICE AS QUOTED
                  REGARDLESS OF ANY CHANGE OR VARIANCE IN THE SERVICE FEES.
                </p>

                <h3 className="text-base font-semibold text-ink pt-2">
                  2. OUR POST-TICKETING FEES
                </h3>
                <div className="overflow-x-auto rounded-xl border border-border-warm bg-card">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-sand/80 font-semibold text-ink">
                      <tr>
                        <th className="p-3">Applies To</th>
                        <th className="p-3">For</th>
                        <th className="p-3">Amount per Ticket</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-warm">
                      <tr>
                        <td className="p-3 font-semibold text-ink">
                          Agent Assisted Cancellation (within 24 hrs)
                        </td>
                        <td className="p-3">
                          Cancellation requested within 24 hours of booking (USA
                          Web-sites Only)
                        </td>
                        <td className="p-3">
                          Domestic: $75 | International: $100 | Business/First:
                          $100
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-ink">
                          Cancellation w/ Future Credit (beyond 24 hrs)
                        </td>
                        <td className="p-3">Economy / Business &amp; First</td>
                        <td className="p-3">
                          Economy: $75 Domestic / $75 Int&apos;l | Business/First:
                          $100
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-ink">
                          Cancellation w/ Refund (beyond 24 hrs)
                        </td>
                        <td className="p-3">Economy / Business &amp; First</td>
                        <td className="p-3">
                          Economy: $150 Domestic / $250 Int&apos;l | Business/First:
                          $250
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-ink">
                          Changes to Existing Tickets (Exchange)
                        </td>
                        <td className="p-3">
                          Under $1,000 / $1,000 or more
                        </td>
                        <td className="p-3">
                          Under $1,000: Up to $200 | $1,000+: $200 or 15%
                          (whichever higher)
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-ink">
                          Agent Assisted Waivers (Special Services)
                        </td>
                        <td className="p-3">
                          Death/Bereavement, Duplicate, Infant, Medical,
                          Military, Name Correction, Routing, Visa Issues
                        </td>
                        <td className="p-3">
                          Economy: $75 Domestic / $100 Int&apos;l | Business/First:
                          $100 Domestic / $200 Int&apos;l
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs">
                  We offer Special Discounts under our Compassion Exception
                  Policy (CEP) for Military, Bereavement, and certain
                  disabilities. All Airline Refunds/Future Credits are subject
                  to each airline fare rules, policies and procedures. Service
                  fees on all changes, refunds, cancellations and future credits
                  will be charged on a per passenger, per ticket basis.
                  Post-ticketing service fees are non-refundable and are in
                  addition to any airline and/or other supplier imposed fees and
                  charges.
                </p>
                <p className="text-xs">
                  Trip protection insurance is refundable within 10 days of
                  purchase if travel has not commenced, and you have called our
                  customer service center to cancel. All cancellations must be
                  done over the phone only. Refund processing generally takes
                  30&ndash;90 days from receipt of your request to receiving
                  credit on your statement. If the supplier declines the refund,{" "}
                  {BRAND_NAME} will refund you our post-ticketing service fees
                  (original booking fees remain non-refundable).
                </p>
              </div>
            </section>

            {/* PROMO CODES, NEWSLETTERS & SMS ALERTS */}
            <section
              id="promo-codes"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                PROMO CODES
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  {BRAND_NAME} may issue certain promo codes which are generally
                  valid for online travel reservations and bookings, though some
                  specific {BRAND_NAME} promo codes may only be used over the
                  phone through our customer service center.
                </li>
                <li>
                  We invite you to sign up for our newsletter to receive promo
                  codes by email.
                </li>
                <li>
                  The maximum discount from all {BRAND_NAME} promo codes is the
                  value of our service fees and/or &ldquo;Traveler Assist&rdquo;
                  fees (up to 70%).
                </li>
                <li>
                  {BRAND_NAME} promo codes are non-transferable, cannot be sold
                  or bartered and hold no cash value.
                </li>
                <li>
                  To receive the value of the discount, a valid promo code must
                  be entered in the promo code link on payment page. In no
                  circumstances will the credit be applied after purchase is
                  made.
                </li>
                <li>
                  {BRAND_NAME} promo codes offers may be revised or withdrawn
                  any time without notice and may not be combined with another
                  offer. We reserve the right to decline any transaction that
                  may have had an error in promo code value even after the
                  booking is created and booking receipt is issued.
                </li>
              </ul>

              <h3 className="text-base font-semibold text-ink pt-2">
                NEWSLETTERS
              </h3>
              <p>
                By signing up to our newsletter you agree to receive periodic
                emails from {BRAND_NAME}, including travel deals, updates,
                promotional content, discounts, and other offers related to our
                travel services. You may unsubscribe from the newsletter at any
                time by clicking the &ldquo;unsubscribe&rdquo; link provided in
                promotional emails or manage preferences through your ClubMiles
                account. Promo code offers are valid on service fees only.
              </p>

              <h3 className="text-base font-semibold text-ink pt-2">
                SMS ALERTS ({BRAND_NAME} SMS Alerts - Terms of Service)
              </h3>
              <p>
                By signing up for {BRAND_NAME} text alerts, you agree to receive
                automated promotional short text messages (&ldquo;SMS&rdquo;)
                per month from {BRAND_NAME}&apos;s short code: 812345. You
                acknowledge and understand that your consent is not a condition
                of purchase. Standard carrier message and data rates may apply.
                You can cancel the SMS service at any time by texting
                &ldquo;STOP&rdquo; to 812345. Unsubscribing from promotional SMS
                will not preclude us from sending service-related SMS in
                connection with an existing {BRAND_NAME} booking. For questions
                about SMS services, email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                and read our{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-terracotta underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </section>

            {/* FARE CHANGES & PAYMENT ACCEPTANCE */}
            <section
              id="payment-policy"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                FARE CHANGES AND POST PAYMENT PRICE GUARANTEE
              </h2>
              <p>
                Prior to your form of payment being processed and accepted
                successfully, if there is a change in the price of air fare or
                any other change, you may be notified of this change and only
                upon such notification you have the right to either accept or
                decline this transaction. If you elect to decline this
                transaction, you will not be charged. Upon successful acceptance
                and processing of your payment (credit/debit card), we guarantee
                that we will honor the total final quoted price of the airline
                tickets regardless of any changes or fluctuation in the price of
                air fare.
              </p>

              <h3 className="text-base font-semibold text-ink">
                PAYMENT ACCEPTANCE POLICY
              </h3>
              <p>
                We accept credit cards and debit cards issued in US, Canada and
                several other countries as listed in the billing section, as
                well as AE/AP billing addresses. Your credit/debit card may be
                billed in multiple charges totaling the final total price. If
                your credit/debit card or other form of payment is not processed
                or accepted for any reason, we will notify you within 24 hours.
                All hotel, car rental and tour/activity bookings are only
                confirmed upon delivery of complete confirmation details to the
                email you provided with your reservation. When certain
                transactions are determined to be high-risk by our systems, we
                may contact you or your bank to establish validity before
                processing.
              </p>
            </section>

            {/* CLUBMILES */}
            <section
              id="clubmiles"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                CLUBMILES TERMS AND CONDITIONS
              </h2>
              <p className="text-xs font-semibold text-ink">
                PLEASE READ THESE TERMS AND CONDITIONS CAREFULLY. BY ACCESSING
                OR PARTICIPATING IN THE CLUBMILES PROGRAM, YOU AGREE TO BE BOUND
                BY THESE TERMS, INCLUDING MANDATORY ARBITRATION AND CLASS ACTION
                WAIVER.
              </p>
              <p>
                The ClubMiles Program (the &ldquo;Program&rdquo;) is a rewards
                program operated and offered by OTG Club Miles LLC
                (&ldquo;ClubMiles&rdquo;) to users of {BRAND_NAME} and
                participating affiliate sites. Only residents of the United
                States (18+) and Canada (age of majority) with a valid email
                address are eligible. When you create an account on {BRAND_NAME}
                , you are enrolled in Bronze tier unless you opt out. Silver,
                Gold (2x Points), and Platinum (3x Points) tiers unlock
                additional earning multipliers on Qualifying Purchases (1 Point
                per dollar on stand-alone flights; 2 Points per dollar on
                stand-alone hotels, rental cars, and bundled Ancillary
                Offerings). Points generally expire if no Qualifying Purchase is
                made within a 2-year period, and a minimum of 1,000 Points is
                required for instant redemption toward eligible Service Fees or
                Ancillary Offering Fees (Travel Assist Classic, Support Package,
                Flexible Ticket, Flexible Ticket Bundle, TAC Bundle). Your tier
                expires 365 days from your last booking date. ClubMiles may
                modify, suspend, or terminate the Program at any time. For
                questions regarding ClubMiles, contact{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            {/* AIRLINE, CREDIT CARDS, BAGGAGE, SCHEDULES, VISA, HUMAN ERROR */}
            <section
              id="airline-policies"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                CREDIT/DEBIT CARDS, BAGGAGE &amp; AIRLINE POLICIES
              </h2>
              <p>
                <strong className="text-ink">
                  Credit/Debit Card Payments &amp; Declines:
                </strong>{" "}
                All bookings and fares are not guaranteed until ticketed by the
                supplier. Submitting a card places a temporary authorization
                hold; if declined, we will attempt to notify you within 72
                hours. You agree not to dispute legitimate charges after tickets
                or confirmations are delivered. Phone transactions with Customer
                Service may be recorded.
              </p>
              <p>
                <strong className="text-ink">
                  Seats, Meals, Frequent Flyer &amp; Special Requests:
                </strong>{" "}
                All seat, meal, and frequent flyer requests are requests only
                and are not guaranteed. Please confirm directly with the
                airline prior to departure (visit our{" "}
                <Link
                  href="/airlines"
                  className="font-semibold text-terracotta underline"
                >
                  Airlines Directory
                </Link>{" "}
                for carrier details).
              </p>
              <p>
                <strong className="text-ink">
                  Baggage Policy &amp; Connecting Flights:
                </strong>{" "}
                Airlines frequently assess baggage fees ranging from $15 to
                $200+ per bag depending on size, weight, and carrier. On
                multi-airline connecting itineraries, you may need to reclaim
                and re-check bags at connecting airports and pay applicable
                carrier baggage fees. Optional airline services (seat
                assignments, prepaid bags) are governed by the operating
                carrier&apos;s terms.
              </p>
              <p>
                <strong className="text-ink">
                  Airline Schedule Changes, Cancellations &amp; Overbooking:
                </strong>{" "}
                Airlines may modify flight numbers, times, routing, or cancel
                service due to seasonal demand, fuel costs, terminal changes,
                weather, or force majeure. {BRAND_NAME} is not liable for
                airline-initiated schedule changes, missed connections, or
                overbooked flights. For Low Cost Carriers (such as Frontier or
                Spirit), contact the carrier directly for schedule changes. We
                recommend confirming your flight directly with the airline
                24&ndash;72 hours prior to departure.
              </p>
              <p>
                <strong className="text-ink">
                  Unaccompanied Minors, Visas &amp; General Restrictions:
                </strong>{" "}
                Unaccompanied minor rules vary by airline (service fee up to
                $100.00 may apply). All travelers are solely responsible for
                verifying passport, transit visa, and entry requirements (see{" "}
                <a
                  href="https://www.travel.state.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-terracotta underline"
                >
                  www.travel.state.gov
                </a>
                ).
              </p>
              <p>
                <strong className="text-ink">
                  Human Error &amp; Itinerary Re-Confirmation:
                </strong>{" "}
                If one of our agents makes a booking error, notify us within 24
                hours of receiving your itinerary (compensation capped at
                collected service fees plus a $50 redemption coupon valid for 12
                months). Travelers must review names, dates, flight numbers,
                and routing immediately and report any discrepancy by phone
                within 4 hours of booking completion.
              </p>
              <p>
                <strong className="text-ink">
                  Hazardous Materials &amp; Disinsection:
                </strong>{" "}
                Federal law forbids carrying hazardous materials aboard aircraft
                (49 U.S.C. 5124). Some destination countries require aircraft
                cabin disinsection prior to or during flight (see U.S. DOT
                aviation policy).
              </p>
            </section>

            {/* HOTEL RESERVATIONS */}
            <section
              id="hotel-rules"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                HOTEL RESERVATIONS RULES AND REGULATIONS
              </h2>
              <p>
                Hotel photos and amenity descriptions are provided by suppliers.
                Bedding type, non-smoking rooms, and pet requests are not
                guaranteed—please verify pet policies and airport shuttle fees
                directly with the property. Special rates (Corporate,
                Government/Military, AAA, AARP) require eligible ID at check-in.
                No refunds are issued for early departures or no-shows.
                Pre-paid reservations are charged full base room amount at
                booking; properties collect resort fees, daily taxes, and
                incidentals at check-in. {BRAND_NAME} hotel booking service fees
                are up to $42 per room per night (non-refundable), with change
                or cancellation processing fees up to $25 per room in addition
                to property penalties. If you do not receive a confirmation
                number within 72 hours, contact{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
            </section>

            {/* CAR BOOKINGS */}
            <section
              id="car-rules"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                CAR BOOKINGS RULES AND REGULATIONS
              </h2>
              <p>
                All car rentals include a non-refundable {BRAND_NAME} service
                fee up to $40 charged at booking (plus optional car rental
                insurance if purchased). Changes and cancellations carry a{" "}
                {BRAND_NAME} fee of up to US$15 in addition to supplier
                penalties. Drivers must meet minimum age requirements and
                present a valid physical driver&apos;s license and credit card
                in the primary driver&apos;s name (or International Driver&apos;s
                Permit / utility bill for local renters where required). Daily
                rates reflect a 24-hour period; weekly rates reflect 5&ndash;7
                days; one-way drop-offs, late returns, fuel, child seats, and
                excess mileage incur additional agency fees.
              </p>
              <p className="text-xs text-ink-muted">
                Copyright Notice: Copyright 2026. Automotive Images are the
                copyright of their respective owners, including among other,
                Izmo, Inc. All Rights Reserved.
              </p>
            </section>

            {/* VACATION PACKAGES */}
            <section
              id="vacation-packages"
              className="scroll-mt-24 space-y-3 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                VACATION PACKAGE RULES &amp; REGULATIONS
              </h2>
              <p>
                All vacation package prices are displayed in USD, are
                non-transferrable, and require full credit card payment at
                booking. All travelers on a single booking record must travel on
                the same itinerary; name changes and origin/destination changes
                are not permitted once booked. Change or cancellation requests
                must be made by phone prior to departure ($75 per passenger
                flight fee, $25 per room/night hotel fee, and $15 car fee in
                addition to supplier fees and fare differences). For travel
                protection plan benefits administered by Trip Mate, call
                1-844-777-6859.
              </p>
            </section>

            {/* SUBMISSIONS, DMCA & MISCELLANEOUS */}
            <section
              id="submissions"
              className="scroll-mt-24 space-y-4 border-t border-border-warm pt-8"
            >
              <h2 className="font-serif text-2xl font-semibold text-ink">
                SUBMISSIONS, COPYRIGHT INFRINGEMENT &amp; GENERAL TERMS
              </h2>
              <p>
                <strong className="text-ink">
                  Submissions, Feedback &amp; Reviews:
                </strong>{" "}
                By submitting reviews, comments, or feedback to {BRAND_NAME},
                you grant {BRAND_NAME} and its affiliates a worldwide,
                non-exclusive, royalty-free, perpetual license to use, publish,
                and display such non-confidential submissions, and warrant that
                your content is lawful and non-infringing.
              </p>
              <p>
                <strong className="text-ink">
                  Reporting Claims of Copyright Infringement (DMCA):
                </strong>{" "}
                Submit DMCA notices containing all required statutory elements
                to: {BRAND_NAME}, {COMPANY_ADDRESS_FULL}, United States, Attn:
                Legal Team, or via email at{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                .
              </p>
              <p>
                <strong className="text-ink">
                  Authority to Communicate, Copyrights &amp; Seller of Travel:
                </strong>{" "}
                &copy; 2006&ndash;2026 {BRAND_NAME}. All rights reserved.
                Registered Seller of Travel: California CST #2073455 (not a
                participant in the California Travel Consumer Restitution Fund;
                bond issued by American Contractors Indemnity Company for
                $10,000); Florida ST37449; Iowa SOT #967; Washington WASOT
                #602755832. These Terms &amp; Conditions are severable, include
                termination and anti-scraping provisions, and create no joint
                venture, partnership, or agency relationship.
              </p>
              <p>
                <strong className="text-ink">Service Help:</strong> Visit our{" "}
                <Link
                  href="/support"
                  className="font-semibold text-terracotta underline"
                >
                  Customer Support Center
                </Link>
                , call{" "}
                <a
                  href={PHONE_HREF}
                  className="font-mono font-semibold text-terracotta underline"
                >
                  {PHONE_DISPLAY}
                </a>
                , email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-terracotta underline"
                >
                  {SUPPORT_EMAIL}
                </a>
                , or write to Attn: Customer Service &ndash; {BRAND_NAME},{" "}
                {COMPANY_ADDRESS_FULL}, United States.
              </p>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border-warm">
                <a
                  href="#terms-top"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:text-terracotta-hover"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  <span>Back to top</span>
                </a>
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center rounded-full border border-border-warm bg-linen px-5 py-2.5 text-xs font-semibold text-ink hover:bg-sand transition-colors"
                >
                  Read Privacy Policy
                </Link>
              </div>
            </section>
          </article>
        </div>
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
