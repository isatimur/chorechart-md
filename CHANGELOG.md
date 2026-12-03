# Changelog

All notable changes to this project are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-02

First release.

### Added

- Agent skill `chorechart-md` for Claude Code, Cursor, Codex and other agents. The skill asks for missing details, writes a JSON file, validates it, shows theme previews and renders the pages.
- Zero-dependency Node CLI (Node 20 or newer) with the commands `validate`, `render`, `preview`, `week`, `pdf`, `themes` and `icons`.
- Three print layouts on A4 and US Letter: a fridge chart, four small cards to a sheet, and a star chart with 4 to 40 boxes.
- Weekly rotation worked out by the engine, point values with day and week totals, reward goals, 20 inline SVG icons.
- Week start day, dates, and weekday names in the chart language.
- Five themes: `crayon`, `nordic`, `cosmos`, `chalk` and `minimal`.
- Right-to-left pages for Arabic, Hebrew, Persian and Urdu. All user text is escaped.
- Website on GitHub Pages, built from real engine output.

[Unreleased]: https://github.com/isatimur/chorechart-md/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/isatimur/chorechart-md/releases/tag/v0.1.0
