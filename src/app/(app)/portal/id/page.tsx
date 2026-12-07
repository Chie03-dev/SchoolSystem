"use client";

import type { Metadata } from "next";
import { useEffect, useState } from "react";
import { StudentIdView } from "./id-view";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Digital student ID",
  description: "Presentable student ID with QR, emergency contact, and holographic finish.",
};

export default function StudentIdPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-32 rounded bg-surface-2" />
        <div className="h-40 rounded-xl border border-hairline bg-surface-2/60 shadow-warm" />
      </div>
    );
  }

  return <StudentIdView />;
}
