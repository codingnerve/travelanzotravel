import React from "react";
import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { AirlinesDirectory } from "../components/AirlinesDirectory";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { BRAND_NAME } from "../data/homepage";

export const metadata: Metadata = {
  title: `Cheap Flights & Airline Booking Guides | ${BRAND_NAME}`,
  description:
    "Browse 60+ airline booking guides, compare global carriers, and get 24/7 human flight support with travelanzotravel.com.",
};

export default function AirlinesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        <AirlinesDirectory />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
