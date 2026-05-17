import { readEntries, writeEntry } from "./storage";
import { printEntries, printHelp, colorScore } from "./utils/formatter";
import { todayStr, daysAgoStr } from "./utils/date";
import { SCORE_LABELS } from "./constants";
import { Entry } from "./types";

export function cmdLog(score: number, note: string): void {
  if (score < 1 || score > 5) {
    console.error("\x1b[31mError:\x1b[0m Score must be between 1 and 5.");
    process.exit(1);
  }

  const entry: Entry = { date: todayStr(), score, note };
  writeEntry(entry);

  const emoji = SCORE_LABELS[score];
  console.log(
    `\n  ${emoji}  Logged: ${colorScore(score, String(score))} — "${note}"  (${entry.date})\n`,
  );
}

export function cmdToday(): void {
  const today = todayStr();
  const entries = readEntries().filter((e) => e.date === today);
  printEntries(entries, `Today (${today})`);
}

export function cmdWeek(): void {
  const cutoff = daysAgoStr(6);
  const entries = readEntries().filter((e) => e.date >= cutoff);
  printEntries(entries, "Last 7 days");
}

export function cmdAll(): void {
  printEntries(readEntries(), "All entries");
}

export { printHelp as cmdHelp };
