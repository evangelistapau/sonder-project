export type NoteColor =
  | "cream"
  | "blush"
  | "sage"
  | "sky"
  | "lavender"
  | "butter";

export type ReplyStatus = "pending" | "approved" | "rejected";

export type PromptId = 1 | 2;

export interface PromptOption {
  id: PromptId;
  shortLabel: string;
  question: string;
}

export interface SonderMessage {
  id: string;
  nickname: string | null;
  content: string;
  prompt_id: PromptId;
  color: NoteColor;
  created_at: string;
}

export interface SonderReply {
  id: string;
  message_id: string;
  content: string;
  status: ReplyStatus;
  created_at: string;
}

export interface SonderDatabaseSnapshot {
  messages: SonderMessage[];
  replies: SonderReply[];
}
