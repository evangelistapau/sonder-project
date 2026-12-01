"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7DFD3]/80 bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-[#1F1D1A]"
        >
          <span className="font-serif text-2xl font-medium tracking-tight">
            Sonder
          </span>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[#7A7167] sm:inline">
            Seeking Stories
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-5">
          {!isAdmin ? (
            <>
              <a
                href="#letter"
                className="rounded-full px-3 py-1.5 text-sm text-[#5A524A] transition-colors hover:bg-[#EFE9DF] hover:text-[#1F1D1A]"
              >
                Our Letter
              </a>
              <a
                href="#unsent-board"
                className="rounded-full px-3 py-1.5 text-sm text-[#5A524A] transition-colors hover:bg-[#EFE9DF] hover:text-[#1F1D1A]"
              >
                Stories
              </a>
            </>
          ) : (
            <Link
              href="/"
              className="rounded-full px-3 py-1.5 text-sm text-[#5A524A] transition-colors hover:bg-[#EFE9DF] hover:text-[#1F1D1A]"
            >
              Back to Public Board
            </Link>
          )}

          <Link
            href="/admin"
            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
              isAdmin
                ? "border-[#1F1D1A] bg-[#1F1D1A] text-[#FAF7F2]"
                : "border-[#D9CFC0] bg-white/70 text-[#5A524A] hover:border-[#B9AC99] hover:text-[#1F1D1A]"
            }`}
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
