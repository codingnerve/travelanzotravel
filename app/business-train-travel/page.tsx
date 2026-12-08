import React from "react";
import type { Metadata } from "next";
import { SiteHeader } from "../components/SiteHeader";
import { RailServiceView } from "../components/RailServiceView";
import { NewsletterAndFooter } from "../components/NewsletterAndFooter";
import { RAIL_PAGES } from "../data/rail";
import { BRAND_NAME } from "../data/homepage";

const pageData = RAIL_PAGES["business-train-travel"];

export const metadata: Metadata = {
  title: `${pageData.breadcrumbLabel} | ${BRAND_NAME}`,
  description: pageData.heroSubtitle,
};

export default function BusinessTrainTravelPage() {
  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        <RailServiceView data={pageData} />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
