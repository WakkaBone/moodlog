# 🌡️ moodlog

A tiny, no-dependency CLI mood tracker that stores your entries in plain text files.

```bash
moodlog 4 "good focus day"
moodlog 2 "tired, distracted"
moodlog today
```

```
Today (2026-05-17)
────────────────────────────────────────────
  2026-05-17  4  🙂  good focus day
  2026-05-17  2  😕  tired, distracted

  Mood trend:
  ▅▂

  Average: 3.0 / 5
```

---

## Features

- Log mood scores (1–5) with a short note
- View entries for today, the last 7 days, or all time
- Color-coded scores and emoji indicators in the terminal
- Sparkline trend bar (`▁▂▄▇`) for a quick visual overview
- Data stored in plain `.txt` files — human-readable, no database
- Zero runtime dependencies (only Node built-ins)

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [npm](https://www.npmjs.com/)

### Steps

```bash
# 1. Clone or download the project
git clone https://github.com/yourname/moodlog
cd moodlog

# 2. Install dev dependencies (TypeScript only)
npm install

# 3a. Run directly without building
npx ts-node moodlog.ts 4 "great morning"

# 3b. Or build and install globally
npm run build
npm link

# Now use it anywhere
moodlog today
```

---

## Usage

```
moodlog <score> "<note>"    Log a mood entry (score 1–5)
moodlog today               Show today's entries + trend
moodlog week                Show last 7 days
moodlog all                 Show all entries
moodlog help                Show usage info
```

### Examples

```bash
moodlog 5 "shipped the feature, feeling great"
moodlog 3 "okay day, a bit distracted"
moodlog 1 "rough morning, bad sleep"

moodlog today    # entries logged today
moodlog week     # last 7 days with trend
moodlog all      # full history
```

### Score reference

| Score | Emoji | Meaning |
|-------|-------|---------|
| 1 | 😞 | Rough |
| 2 | 😕 | Off |
| 3 | 😐 | Neutral |
| 4 | 🙂 | Good |
| 5 | 😄 | Great |

---

## Data storage

Entries are stored in plain tab-separated `.txt` files under `~/.moodlog/`:

```
~/.moodlog/
└── 2026.txt
```

Each line is formatted as:

```
YYYY-MM-DD<TAB>score<TAB>note
```

Example:

```
2026-05-17	4	good focus day
2026-05-16	2	tired, distracted
2026-05-15	5	great flow
```

A new file is created automatically each year. You can open, edit, back up, or version-control these files directly.

---

## Development

```bash
# Run without building
npx ts-node moodlog.ts today

# Build to dist/
npm run build

# Output: dist/moodlog.js
```

### Project structure

```
moodlog/
├── moodlog.ts      # All source code (single file)
├── package.json
├── tsconfig.json
└── dist/           # Compiled output (after npm run build)
    └── moodlog.js
```

---

## License

MIT
