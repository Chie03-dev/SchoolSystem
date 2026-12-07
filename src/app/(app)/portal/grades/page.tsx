"use client";

import { useEffect, useState } from "react";
import { GradesView } from "./grades-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Grades",
  description: "Quarterly grades, general weighted average, and remarks.",
};

export default function GradesPage() {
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
        <section className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 h-56 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
          <div className="space-y-6">
            <div className="h-40 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
            <div className="h-40 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
          </div>
        </section>
      </div>
    );
  }

  return <GradesView />;
}
