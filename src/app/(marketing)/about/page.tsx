"use client";

import { useEffect, useState } from "react";
import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { SkipLink } from "@/components/skip-link";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: {
    absolute: "Demo - The Student Portal Schools Can Call Their Own",
  },
  description:
    "Grades, attendance, schedules, fees, announcements, and a digital student ID in one calm portal for Philippine schools.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <>
        <div className="h-8 w-32 rounded bg-surface-2" />
        <div className="h-10 w-1/2 max-w-lg rounded bg-surface-2" />
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-48 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
          ))}
        </section>
        <div className="h-48 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
        <div className="h-24 rounded-xl border border-clay/20 bg-clay/10" />
      </>
    );
  }

  return (
    <>
      <SkipLink label="Skip to main content" targetId="main-content" />
      <main id="main-content">
        <Hero />
        <FeatureGrid />
        <HowItWorks />
        <CtaBand />
      </main>
    </>
  );
}
