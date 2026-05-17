export interface Entry {
  date: string;   // YYYY-MM-DD
  score: number;  // 1–5
  note: string;
}

export type Command = "today" | "week" | "all" | "help" | "log";
