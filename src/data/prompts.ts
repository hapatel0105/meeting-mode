export type PromptMode = "Presence" | "Connection" | "Direction" | "Design";
export type PromptType = "Quick Check" | "Deeper Conversation";

export interface Prompt {
  id: string;
  mode: PromptMode;
  type: PromptType;
  text: string;
}

export const samplePrompts: Prompt[] = [
  {
    id: "p1",
    mode: "Presence",
    type: "Quick Check",
    text: "Are we fully present or simply physically attending?",
  },
  {
    id: "p2",
    mode: "Presence",
    type: "Deeper Conversation",
    text: "How does stress impact the way people show up within teams?",
  },
  {
    id: "c1",
    mode: "Connection",
    type: "Quick Check",
    text: "Where could curiosity improve communication today?",
  },
  {
    id: "c2",
    mode: "Connection",
    type: "Deeper Conversation",
    text: "What behaviors strengthen trust within teams?",
  },
  {
    id: "d1",
    mode: "Direction",
    type: "Quick Check",
    text: "What matters most right now?",
  },
  {
    id: "d2",
    mode: "Direction",
    type: "Deeper Conversation",
    text: "What causes organizations to drift from their mission over time?",
  },
  {
    id: "ds1",
    mode: "Design",
    type: "Quick Check",
    text: "What is one small action that could improve today's team experience?",
  },
  {
    id: "ds2",
    mode: "Design",
    type: "Deeper Conversation",
    text: "What experiences consistently strengthen healthy workplace culture?",
  }
];
