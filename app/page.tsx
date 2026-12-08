import React from "react";
import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/HeroSection";
import { PartnerStrip } from "./components/PartnerStrip";
import { PopularRoutes } from "./components/PopularRoutes";
import { TravelExpertsBanner } from "./components/TravelExpertsBanner";
import { WhyTravelersLove } from "./components/WhyTravelersLove";
import { NewsletterAndFooter } from "./components/NewsletterAndFooter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <PartnerStrip />
        <PopularRoutes />
        <TravelExpertsBanner />
        <WhyTravelersLove />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
