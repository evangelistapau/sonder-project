import { SEED_MESSAGES, SEED_REPLIES } from "./seed-data";
import type {
  NoteColor,
  PromptId,
  ReplyStatus,
  SonderDatabaseSnapshot,
  SonderMessage,
  SonderReply,
} from "../types/sonder";

const STORAGE_KEY = "sonder_seeking_stories_v1";
const STORE_EVENT = "sonder:store-updated";

const DEFAULT_SNAPSHOT: SonderDatabaseSnapshot = {
  messages: SEED_MESSAGES,
  replies: SEED_REPLIES,
};

let cachedRaw: string | null = null;
let cachedSnapshot: SonderDatabaseSnapshot = DEFAULT_SNAPSHOT;

export function getDefaultSnapshot(): SonderDatabaseSnapshot {
  return DEFAULT_SNAPSHOT;
}

export function loadSnapshot(): SonderDatabaseSnapshot {
  if (typeof window === "undefined") {
    return DEFAULT_SNAPSHOT;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const serialized = JSON.stringify(DEFAULT_SNAPSHOT);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedSnapshot = DEFAULT_SNAPSHOT;
      return cachedSnapshot;
    }

    if (raw === cachedRaw) {
      return cachedSnapshot;
    }

    const parsed = JSON.parse(raw) as Partial<SonderDatabaseSnapshot>;
    if (!Array.isArray(parsed.messages) || !Array.isArray(parsed.replies)) {
      return DEFAULT_SNAPSHOT;
    }

    cachedRaw = raw;
    cachedSnapshot = {
      messages: parsed.messages,
      replies: parsed.replies,
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function saveSnapshot(snapshot: SonderDatabaseSnapshot): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(snapshot);
    cachedRaw = serialized;
    cachedSnapshot = snapshot;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Ignore quota errors in restricted browsing contexts
  }
}

export function subscribeToStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener(STORE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(STORE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function addMessage(input: {
  nickname: string;
  content: string;
  prompt_id: PromptId;
  color: NoteColor;
}): SonderMessage {
  const snapshot = loadSnapshot();
  const trimmedNickname = input.nickname.trim();
  const newMessage: SonderMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    nickname: trimmedNickname.length > 0 ? trimmedNickname : null,
    content: input.content.trim(),
    prompt_id: input.prompt_id,
    color: input.color,
    created_at: new Date().toISOString(),
  };

  saveSnapshot({
    ...snapshot,
    messages: [newMessage, ...snapshot.messages],
  });

  return newMessage;
}

export function addReply(input: {
  message_id: string;
  content: string;
}): SonderReply {
  const snapshot = loadSnapshot();
  const newReply: SonderReply = {
    id: `rep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    message_id: input.message_id,
    content: input.content.trim(),
    status: "pending",
    created_at: new Date().toISOString(),
  };

  saveSnapshot({
    ...snapshot,
    replies: [newReply, ...snapshot.replies],
  });

  return newReply;
}

export function updateReplyStatus(
  replyId: string,
  status: ReplyStatus
): SonderDatabaseSnapshot {
  const snapshot = loadSnapshot();
  const updated: SonderDatabaseSnapshot = {
    ...snapshot,
    replies: snapshot.replies.map((reply) =>
      reply.id === replyId ? { ...reply, status } : reply
    ),
  };
  saveSnapshot(updated);
  return updated;
}

export function resetToSeedData(): SonderDatabaseSnapshot {
  const initial = getDefaultSnapshot();
  saveSnapshot(initial);
  return initial;
}

export function computeDatabaseStats(snapshot: SonderDatabaseSnapshot) {
  const totalMessages = snapshot.messages.length;
  const totalReplies = snapshot.replies.length;
  const approvedReplies = snapshot.replies.filter(
    (r) => r.status === "approved"
  ).length;
  const pendingReplies = snapshot.replies.filter(
    (r) => r.status === "pending"
  ).length;
  const rejectedReplies = snapshot.replies.filter(
    (r) => r.status === "rejected"
  ).length;

  const serializedBytes = new TextEncoder().encode(
    JSON.stringify(snapshot)
  ).length;
  const sizeKb = (serializedBytes / 1024).toFixed(2);

  return {
    totalMessages,
    totalReplies,
    approvedReplies,
    pendingReplies,
    rejectedReplies,
    serializedBytes,
    sizeKb,
    health: "Healthy · Local Prototype Store",
  };
}

export function formatStoryDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
