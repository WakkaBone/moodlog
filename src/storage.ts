import * as fs from "fs";
import { MOODLOG_DIR, LOG_FILE } from "./constants";
import { Entry } from "./types";

function ensureDir(): void {
  if (!fs.existsSync(MOODLOG_DIR)) {
    fs.mkdirSync(MOODLOG_DIR, { recursive: true });
  }
}

function parseLine(line: string): Entry {
  const [date, score, ...rest] = line.split("\t");
  return { date, score: parseInt(score, 10), note: rest.join("\t") };
}

function serializeEntry(entry: Entry): string {
  return `${entry.date}\t${entry.score}\t${entry.note}\n`;
}

export function readEntries(): Entry[] {
  if (!fs.existsSync(LOG_FILE)) return [];
  return fs
    .readFileSync(LOG_FILE, "utf8")
    .split("\n")
    .filter(Boolean)
    .map(parseLine);
}

export function writeEntry(entry: Entry): void {
  ensureDir();
  fs.appendFileSync(LOG_FILE, serializeEntry(entry), "utf8");
}
