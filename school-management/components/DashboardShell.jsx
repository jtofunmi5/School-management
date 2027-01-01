"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";

export default function DashboardShell({ role, announcementCount, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Desktop Sidebar (lg and up) */}
      <aside className="hidden lg:flex w-56 shrink-0 bg-red-200 p-4 flex-col justify-between overflow-y-auto">
        <div>
          <Link href="/" className="flex items-center gap-2.5 px-1">
            <img src="/logo.png" alt="Jtofunmi Institution" width={34} />
            <span className="font-bold text-gray-900 leading-tight">
              Jtofunmi Institution
            </span>
          </Link>
          <Menu role={role} />
        </div>
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-72 max-w-[82vw] h-full bg-red-200 p-4 flex flex-col overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-red-300/70">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img src="/logo.png" alt="Jtofunmi Institution" width={34} />
                <span className="font-bold text-gray-900 text-sm leading-tight">
                  Jtofunmi Institution
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/70 text-gray-800 hover:bg-white cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <Menu role={role} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 min-w-0">
        <Navbar
          announcementCount={announcementCount}
          onMenuClick={() => setMobileOpen(true)}
        />
        <main className="flex-1 bg-white p-3 md:p-4 overflow-y-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
