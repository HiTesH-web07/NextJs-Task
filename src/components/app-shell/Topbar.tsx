"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const DIRECTORY_PATH = "/employees/directory";;

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [pathname]);

 

  useEffect(() => {
    const trimmed = query.trim();
    const onDirectory = pathname === DIRECTORY_PATH;
     if (!trimmed && !onDirectory) {
    return;
  }

    const handle = setTimeout(() => {
      const params = new URLSearchParams(onDirectory ? searchParams.toString() : "");
      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }

      const next = params.toString() ? `${DIRECTORY_PATH}?${params.toString()}` : DIRECTORY_PATH;
      const current = onDirectory
        ? `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`
        : null;

      if (next !== current) {
        router.replace(next, { scroll: false });
      }
    }, 300);

    return () => clearTimeout(handle);
  }, [query]);

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-500 lg:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="relative hidden sm:block">
          <svg xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search employees by name or email"
            className="w-64 rounded-md border border-slate-200 bg-slate-50 py-2 pl-9 pr-8 text-sm text-slate-700 transition-colors focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          title="No new notifications"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setUserMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-full"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
              HR
            </span>
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 z-20 mt-2 w-44 animate-slide-down rounded-md border border-slate-200 bg-white py-1 shadow-lg">
              <p className="px-3 py-2 text-xs text-slate-400">Signed in as demo admin</p>
              <button
                type="button"
                disabled
                className="block w-full cursor-not-allowed px-3 py-2 text-left text-sm text-slate-400"
              >
                Profile settings
              </button>
              <button
                type="button"
                disabled
                className="block w-full cursor-not-allowed px-3 py-2 text-left text-sm text-slate-400"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
