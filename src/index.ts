#!/usr/bin/env node

import { parseArgs } from "./cli";
import { cmdLog, cmdToday, cmdWeek, cmdAll, cmdHelp } from "./commands";

function main(): void {
  const parsed = parseArgs(process.argv);

  switch (parsed.command) {
    case "log":
      if (!parsed.note) {
        console.error('\x1b[31mError:\x1b[0m Please provide a note, e.g.: moodlog 4 "great day"');
        process.exit(1);
      }
      cmdLog(parsed.score!, parsed.note);
      break;
    case "today":
      cmdToday();
      break;
    case "week":
      cmdWeek();
      break;
    case "all":
      cmdAll();
      break;
    case "help":
    default:
      cmdHelp();
  }
}

main();
