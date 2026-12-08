import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { AirlineDetailView } from "../../components/AirlineDetailView";
import { NewsletterAndFooter } from "../../components/NewsletterAndFooter";
import { AIRLINE_GUIDES, getAirlineByFlightSlug } from "../../data/airlines";
import { BRAND_NAME } from "../../data/homepage";

export function generateStaticParams() {
  return AIRLINE_GUIDES.map((airline) => ({
    slug: airline.flightSlug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const airline = getAirlineByFlightSlug(slug);
  if (!airline) {
    return { title: `Airline Guide | ${BRAND_NAME}` };
  }
  return {
    title: `${airline.title} (${airline.code}) | ${BRAND_NAME}`,
    description: `${airline.description} Search live fares, compare routes, and get 24/7 booking support on ${BRAND_NAME}.`,
  };
}

export default async function FlightAirlineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const airline = getAirlineByFlightSlug(slug);

  if (!airline) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        <AirlineDetailView airline={airline} />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
