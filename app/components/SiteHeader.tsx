"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { TravelanzoLogo } from "./TravelanzoLogo";
import { BRAND_NAME, PHONE_DISPLAY, PHONE_HREF } from "../data/homepage";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Airlines", href: "/airlines" },
  { label: "Car Rental", href: "/cars" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isNavActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/airlines") {
      return pathname.startsWith("/airlines") || pathname.startsWith("/flights");
    }
    if (href === "/cars") {
      return pathname.startsWith("/cars");
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm/80 bg-linen/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${BRAND_NAME} Home`}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-lg"
        >
          <TravelanzoLogo priority />
        </Link>

        {/* Tactile warm pill navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border border-border-warm bg-card px-1.5 py-1 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full px-5 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sand text-ink font-semibold"
                    : "text-ink-secondary hover:bg-sand/50 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-terracotta p-2.5 sm:px-4 sm:py-2 text-sm font-semibold text-card shadow-[0_2px_8px_rgba(200,90,50,0.25)] transition-all hover:bg-terracotta-hover hover:-translate-y-0.5 active:translate-y-0"
          >
            <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
              <Phone className="h-3 w-3" />
            </span>
            <span className="hidden whitespace-nowrap font-mono tracking-tight sm:inline">{PHONE_DISPLAY}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-warm bg-card text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-border-warm bg-card px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-sand text-ink font-semibold"
                      : "text-ink-secondary hover:bg-sand/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
