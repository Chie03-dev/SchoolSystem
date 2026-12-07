"use client";

import { useEffect, useState } from "react";
import { FeesView } from "./fees-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Fees & statement",
  description: "Statement of account, payment history, and outstanding balance.",
};

export default function FeesPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-32 rounded bg-surface-2" />
        <div className="h-10 w-2/3 max-w-md rounded bg-surface-2" />
        <section className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
          ))}
        </section>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 h-56 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
          <div className="space-y-6">
            <div className="h-40 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
            <div className="h-32 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
            <div className="h-32 rounded-xl border border-clay/20 bg-clay/10" />
          </div>
        </div>
      </div>
    );
  }

  return <FeesView />;
}
