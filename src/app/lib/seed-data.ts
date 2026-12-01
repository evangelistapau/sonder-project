import type {
  NoteColor,
  PromptOption,
  SonderMessage,
  SonderReply,
} from "../types/sonder";

export const SONDER_PROMPTS: PromptOption[] = [
  {
    id: 1,
    shortLabel: "Unsaid Courage",
    question:
      "What’s something you’ve always wanted to say, but never had the courage to say it?",
  },
  {
    id: 2,
    shortLabel: "Someone Missed",
    question:
      "What’s something you wanted to say to someone who’s not in your life anymore?",
  },
];

export const NOTE_COLOR_STYLES: Record<
  NoteColor,
  {
    label: string;
    cardBg: string;
    cardBorder: string;
    swatch: string;
    accentText: string;
  }
> = {
  cream: {
    label: "Warm Paper",
    cardBg: "bg-[#FFFDF8]",
    cardBorder: "border-[#E6DDD0]",
    swatch: "bg-[#F5EFE4]",
    accentText: "text-[#7A6B5D]",
  },
  blush: {
    label: "Soft Clay",
    cardBg: "bg-[#FDF2EE]",
    cardBorder: "border-[#EDD2C8]",
    swatch: "bg-[#F4D8CE]",
    accentText: "text-[#8A5446]",
  },
  sage: {
    label: "Quiet Sage",
    cardBg: "bg-[#F1F5F0]",
    cardBorder: "border-[#D3DFD0]",
    swatch: "bg-[#D5E3D1]",
    accentText: "text-[#4D664A]",
  },
  sky: {
    label: "Dusk Blue",
    cardBg: "bg-[#EFF4F8]",
    cardBorder: "border-[#CDDCE8]",
    swatch: "bg-[#D1E2EF]",
    accentText: "text-[#48657E]",
  },
  lavender: {
    label: "Evening Mist",
    cardBg: "bg-[#F4F1F8]",
    cardBorder: "border-[#DCD4E8]",
    swatch: "bg-[#E0D7EC]",
    accentText: "text-[#63547A]",
  },
  butter: {
    label: "Sunlit Note",
    cardBg: "bg-[#FCF8E8]",
    cardBorder: "border-[#EAE0B8]",
    swatch: "bg-[#F4E7B6]",
    accentText: "text-[#786832]",
  },
};

export const SEED_MESSAGES: SonderMessage[] = [
  {
    id: "msg-01",
    nickname: "to my older sister",
    prompt_id: 2,
    color: "cream",
    content:
      "I still save songs I know you would have loved, even though we haven't spoken in three years. I hope your mornings are gentler now than they were when we were growing up.",
    created_at: "2026-11-28T14:20:00.000Z",
  },
  {
    id: "msg-02",
    nickname: null,
    prompt_id: 1,
    color: "sky",
    content:
      "I act like I have everything figured out so nobody worries about me, but honestly I am terrified of outgrowing the version of myself everyone relies on.",
    created_at: "2026-11-29T09:15:00.000Z",
  },
  {
    id: "msg-03",
    nickname: "late-night commuter",
    prompt_id: 1,
    color: "sage",
    content:
      "Thank you for sitting next to me on the bus when I was quietly crying last winter and offering me a tissue without asking a single question. I never knew how to say how much that steadied me.",
    created_at: "2026-11-29T21:40:00.000Z",
  },
  {
    id: "msg-04",
    nickname: "M.",
    prompt_id: 2,
    color: "blush",
    content:
      "I am sorry I walked away mid-sentence that October afternoon. Pride made me quiet when love should have made me stay.",
    created_at: "2026-11-30T11:05:00.000Z",
  },
  {
    id: "msg-05",
    nickname: null,
    prompt_id: 2,
    color: "lavender",
    content:
      "You taught me how to make coffee the slow way and then left before I ever got to pour you a cup in my own apartment. I still make two by accident sometimes.",
    created_at: "2026-11-30T18:50:00.000Z",
  },
  {
    id: "msg-06",
    nickname: "still learning",
    prompt_id: 1,
    color: "butter",
    content:
      "I actually liked the quiet life we had before we started chasing bigger titles. I wish I had told you that instead of pretending I wanted the same rush.",
    created_at: "2026-12-01T07:30:00.000Z",
  },
];

export const SEED_REPLIES: SonderReply[] = [
  {
    id: "rep-01",
    message_id: "msg-01",
    content:
      "I have a playlist full of songs for someone who isn't in my life anymore too. It's a quiet kind of love, wishing them soft mornings from afar.",
    status: "approved",
    created_at: "2026-11-28T16:10:00.000Z",
  },
  {
    id: "rep-02",
    message_id: "msg-02",
    content:
      "You don't have to be the steady one every single day. Even the people who seem strongest deserve a place to set things down.",
    status: "approved",
    created_at: "2026-11-29T12:00:00.000Z",
  },
  {
    id: "rep-03",
    message_id: "msg-05",
    content:
      "Making two by habit broke my heart a little—and reminded me how deeply people stay woven into our small routines. Sending you warmth tonight.",
    status: "approved",
    created_at: "2026-11-30T20:15:00.000Z",
  },
  {
    id: "rep-04",
    message_id: "msg-04",
    content:
      "We were both young and scared back then. Forgive yourself for the words you couldn't find in the moment.",
    status: "pending",
    created_at: "2026-12-01T08:45:00.000Z",
  },
  {
    id: "rep-05",
    message_id: "msg-03",
    content:
      "Small kindnesses from strangers really do carry us further than they ever know. Glad you made it through that winter.",
    status: "pending",
    created_at: "2026-12-01T10:12:00.000Z",
  },
];
