# chorechart-md

[![CI](https://github.com/isatimur/chorechart-md/actions/workflows/ci.yml/badge.svg)](https://github.com/isatimur/chorechart-md/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/isatimur/chorechart-md)](https://github.com/isatimur/chorechart-md/releases)
[![Website](https://img.shields.io/badge/site-isatimur.github.io-17222b)](https://isatimur.github.io/chorechart-md/)

Turn a short JSON file into chore and reward charts kids actually use.

![A weekly chore chart for a family of four in the crayon theme](site/shots/family-of-four-crayon.jpg)

chorechart-md is an agent skill for Claude Code, Cursor, Codex and other coding agents, with a zero-dependency Node CLI. Website: https://isatimur.github.io/chorechart-md/

## What it does

- Turns a list of people and chores into print-ready HTML for A4 or US Letter.
- Works out who does which chore each week. Chores that rotate move one place along, so shares stay fair.
- Gives every chore an icon and a point value, and totals each day and each week.
- Prints three sheets: a fridge chart, four small cards to a page, and a star chart with 4 to 40 boxes and a reward.
- Sets the week start day and writes weekday names in your language. Arabic and Hebrew print right to left.
- Ships five themes, each with its own type and shapes.
- Escapes all user text. Runs on Node 20 or newer with no dependencies. Playwright is optional, for PDF export.

## Install

Claude Code:

```text
/plugin marketplace add isatimur/chorechart-md
/plugin install chorechart-md@chorechart-md
```

Cursor, Codex and other agents ([skills.sh](https://skills.sh)):

```bash
npx skills add isatimur/chorechart-md
```

Command line (Node 20 or newer):

```bash
npx github:isatimur/chorechart-md render chart.json --out chart.html
```

## Ask your agent

> Make a chore chart for Maya (9) and Leo (7). Feed the cat and set the table swap each week. Twenty-four points wins a film night.

The skill will:

1. Ask for the details it does not have yet.
2. Write a small JSON file.
3. Validate it and show who does what each week.
4. Show your chart in three themes, so you can pick one.
5. Render the pages and open them for you to print.

The skill never invents names, dates or prizes.

## Themes

| | |
| --- | --- |
| ![Crayon](site/shots/family-of-four-crayon.jpg) **crayon**: bright and round | ![Nordic](site/shots/family-of-four-nordic.jpg) **nordic**: quiet and airy |
| ![Cosmos](site/shots/family-of-four-cosmos.jpg) **cosmos**: space adventure | ![Chalk](site/shots/family-of-four-chalk.jpg) **chalk**: classroom board |
| ![Minimal](site/shots/family-of-four-minimal.jpg) **minimal**: teens and flatmates | |

More in [skills/chorechart-md/references/themes.md](skills/chorechart-md/references/themes.md).

## Use the CLI

From a clone, run `node cli/chorechart-md.mjs <command>`.

```text
chorechart-md validate <chart.json>
chorechart-md render   <chart.json> [--layout chart|cards|stickers] [--theme <id>] [--paper a4|letter] [--out chart.html]
chorechart-md preview  <chart.json> [--themes a,b,c] [--layout <id>] [--out previews.html]
chorechart-md week     <chart.json> [--weeks 4]     # who does what, week by week
chorechart-md pdf      <chart.html> [--out chart.pdf]   # only when Playwright is installed
chorechart-md themes
chorechart-md icons
```

The input format is in [skills/chorechart-md/references/schema.md](skills/chorechart-md/references/schema.md) and [schema/chorechart-md.schema.json](schema/chorechart-md.schema.json). The examples in [examples/](examples/) are fictional.

## Develop

```bash
npm test             # engine, XSS, CLI and repo tests (node --test, no dependencies)
npm run check        # manifests, versions, layout, site links, npm pack contents
npm run print-check  # every example x layout x theme x paper prints on the right page count (needs Playwright)
npm run site         # rebuild site/examples, site/shots and the sitemap (needs Playwright)
npm run og           # rebuild og.png, the favicons and the plugin icon (needs Playwright)
npm run shots        # screenshot the site at 1440, 768 and 390 px (needs Playwright)
```

Set `PLAYWRIGHT_PATH` if Playwright is installed where Node cannot find it. See [CONTRIBUTING.md](CONTRIBUTING.md).

## More agent skills

[presentation-md](https://github.com/isatimur/presentation-md) (slide decks), [menu-md](https://github.com/isatimur/menu-md) (menus), [invoice-md](https://github.com/isatimur/invoice-md) (invoices) and [certificate-md](https://github.com/isatimur/certificate-md) (certificates).

## License

MIT. See [LICENSE](LICENSE). Report security problems in private, as [SECURITY.md](SECURITY.md) explains.
