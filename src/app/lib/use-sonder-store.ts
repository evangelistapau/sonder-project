"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  addMessage,
  addReply,
  computeDatabaseStats,
  getDefaultSnapshot,
  loadSnapshot,
  resetToSeedData,
  subscribeToStore,
  updateReplyStatus,
} from "./sonder-store";
import type { NoteColor, PromptId, ReplyStatus } from "../types/sonder";

const emptySubscribe = () => () => {};

export function useSonderStore() {
  const snapshot = useSyncExternalStore(
    subscribeToStore,
    loadSnapshot,
    getDefaultSnapshot
  );

  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const createMessage = useCallback(
    (input: {
      nickname: string;
      content: string;
      prompt_id: PromptId;
      color: NoteColor;
    }) => {
      return addMessage(input);
    },
    []
  );

  const createReply = useCallback(
    (input: { message_id: string; content: string }) => {
      return addReply(input);
    },
    []
  );

  const moderateReply = useCallback((replyId: string, status: ReplyStatus) => {
    updateReplyStatus(replyId, status);
  }, []);

  const resetStore = useCallback(() => {
    resetToSeedData();
  }, []);

  const stats = computeDatabaseStats(snapshot);

  return {
    snapshot,
    hydrated,
    stats,
    createMessage,
    createReply,
    moderateReply,
    resetStore,
  };
}
