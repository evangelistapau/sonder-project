"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { NOTE_COLOR_STYLES, SONDER_PROMPTS } from "../lib/seed-data";
import { formatStoryDate } from "../lib/sonder-store";
import { useSonderStore } from "../lib/use-sonder-store";
import type { NoteColor, PromptId, SonderMessage } from "../types/sonder";

const COLOR_KEYS: NoteColor[] = [
  "cream",
  "blush",
  "sage",
  "sky",
  "lavender",
  "butter",
];

export function UnsentBoard() {
  const { snapshot, createMessage, createReply } = useSonderStore();

  // Composer state
  const [promptId, setPromptId] = useState<PromptId>(1);
  const [nickname, setNickname] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState<NoteColor>("cream");
  const [postFeedback, setPostFeedback] = useState<string | null>(null);

  // Filter / Search state
  const [filterPrompt, setFilterPrompt] = useState<"all" | PromptId>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Active message modal state
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(
    null
  );
  const [replyText, setReplyText] = useState("");
  const [replySubmittedBanner, setReplySubmittedBanner] = useState(false);

  const selectedPrompt =
    SONDER_PROMPTS.find((p) => p.id === promptId) ?? SONDER_PROMPTS[0];

  const approvedRepliesByMessage = useMemo(() => {
    const map = new Map<string, number>();
    for (const reply of snapshot.replies) {
      if (reply.status === "approved") {
        map.set(reply.message_id, (map.get(reply.message_id) ?? 0) + 1);
      }
    }
    return map;
  }, [snapshot.replies]);

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return snapshot.messages.filter((msg) => {
      if (filterPrompt !== "all" && msg.prompt_id !== filterPrompt) {
        return false;
      }
      if (!q) return true;
      const hay = `${msg.nickname ?? "anonymous"} ${msg.content}`.toLowerCase();
      return hay.includes(q);
    });
  }, [snapshot.messages, filterPrompt, searchQuery]);

  const activeMessage: SonderMessage | null = useMemo(() => {
    if (!selectedMessageId) return null;
    return (
      snapshot.messages.find((m) => m.id === selectedMessageId) ?? null
    );
  }, [snapshot.messages, selectedMessageId]);

  const activeApprovedReplies = useMemo(() => {
    if (!activeMessage) return [];
    return snapshot.replies.filter(
      (r) => r.message_id === activeMessage.id && r.status === "approved"
    );
  }, [snapshot.replies, activeMessage]);

  const handleCreateMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    createMessage({
      nickname,
      content,
      prompt_id: promptId,
      color,
    });

    setNickname("");
    setContent("");
    setPostFeedback(
      "Your unsent note has been placed quietly on the wall below."
    );
    window.setTimeout(() => setPostFeedback(null), 5000);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMessage || !replyText.trim()) return;

    createReply({
      message_id: activeMessage.id,
      content: replyText,
    });

    setReplyText("");
    setReplySubmittedBanner(true);
  };

  const openMessageModal = (id: string) => {
    setSelectedMessageId(id);
    setReplyText("");
    setReplySubmittedBanner(false);
  };

  const closeMessageModal = () => {
    setSelectedMessageId(null);
    setReplyText("");
    setReplySubmittedBanner(false);
  };

  const activeColorStyle = NOTE_COLOR_STYLES[color];

  return (
    <section
      id="unsent-board"
      className="scroll-mt-20 border-t border-[#E6DDD0] bg-[#F4EFE6]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-[#847A6F]">
            The Unsent Wall
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#1F1D1A] sm:text-4xl">
            Leave the words you have been carrying, or sit with someone else’s.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A524A]">
            Choose a prompt below, pick a paper tint, and write anonymously. You
            can also click any card to read what others shared and leave a gentle
            reply.
          </p>
        </div>

        {/* Composer + Prompt Guide */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Prompt Picker Sidebar */}
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A7167]">
              1. Pick a prompt to answer
            </p>
            <div className="space-y-3">
              {SONDER_PROMPTS.map((prompt) => {
                const isSelected = prompt.id === promptId;
                return (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => setPromptId(prompt.id)}
                    className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? "border-[#1F1D1A] bg-white shadow-sm"
                        : "border-[#E3DACB] bg-[#FAF7F2]/80 hover:border-[#C7BBA8] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#847A6F]">
                        Prompt 0{prompt.id} · {prompt.shortLabel}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isSelected ? "bg-[#1F1D1A]" : "bg-[#D9CFC0]"
                        }`}
                      />
                    </div>
                    <p className="mt-2 font-serif text-lg leading-snug text-[#1F1D1A]">
                      “{prompt.question}”
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-dashed border-[#D8CEBF] bg-[#FAF7F2]/60 p-4 text-xs leading-relaxed text-[#6E655B]">
              <strong className="font-medium text-[#3C3630]">
                Privacy &amp; gentleness:
              </strong>{" "}
              Your name is completely optional. Replies go through a gentle review
              queue (Phase 2 moderation in{" "}
              <Link
                href="/admin"
                className="underline decoration-[#B8AC99] underline-offset-2 hover:text-[#1F1D1A]"
              >
                Admin
              </Link>
              ) before appearing publicly, so this wall stays safe and kind.
            </div>
          </div>

          {/* Unsent Project Style Tactile Note Composer */}
          <form
            onSubmit={handleCreateMessage}
            className={`rounded-3xl border p-6 shadow-[0_18px_45px_-28px_rgba(31,29,26,0.35)] transition-colors sm:p-8 lg:col-span-7 ${activeColorStyle.cardBg} ${activeColorStyle.cardBorder}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#7A7167]">
                  Unsent Note · {selectedPrompt.shortLabel}
                </p>
                <p className="mt-1 text-xs text-[#6E655B]">
                  {selectedPrompt.question}
                </p>
              </div>
              <div className="flex items-center gap-1.5" aria-label="Card color">
                {COLOR_KEYS.map((key) => {
                  const style = NOTE_COLOR_STYLES[key];
                  const active = color === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      title={style.label}
                      aria-label={`Choose ${style.label} note paper`}
                      onClick={() => setColor(key)}
                      className={`h-6 w-6 cursor-pointer rounded-full border transition-transform ${
                        style.swatch
                      } ${
                        active
                          ? "scale-110 border-[#1F1D1A] ring-2 ring-[#1F1D1A]/20"
                          : "border-black/15 hover:scale-105"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="sonder-nickname"
                  className="block text-xs uppercase tracking-[0.14em] text-[#7A7167]"
                >
                  To / From or Nickname{" "}
                  <span className="normal-case tracking-normal text-[#948A7E]">
                    (optional — leave blank to stay anonymous)
                  </span>
                </label>
                <input
                  id="sonder-nickname"
                  type="text"
                  maxLength={48}
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder="e.g. to the friend I lost touch with, or anonymous"
                  className="mt-1.5 w-full rounded-xl border border-black/12 bg-white/75 px-4 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#9E9488] focus:border-[#1F1D1A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sonder-message-input"
                  className="block text-xs uppercase tracking-[0.14em] text-[#7A7167]"
                >
                  Your message
                </label>
                <textarea
                  id="sonder-message-input"
                  rows={5}
                  maxLength={600}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write what you never got to say..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-black/12 bg-white/75 px-4 py-3 font-serif text-base leading-relaxed text-[#1F1D1A] placeholder:text-[#9E9488] focus:border-[#1F1D1A] focus:bg-white focus:outline-none"
                />
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#847A6F]">
                  <span>Take your time. Speak softly or honestly.</span>
                  <span className="font-mono">{content.length}/600</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              {postFeedback ? (
                <p className="text-sm font-medium text-[#3F5E3C]">
                  {postFeedback}
                </p>
              ) : (
                <span className="text-xs text-[#847A6F]">
                  Appears immediately on the public wall
                </span>
              )}

              <button
                type="submit"
                disabled={!content.trim()}
                className="cursor-pointer rounded-full bg-[#1F1D1A] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] transition-all hover:bg-[#38332D] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send Anonymously
              </button>
            </div>
          </form>
        </div>

        {/* Wall Controls */}
        <div className="mt-16 flex flex-col gap-4 border-b border-[#DFD6C7] pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterPrompt("all")}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors ${
                filterPrompt === "all"
                  ? "bg-[#1F1D1A] text-[#FAF7F2]"
                  : "border border-[#D9CFC0] bg-white/70 text-[#5A524A] hover:border-[#B9AC99]"
              }`}
            >
              All Stories ({snapshot.messages.length})
            </button>
            {SONDER_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => setFilterPrompt(prompt.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors ${
                  filterPrompt === prompt.id
                    ? "bg-[#1F1D1A] text-[#FAF7F2]"
                    : "border border-[#D9CFC0] bg-white/70 text-[#5A524A] hover:border-[#B9AC99]"
                }`}
              >
                {prompt.shortLabel}
              </button>
            ))}
          </div>

          <div className="w-full sm:w-64">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search words or names..."
              aria-label="Search messages"
              className="w-full rounded-full border border-[#D9CFC0] bg-white/85 px-4 py-2 text-sm text-[#1F1D1A] placeholder:text-[#968C80] focus:border-[#1F1D1A] focus:outline-none"
            />
          </div>
        </div>

        {/* Tactile Unsent Cards Grid */}
        {filteredMessages.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-[#D6CCBC] bg-white/50 p-12 text-center">
            <p className="font-serif text-xl text-[#3C3630]">
              No matching stories found right now.
            </p>
            <p className="mt-2 text-sm text-[#7A7167]">
              Try clearing your search, or be the first to leave a note for this
              prompt.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMessages.map((msg) => {
              const cardTheme =
                NOTE_COLOR_STYLES[msg.color] ?? NOTE_COLOR_STYLES.cream;
              const promptInfo = SONDER_PROMPTS.find(
                (p) => p.id === msg.prompt_id
              );
              const replyCount = approvedRepliesByMessage.get(msg.id) ?? 0;

              return (
                <article
                  key={msg.id}
                  onClick={() => openMessageModal(msg.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openMessageModal(msg.id);
                    }
                  }}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-22px_rgba(31,29,26,0.4)] ${cardTheme.cardBg} ${cardTheme.cardBorder}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-black/8 pb-3">
                      <span className="truncate font-mono text-xs uppercase tracking-wider text-[#5A524A]">
                        {msg.nickname ? msg.nickname : "anonymous"}
                      </span>
                      <span
                        className={`shrink-0 text-[11px] font-medium ${cardTheme.accentText}`}
                      >
                        {promptInfo?.shortLabel}
                      </span>
                    </div>

                    <p className="mt-4 font-serif text-[17px] leading-relaxed text-[#1F1D1A]">
                      {msg.content}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-3 text-xs text-[#7A7167]">
                    <span>{formatStoryDate(msg.created_at)}</span>
                    <span className="font-medium text-[#4D463E] group-hover:text-[#1F1D1A]">
                      {replyCount > 0
                        ? `${replyCount} comforting ${
                            replyCount === 1 ? "reply" : "replies"
                          } →`
                        : "Offer comfort →"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Story & Reply Modal */}
      {activeMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/45 p-4 backdrop-blur-xs"
          onClick={closeMessageModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-story-title"
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-8 ${
              NOTE_COLOR_STYLES[activeMessage.color].cardBg
            } ${NOTE_COLOR_STYLES[activeMessage.color].cardBorder}`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
              <div>
                <p
                  id="modal-story-title"
                  className="font-mono text-xs uppercase tracking-[0.16em] text-[#6E655B]"
                >
                  {activeMessage.nickname || "anonymous"} ·{" "}
                  {formatStoryDate(activeMessage.created_at)}
                </p>
                <p className="mt-1 text-xs text-[#847A6F]">
                  {
                    SONDER_PROMPTS.find((p) => p.id === activeMessage.prompt_id)
                      ?.question
                  }
                </p>
              </div>
              <button
                type="button"
                onClick={closeMessageModal}
                aria-label="Close story"
                className="cursor-pointer rounded-full border border-black/15 bg-white/70 px-3 py-1 text-xs font-medium text-[#4D463E] hover:bg-white"
              >
                Close
              </button>
            </div>

            <blockquote className="mt-6 font-serif text-xl leading-relaxed text-[#1F1D1A] sm:text-2xl">
              “{activeMessage.content}”
            </blockquote>

            {/* Approved Replies */}
            <div className="mt-8 border-t border-black/10 pt-6">
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#7A7167]">
                Words from kindred spirits ({activeApprovedReplies.length})
              </h3>

              {activeApprovedReplies.length === 0 ? (
                <p className="mt-3 text-sm italic text-[#7A7167]">
                  No approved replies here yet. If this resonates with you, leave
                  a gentle note below.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {activeApprovedReplies.map((reply) => (
                    <li
                      key={reply.id}
                      className="rounded-2xl border border-black/8 bg-white/75 p-4"
                    >
                      <p className="text-sm leading-relaxed text-[#2C2824]">
                        {reply.content}
                      </p>
                      <p className="mt-2 text-[11px] text-[#8A8075]">
                        A kindred spirit · {formatStoryDate(reply.created_at)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Reply Form */}
            <form
              onSubmit={handleSendReply}
              className="mt-6 rounded-2xl border border-black/10 bg-white/80 p-4 sm:p-5"
            >
              <label
                htmlFor="sonder-reply-input"
                className="block text-xs font-medium uppercase tracking-[0.15em] text-[#6E655B]"
              >
                Leave a comforting reply (anonymous)
              </label>
              <textarea
                id="sonder-reply-input"
                rows={3}
                maxLength={350}
                required
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="I've felt something similar too, and I hope..."
                className="mt-2 w-full resize-none rounded-xl border border-black/10 bg-white px-3.5 py-2.5 text-sm text-[#1F1D1A] placeholder:text-[#9C9286] focus:border-[#1F1D1A] focus:outline-none"
              />

              {replySubmittedBanner && (
                <p className="mt-2 text-xs leading-relaxed text-[#466343]">
                  Thank you for being gentle. Your reply is saved as{" "}
                  <strong>pending</strong> and will appear once approved in the{" "}
                  <Link
                    href="/admin"
                    className="underline underline-offset-2 hover:text-[#1F1D1A]"
                  >
                    Admin moderation queue
                  </Link>
                  .
                </p>
              )}

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[11px] text-[#847A6F]">
                  Reviewed before going live (Phase 2)
                </span>
                <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="cursor-pointer rounded-full bg-[#1F1D1A] px-5 py-2 text-xs font-medium text-[#FAF7F2] transition-colors hover:bg-[#38332D] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Send Comfort
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
