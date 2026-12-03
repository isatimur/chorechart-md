---
name: chorechart-md
description: Make weekly chore charts, reward charts and sticker or star charts for kids, families, flatmates and classrooms. Writes a small JSON file and renders print-ready A4 or US Letter pages (fridge chart, small per-child cards, star chart) with rotating weekly assignments, icons, points and five themes. Use when the user wants a chore chart, rota, jobs chart, reward chart, potty or reading sticker chart.
license: MIT
metadata:
  author: isatimur
  version: "0.1.0"
  homepage: https://isatimur.github.io/chorechart-md/
  repository: https://github.com/isatimur/chorechart-md
---

# chorechart-md

Turn the user's people, chores and prizes into print-ready pages. The output is one HTML file. The user opens it and prints it, or saves it as PDF.

## Run the engine

The engine is one zero-dependency Node script in this skill's folder. It needs Node 20 or newer.

```bash
node "${CLAUDE_SKILL_DIR}/scripts/chorechart-md.mjs" help
```

If `${CLAUDE_SKILL_DIR}` is empty in your agent, use the folder that holds this SKILL.md: `node "<skill-folder>/scripts/chorechart-md.mjs" help`. Keep the quotes. In a clone of the repository, `node cli/chorechart-md.mjs` runs the same engine.

Below, `ENGINE` stands for the full path to `scripts/chorechart-md.mjs`.

## Rules

- **Never invent facts.** Use only the names, chores, points and prizes the user gives. Ask for what is missing. Do not make up a prize or a goal.
- **Keep the user's words.** Write names and chores as given. Fix spelling only.
- **Keep the user's files.** Do not overwrite or delete their notes or JSON.
- Write the chart in the user's language. Set `lang` so weekday names match and Arabic, Hebrew, Persian and Urdu read right to left. Translate the printed words (`pts`, `Total`, `Goal`) with `labels` when the language is not English.

## Workflow

### 1. Collect the details

Ask in one message for what you do not have yet:

- Who is on the chart (1 to 8 names).
- The chores, and for each: who does it, which days, how many points, and whether it should rotate between people each week.
- A prize or a points goal, if they want one.
- Whether they want a star chart (how many boxes, which prize).
- The day the week starts, and a date in the first week if they want dates on the chart.

If the user says "no questions", take the defaults: theme `crayon`, paper `a4`, week starts Monday, every day, 1 point, no prize. Say which defaults you took.

### 2. Write the JSON

Write `chart.json` next to the user's files. Every field is in [references/schema.md](references/schema.md). Pick icons with `node "ENGINE" icons`.

```json
{
  "title": "The Hartley house",
  "weekStart": "mon",
  "weekOf": "2026-03-02",
  "people": [{ "name": "Maya", "goal": 24, "prize": "Pick the film" }, { "name": "Leo", "goal": 24, "prize": "Pick the film" }],
  "chores": [
    { "name": "Make my bed", "icon": "bed" },
    { "name": "Feed the cat", "icon": "pet", "points": 2, "rotate": true },
    { "name": "Set the table", "icon": "table", "points": 2, "days": "weekdays", "rotate": true }
  ]
}
```

A chore with `rotate` goes to one person of its group each week. Rotating chores move one place along each week. A chart with no `chores` prints star charts only.

### 3. Validate and check the rota

```bash
node "ENGINE" validate chart.json
node "ENGINE" week chart.json --weeks 2
```

Fix every error. Read the warnings: a goal above the points available is a real problem. Read the `week` output back to the user in one or two lines, so they can check who does what.

### 4. Show the themes

Skip this step when the user named a theme. Otherwise render three themes side by side and ask the user to pick one. All five are in [references/themes.md](references/themes.md).

```bash
node "ENGINE" preview chart.json --out chart-previews.html
```

Use `--themes crayon,nordic,cosmos,chalk,minimal` to compare others. Open the file: `open` on macOS, `xdg-open` on Linux, `start` on Windows.

### 5. Render and open

```bash
node "ENGINE" render chart.json --theme crayon --paper a4 --out chart.html
node "ENGINE" render chart.json --layout cards --out chart-cards.html
node "ENGINE" render chart.json --layout stickers --out chart-stars.html
```

The `chart` layout is the fridge sheet, one page a week (`weeks` up to 8). `cards` prints four small cards a sheet, one for each person. `stickers` prints one star chart for each person. Offer the other layouts when they fit.

Open the HTML file. To print: margins "None", "Background graphics" on, scale 100%. `node "ENGINE" pdf chart.html --out chart.pdf` writes a PDF when Playwright is installed. If it is not, tell the user to print from the browser.

## Report back

Tell the user the output paths, the theme, the paper, the page count and any warnings. Keep it short.

## Troubleshooting

- **Type looks small.** Many people or chores. The engine shrinks the type to fit one page. Split the chart or cut chores.
- **Fonts look plain offline.** Themes load Google Fonts. Without a network they fall back to local fonts. `--no-webfonts` skips the font link on purpose.
- **Dark themes print heavy.** `cosmos` and `chalk` use a lot of ink. Suggest `crayon`, `nordic` or `minimal` for home printers.
- **An extra blank page prints.** Set margins to "None" and scale to 100%.
