"use client";

import { useMemo, useState } from "react";
import { SiteHeader } from "../components/SiteHeader";
import { SONDER_PROMPTS } from "../lib/seed-data";
import { formatStoryDate } from "../lib/sonder-store";
import { useSonderStore } from "../lib/use-sonder-store";
import type { ReplyStatus } from "../types/sonder";

export default function AdminDashboardPage() {
  const { snapshot, hydrated, stats, moderateReply, resetStore } =
    useSonderStore();
  const [statusFilter, setStatusFilter] = useState<"all" | ReplyStatus>(
    "pending"
  );

  const messageMap = useMemo(() => {
    return new Map(snapshot.messages.map((m) => [m.id, m]));
  }, [snapshot.messages]);

  const filteredReplies = useMemo(() => {
    if (statusFilter === "all") return snapshot.replies;
    return snapshot.replies.filter((r) => r.status === statusFilter);
  }, [snapshot.replies, statusFilter]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#1F1D1A]">
      <SiteHeader />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10 sm:py-14">
        <div className="flex flex-col gap-4 border-b border-[#E6DDD0] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#847A6F]">
              Private Stewardship
            </p>
            <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#1F1D1A] sm:text-4xl">
              Sonder Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#5A524A]">
              Monitor platform health, message volume, and review replies before
              they go live (Phase 2).
            </p>
          </div>

          <button
            type="button"
            onClick={resetStore}
            className="cursor-pointer self-start rounded-full border border-[#D9CFC0] bg-white px-4 py-2 text-xs font-medium text-[#5A524A] transition-colors hover:border-[#1F1D1A] hover:text-[#1F1D1A] sm:self-auto"
          >
            Reset Demo Data
          </button>
        </div>

        {/* Platform Stats Cards */}
        <section
          aria-label="Platform statistics"
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="rounded-2xl border border-[#E6DDD0] bg-white p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-[#847A6F]">
              Total Messages
            </p>
            <p className="mt-2 font-serif text-3xl text-[#1F1D1A]">
              {hydrated ? stats.totalMessages : "—"}
            </p>
            <p className="mt-1 text-xs text-[#7A7167]">
              Table: <code className="font-mono">Messages</code>
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6DDD0] bg-white p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-[#847A6F]">
              Pending Replies
            </p>
            <p className="mt-2 font-serif text-3xl text-[#8A5446]">
              {hydrated ? stats.pendingReplies : "—"}
            </p>
            <p className="mt-1 text-xs text-[#7A7167]">
              Awaiting review · {hydrated ? stats.approvedReplies : "—"} approved
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6DDD0] bg-white p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-[#847A6F]">
              Database Size
            </p>
            <p className="mt-2 font-serif text-3xl text-[#1F1D1A]">
              {hydrated ? `${stats.sizeKb} KB` : "—"}
            </p>
            <p className="mt-1 text-xs text-[#7A7167]">
              {hydrated ? `${stats.serializedBytes} bytes serialized` : "Calculating..."}
            </p>
          </div>

          <div className="rounded-2xl border border-[#D3DFD0] bg-[#F1F5F0] p-5">
            <p className="text-xs uppercase tracking-[0.15em] text-[#4D664A]">
              Database Health
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4D7C47]" />
              <p className="font-serif text-xl text-[#1F1D1A]">Operational</p>
            </div>
            <p className="mt-2 text-xs text-[#4D664A]">{stats.health}</p>
          </div>
        </section>

        {/* Phase 2 Reply Moderation Queue */}
        <section className="mt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl text-[#1F1D1A]">
                Reply Moderation Queue
              </h2>
              <p className="mt-1 text-sm text-[#6E655B]">
                Approve comforting replies to publish them on the public wall, or
                reject replies that don’t fit the space.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["pending", "approved", "rejected", "all"] as const).map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium capitalize transition-colors ${
                      statusFilter === status
                        ? "bg-[#1F1D1A] text-[#FAF7F2]"
                        : "border border-[#D9CFC0] bg-white text-[#5A524A] hover:border-[#B9AC99]"
                    }`}
                  >
                    {status}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {filteredReplies.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D6CCBC] bg-white/60 p-10 text-center text-sm text-[#7A7167]">
                No {statusFilter === "all" ? "" : statusFilter} replies right
                now.
              </div>
            ) : (
              filteredReplies.map((reply) => {
                const parent = messageMap.get(reply.message_id);
                const prompt = SONDER_PROMPTS.find(
                  (p) => p.id === parent?.prompt_id
                );

                return (
                  <div
                    key={reply.id}
                    className="rounded-2xl border border-[#E6DDD0] bg-white p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE8DC] pb-3">
                      <div className="flex items-center gap-2.5 text-xs text-[#7A7167]">
                        <span className="font-mono">{reply.id}</span>
                        <span>·</span>
                        <span>{formatStoryDate(reply.created_at)}</span>
                        {prompt && (
                          <>
                            <span>·</span>
                            <span>{prompt.shortLabel}</span>
                          </>
                        )}
                      </div>

                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-medium capitalize ${
                          reply.status === "approved"
                            ? "bg-[#E7F0E5] text-[#3F5E3C]"
                            : reply.status === "rejected"
                            ? "bg-[#F7E6E2] text-[#8A4438]"
                            : "bg-[#F6EEDB] text-[#7A6128]"
                        }`}
                      >
                        {reply.status}
                      </span>
                    </div>

                    {parent && (
                      <div className="mt-4 rounded-xl border border-[#EFE8DC] bg-[#FAF7F2] p-3.5 text-xs text-[#6E655B]">
                        <span className="font-mono uppercase tracking-wider text-[#847A6F]">
                          In reply to ({parent.nickname ?? "anonymous"}):
                        </span>
                        <p className="mt-1 font-serif text-sm text-[#3C3630]">
                          “{parent.content}”
                        </p>
                      </div>
                    )}

                    <p className="mt-4 font-serif text-lg leading-relaxed text-[#1F1D1A]">
                      {reply.content}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      {reply.status !== "approved" && (
                        <button
                          type="button"
                          onClick={() => moderateReply(reply.id, "approved")}
                          className="cursor-pointer rounded-full bg-[#3F5E3C] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#324D30]"
                        >
                          Approve &amp; Publish
                        </button>
                      )}
                      {reply.status !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => moderateReply(reply.id, "rejected")}
                          className="cursor-pointer rounded-full border border-[#DFC2BA] bg-[#FDF5F3] px-4 py-1.5 text-xs font-medium text-[#8A4438] transition-colors hover:bg-[#F9E8E3]"
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
