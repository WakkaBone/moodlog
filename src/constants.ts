import * as path from "path";
import * as os from "os";

export const MOODLOG_DIR = path.join(os.homedir(), ".moodlog");
export const LOG_FILE = path.join(MOODLOG_DIR, `${new Date().getFullYear()}.txt`);

export const SCORE_LABELS: Record<number, string> = {
  1: "😞",
  2: "😕",
  3: "😐",
  4: "🙂",
  5: "😄",
};

export const TREND_BLOCKS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];

export const ANSI_COLORS: Record<number, string> = {
  1: "\x1b[31m", // red
  2: "\x1b[33m", // yellow
  3: "\x1b[37m", // white
  4: "\x1b[32m", // green
  5: "\x1b[36m", // cyan
};

export const ANSI_RESET = "\x1b[0m";
export const ANSI_BOLD = "\x1b[1m";
