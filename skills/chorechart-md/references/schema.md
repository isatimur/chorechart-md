# Chart JSON

One chart is one JSON object. The JSON Schema is in [../schema.json](../schema.json).

## Top level

| Field | Required | Type | What it holds |
| --- | --- | --- | --- |
| `title` | yes | text, 80 characters | The headline. |
| `people` | yes | list of 1 to 8 | The people. See below. |
| `chores` | no | list of up to 16 | The chores. No chores means star charts only. |
| `subtitle` | no | text, 120 characters | One line under the title. |
| `theme` | no | `crayon`, `nordic`, `cosmos`, `chalk`, `minimal` | Default `crayon`. See [themes.md](themes.md). |
| `paper` | no | `a4` or `letter` | Default `a4`. Portrait. |
| `layout` | no | `chart`, `cards`, `stickers` | Default `chart` with chores, else `stickers`. The CLI `--layout` overrides it. |
| `lang` | no | language tag | Default `en`. Sets weekday names and date style. `ar`, `he`, `fa` and `ur` set the page right to left. |
| `weekStart` | no | `mon` to `sun` | First column. Default `mon`. |
| `weekOf` | no | `YYYY-MM-DD` | Any date in the first week. Adds dates to the day heads. |
| `week` | no | whole number | The rotation week to start from. Default 0. |
| `weeks` | no | 1 to 8 | How many weekly sheets to print. Default 1. The rotation moves one step on each. |
| `reward` | no | `{ points, prize }` | One goal and prize for the whole chart. |
| `stickers` | no | `{ boxes, prize }` | Boxes on the star chart (4 to 40, default 20) and its prize. |
| `labels` | no | object of text | Change the printed words. Keys: `week`, `pts`, `weekOf`, `total`, `earned`, `goal`, `prize`, `reward`, `rest`, `stars`, `starChart`. Use `{name}` in `starChart`. |

## People

| Field | Required | What it holds |
| --- | --- | --- |
| `name` | yes | Up to 24 characters. Each name must be different. |
| `goal` | no | Points to reach for the prize. Falls back to `reward.points`. |
| `prize` | no | This person's prize. |
| `stars` | no | Stars already earned. Fills that many boxes on the star chart. |

## Chores

| Field | Required | What it holds |
| --- | --- | --- |
| `name` | yes | Up to 40 characters. |
| `icon` | no | `bed`, `dishes`, `plants`, `pet`, `trash`, `toys`, `homework`, `teeth`, `laundry`, `table`, `sweep`, `bath`, `book`, `cook`, `shoes`, `recycle`, `potty`, `backpack`, `star`, `tidy`. Default `tidy`. |
| `points` | no | 1 to 20 for each tick. Default 1. |
| `days` | no | `daily` (default), `weekdays`, `weekend`, or a list such as `["mon", "thu"]`. |
| `who` | no | A name, a list of names, or `all` (default). Names must match `people`. |
| `rotate` | no | `true`: one person of the `who` group gets the chore each week, in turn. |

Without `rotate`, every person in `who` does the chore. With `rotate`, rotating chores that share the same group keep their order and move one place along each week.

## Example

```json
{
  "title": "Swap and share",
  "paper": "letter",
  "weekStart": "sun",
  "weekOf": "2026-03-01",
  "weeks": 2,
  "people": [{ "name": "Ava", "goal": 20, "prize": "Ice cream trip" }, { "name": "Ben", "goal": 20, "prize": "Ice cream trip" }],
  "chores": [
    { "name": "Walk the dog", "icon": "pet", "points": 2, "rotate": true },
    { "name": "Sort the recycling", "icon": "recycle", "points": 3, "days": ["wed", "sun"], "rotate": true },
    { "name": "Pack my school bag", "icon": "backpack", "days": "weekdays" }
  ]
}
```
