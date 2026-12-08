import React from "react";
import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { CarRentalHero } from "../components/CarRentalHero";
import { CarRentalDirectory } from "../components/CarRentalDirectory";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { BRAND_NAME } from "../data/homepage";

export const metadata: Metadata = {
  title: `Car Rentals & Top Rental Brand Guides | ${BRAND_NAME}`,
  description:
    "Hit the road with top car rental brands. Compare fleets, transparent pricing, and flexible pick-up locations across the country with 24/7 support.",
};

export default function CarsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        <CarRentalHero />
        <CarRentalDirectory />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
