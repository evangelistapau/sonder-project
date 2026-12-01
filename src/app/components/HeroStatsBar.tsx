"use client";

import { useSonderStore } from "../lib/use-sonder-store";

export function HeroStatsBar() {
  const { stats, hydrated } = useSonderStore();

  const handleGetStarted = () => {
    const board = document.getElementById("unsent-board");
    if (board) {
      board.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        const input = document.getElementById("sonder-message-input");
        input?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="mt-8 rounded-2xl border border-[#E5DDD0] bg-white/80 p-5 shadow-[0_12px_36px_-24px_rgba(31,29,26,0.28)] backdrop-blur-sm sm:p-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#847A6F]">
              Stories Left
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#1F1D1A] sm:text-3xl">
              {hydrated ? stats.totalMessages : "—"}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#847A6F]">
              Words of Comfort
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#1F1D1A] sm:text-3xl">
              {hydrated ? stats.approvedReplies : "—"}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#847A6F]">
              Open Prompts
            </p>
            <p className="mt-1 font-serif text-2xl font-medium text-[#1F1D1A] sm:text-3xl">
              2
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleGetStarted}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1F1D1A] px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-all hover:bg-[#38332D] active:scale-[0.99]"
          >
            <span>Get Started</span>
            <span aria-hidden="true" className="text-base leading-none">
              ↓
            </span>
          </button>
          <a
            href="#letter"
            className="inline-flex items-center justify-center rounded-full border border-[#D8CEBF] bg-[#FAF7F2] px-5 py-3 text-sm font-medium text-[#4D463E] transition-colors hover:border-[#B9AC99] hover:text-[#1F1D1A]"
          >
            Read our letter
          </a>
        </div>
      </div>
    </div>
  );
}
