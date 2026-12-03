# The World in One Day — Thursday 3 December 2026

[![GitHub: Maulidian14/news-image-20261203](https://img.shields.io/badge/GitHub-Maulidian14%2Fnews--image--20261203-blue?logo=github)](https://github.com/Maulidian14/news-image-20261203)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Stories: 45](https://img.shields.io/badge/Stories-45-blue.svg)](./SOURCES.md)
[![Regions: 8](https://img.shields.io/badge/Regions-8-green.svg)](./SOURCES.md)

One image that sums up the world's news of **Thursday 3 December 2026**: 45 stories
across 8 regions, in a single newspaper front page — 13 illustrated cards (3 big
heroes + 10 small), a 32-story "Also On" list, a world map with numbered pins, a
UTC timeline, the day in numbers, and a date check that separates 3 December from
what happened before it and what was still to come.

## The image

`entry.png` — 1024×1024, 376,712 bytes. Every story is a real event first reported
on 3 December 2026, verified against a named news source that day; the full source
list per story and the regional breakdown are in [SOURCES.md](./SOURCES.md).

Headlines of the day: Russian strikes kill at least 24 across Ukraine and damage
the German embassy in Kyiv; the toll from the migrant boat off Mauritania is
confirmed at 224 dead; NASA's Europa Clipper slingshots past Earth on its way to
Jupiter; Kim Jong Un ends his first state visit to China; India passes its
delimitation bill; the US Senate passes the Epstein files bill II; Trump demands a
$1.5 trillion defence budget; the UAE quits the Sudan peace Quad; and the yen
passes 160 per dollar.

## How it is built

- `src/data.json` — all 45 stories (headline, deck, why-it-matters, source,
  region, city, UTC time) plus the map pins and the date check.
- `src/template.mjs` — renders the data into a self-contained HTML front page:
  hand-drawn flat SVG scenes per card, a simplified world map with numbered
  pins, date-check box, how-sure legend. Cream / navy / red / gold palette.
- `src/build.mjs` — validates `src/data.json` (45 stories, 13 cards, 32 list
  items, regions summing to 45, headlines of at most 6 words, decks within
  length), renders the page, then screenshots it at 1024×1024 into
  `entry.png` with a local headless Chromium (no network, no downloads).
  Two runs write byte-identical files.
- `render.html` — the generated page, kept for inspection.
- `main.ts` — the entrypoint. It copies the shipped `entry.png` to the
  output directory (re-rendering it first when a local Chromium is present,
  and using the render only when byte-identical). Run it with
  `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

## Date discipline

The date check on the page is explicit: the Mauritania boat capsized on 1 Dec
(only its toll of 224 was confirmed on 2–3 Dec), Warren Buffett died on 1 Dec
(3 Dec brought the tributes), the UN Lebanon report was published on 1 Dec
(3 Dec brought the reactions), and Spain's right won its seats on 29 Nov.
Nothing from another day is presented as 3 December news.

## License

MIT — see [LICENSE](./LICENSE).
