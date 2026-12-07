"use client";

import { useEffect, useState } from "react";
import { AssignmentsView } from "./assignments-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Assignments",
  description: "Submissions, deadlines, and grading status per subject.",
};

export default function AssignmentsPage() {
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
        <section className="space-y-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
          ))}
        </section>
      </div>
    );
  }

  return <AssignmentsView />;
}
