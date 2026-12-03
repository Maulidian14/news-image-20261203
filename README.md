# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Maulidian14/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Maulidian14/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image that sums up the world's news of **Thursday 3 December 2026**: 41 stories
across 12 regions, in a single newspaper front page — 13 illustrated cards (3 big
heroes + 10 small), a 28-story "Also On" list, a world map with numbered pins, a
day timeline, the day in numbers, and a date check that separates 3 December from
what happened before it and what was still to come. Entered in
[make.fun](https://make.fun/bounty/news-image-20261203)'s "Sum up 3 December's world
news in one image" bounty ($100 USDC).

> **v3 candidate (branch `v3-candidate`).** The live v2 entry stays on `main`
> (submission `01a23b3e-fc86-7356-9dfc-0e3dc7c1b9b0`); this branch is the
> unsubmitted v3 rebuild from the Top-10 teardown — 12 geographic regions,
> DATE CHECK with no card story left out, a narrative day timeline, a wider
> map, and bigger hero art. See `v3/NOTES-v3.md` for the audit trail.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The image

`entry.png` — 1024×1024, 353,777 bytes. Every story is a real event first reported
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

- `src/data.json` — all 41 stories (headline, deck, why-it-matters, source,
  region, city, timeline segment) plus the map pins and the date check.
- `src/template.mjs` — renders the data into a self-contained HTML front page:
  hand-drawn flat SVG scenes per card, a simplified world map with numbered
  pins, date-check box, how-sure legend. Cream / navy / red / gold palette.
- `src/build.mjs` — validates `src/data.json` (41 stories, 13 cards, 28 list
  items, regions summing to 41, headlines of at most 6 words, decks within
  length, DATE CHECK left-out free of card stories, Clipper tagged SCHEDULED), renders the page, then screenshots it at 1024×1024 into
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
(3 Dec brought the reactions), and Spain's right won on 29 Nov (PP 132 + Vox 52
= 184 of 350 seats; 186 with its UPN ally). The Nepal flood toll of 5,366 is
the total (1,451 previously declared + 3,915 missing declared dead on 3 Dec).
Nothing from another day is presented as 3 December news.

## License

MIT — see [LICENSE](./LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards</sub>
