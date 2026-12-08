import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SiteHeader } from "../../components/SiteHeader";
import { CarPartnerDetailView } from "../../components/CarPartnerDetailView";
import { NewsletterAndFooter } from "../../components/NewsletterAndFooter";
import { CAR_RENTAL_PARTNERS, getCarPartnerBySlug } from "../../data/cars";
import { BRAND_NAME } from "../../data/homepage";

export function generateStaticParams() {
  return CAR_RENTAL_PARTNERS.map((partner) => ({
    slug: partner.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const partner = getCarPartnerBySlug(slug);
  if (!partner) {
    return { title: `Car Rental Guide | ${BRAND_NAME}` };
  }
  return {
    title: `${partner.title} (${partner.code}) | ${BRAND_NAME}`,
    description: `${partner.description} Search live availability, compare vehicle classes, and get 24/7 booking support on ${BRAND_NAME}.`,
  };
}

export default async function CarPartnerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const partner = getCarPartnerBySlug(slug);

  if (!partner) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-linen paper-grain">
      <SiteHeader />
      <main className="flex-1">
        <CarPartnerDetailView partner={partner} />
      </main>
      <NewsletterAndFooter />
    </div>
  );
}
