// src/components/Layout.tsx
"use client";

import React, { ReactNode, useEffect, useState } from "react";

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  const [isOnline, setIsOnline] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateStatus = () => setIsOnline(navigator.onLine);

    updateStatus();
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);

    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
     <header className="border-b border-slate-800/50 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-900/80 backdrop-blur-xl shadow-lg shadow-black/20">
        <div className="mx-auto max-w-5xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Brand */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/20">
                  <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold tracking-tight text-slate-100">
                    BudgetBox
                  </span>
                  <span className="text-xs text-slate-400">
                    Offline-first budgeting
                  </span>
                </div>
              </div>
            </div>

            {/* Status Indicator */}
            <div className="flex items-center gap-3">
              <div
                className={
                  "inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all " +
                  (isOnline
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 shadow-emerald-500/10"
                    : "border-amber-500/20 bg-amber-500/10 text-amber-300 shadow-amber-500/10")
                }
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className={
                      "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 " +
                      (isOnline ? "bg-emerald-400" : "bg-amber-300")
                    }
                  />
                  <span
                    className={
                      "relative inline-flex h-2 w-2 rounded-full " +
                      (isOnline ? "bg-emerald-400" : "bg-amber-300")
                    }
                  />
                </span>
                <span>{isOnline ? "Connected" : "Offline Mode"}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  );
}
