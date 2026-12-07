"use client";

import { ErrorBoundary } from "@/components/ui/error-boundary";
import { useEffect, useState, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { CommandPalette } from "./command-palette";
import { MobileNav } from "./mobile-nav";
import { PortalSidebar } from "./portal-sidebar";
import { PortalTopbar } from "./portal-topbar";
import { SkipLink } from "@/components/skip-link";

export function PortalShell({ children }: { children: ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-full lg:pl-60">
      <SkipLink label="Skip to portal content" />
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}
      <PortalSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <PortalTopbar
        onOpenPalette={() => setPaletteOpen(true)}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        sidebarOpen={sidebarOpen}
      />
      <main
        id="main-content"
        className="mx-auto w-full max-w-6xl px-4 pt-5 pb-24 lg:px-6 lg:pb-12"
      >
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>
      <MobileNav />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <Toaster theme="light" position="bottom-right" richColors />
    </div>
  );
}
