import { Entry } from "../types";
import {
  SCORE_LABELS,
  TREND_BLOCKS,
  ANSI_COLORS,
  ANSI_RESET,
  ANSI_BOLD,
  LOG_FILE,
} from "../constants";

export function colorScore(score: number, text: string): string {
  const color = ANSI_COLORS[score] ?? "";
  return `${color}${text}${ANSI_RESET}`;
}

export function scoreToBlock(score: number): string {
  const idx = Math.round(((score - 1) / 4) * (TREND_BLOCKS.length - 1));
  return TREND_BLOCKS[idx];
}

export function formatEntry(entry: Entry): string {
  const emoji = SCORE_LABELS[entry.score] ?? "?";
  const scoreStr = colorScore(entry.score, String(entry.score));
  return `  ${entry.date}  ${scoreStr}  ${emoji}  ${entry.note}`;
}

export function printEntries(entries: Entry[], title: string): void {
  if (entries.length === 0) {
    console.log(`\n  No entries found.\n`);
    return;
  }

  console.log(`\n${ANSI_BOLD}${title}${ANSI_RESET}`);
  console.log("─".repeat(44));

  for (const entry of entries) {
    console.log(formatEntry(entry));
  }

  const sparkline = entries
    .map((e) => colorScore(e.score, scoreToBlock(e.score)))
    .join("");
  console.log(`\n  Mood trend:\n  ${sparkline}`);

  const avg = entries.reduce((s, e) => s + e.score, 0) / entries.length;
  console.log(
    `\n  Average: ${colorScore(Math.round(avg), avg.toFixed(1))} / 5`,
  );
  console.log();
}

export function printHelp(): void {
  console.log(`
${ANSI_BOLD}moodlog${ANSI_RESET} — a simple mood tracker

${ANSI_BOLD}Usage:${ANSI_RESET}
  moodlog <score> "<note>"    Log a mood (score 1–5)
  moodlog today               Show today's entries
  moodlog week                Show last 7 days
  moodlog all                 Show all entries
  moodlog help                Show this help

${ANSI_BOLD}Examples:${ANSI_RESET}
  moodlog 4 "good focus day"
  moodlog 2 "tired, distracted"
  moodlog today

${ANSI_BOLD}Data stored at:${ANSI_RESET}
  ${LOG_FILE}
`);
}
