import React from "react";
import { DollarSign, Globe2, PhoneCall, Tag } from "lucide-react";
import { BRAND_NAME, TRUST_PILLARS, type TrustPillar } from "../data/homepage";

function PillarIcon({ icon }: { icon: TrustPillar["icon"] }) {
  switch (icon) {
    case "globe":
      return <Globe2 className="h-5 w-5 text-sage" />;
    case "phone":
      return <PhoneCall className="h-5 w-5 text-terracotta" />;
    case "dollar":
      return <DollarSign className="h-5 w-5 text-sage" />;
    case "tag":
      return <Tag className="h-5 w-5 text-amber" />;
  }
}

export function WhyTravelersLove() {
  return (
    <section
      id="why-travelanzo"
      aria-labelledby="why-travelanzo-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            The Human Touch
          </span>
          <h2
            id="why-travelanzo-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            What travelers love about {BRAND_NAME}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
          Real people answering the phone, honest fare breakdowns, and steady
          guidance from your first search until you land.
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_PILLARS.map((pillar) => (
          <article
            key={pillar.title}
            className="group relative flex flex-col justify-between rounded-3xl border border-border-warm bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-terracotta/40 hover:shadow-[0_12px_28px_rgba(28,25,23,0.06)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border-warm bg-linen transition-colors group-hover:bg-sand">
                  <PillarIcon icon={pillar.icon} />
                </div>
                <span className="font-mono text-xs font-medium text-ink-muted/80">
                  {pillar.number}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-xl font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                {pillar.description}
              </p>
            </div>

            <div className="mt-6 h-0.5 w-8 rounded-full bg-border-warm transition-all duration-300 group-hover:w-14 group-hover:bg-terracotta" />
          </article>
        ))}
      </div>
    </section>
  );
}
