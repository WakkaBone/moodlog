export interface ParsedArgs {
  command: "log" | "today" | "week" | "all" | "help";
  score?: number;
  note?: string;
}

export function parseArgs(argv: string[]): ParsedArgs {
  const args = argv.slice(2);

  const isHelpCommand =
    args.length === 0 || ["help", "--help", "-h"].includes(args[0]);

  const noArgs = args.length === 0;

  if (isHelpCommand || noArgs) {
    return { command: "help" };
  }

  const cmd = args[0];

  if (cmd === "today") return { command: "today" };
  if (cmd === "week") return { command: "week" };
  if (cmd === "all") return { command: "all" };

  const score = parseInt(cmd, 10);
  if (!isNaN(score)) {
    const note = args
      .slice(1)
      .join(" ")
      .replace(/^["']|["']$/g, "");
    return { command: "log", score, note };
  }

  console.error(
    `\x1b[31mUnknown command:\x1b[0m "${cmd}". Run \`moodlog help\` for usage.`,
  );
  process.exit(1);
}
