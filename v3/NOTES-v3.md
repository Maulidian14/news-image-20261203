# news-image v3 — candidate notes (built 3 Dec 2026, ~17:00 WIB)

**Status: CANDIDATE ONLY — NOT SUBMITTED.** v2 stays live (submission
`01a23b3e-fc86-7356-9dfc-0e3dc7c1b9b0`, commit `643e240` on main).
Branch: `v3-candidate`. Render: `entry-v3.png`, 1024×1024, 353,777 bytes,
sha256 `f30bb38fee2c7af796d9d40737708a5d832214471bb2c1683d049a7071641d69`.
`main-v3.ts` re-renders byte-identical (verified from /tmp cwd).

## Changes vs v2 (teardown items 1–5)

1. **Regions 8 → 12 geographic pure; stories 45 → 41.** ASIA-PACIFIC split
   into E. ASIA 4 / S. ASIA 3 / SE ASIA 1 / OCEANIA 3 (PNG Bougainville,
   Perth warmth, Hunter Valley coalmine — all from `stories-20261203.json`,
   nothing invented); EUROPE split E. 1 / W. 6; LATIN AMERICA split
   C. AMERICA 2 / S. AMERICA 4; ECONOMY/TECH + CLIMATE/SCIENCE removed from
   region count (stories re-homed geographically; Clipper → GLOBAL 1).
   Chips 1 line, sum = 41 ✓. Dropped from list: Bennett, OpenAI Dots, AWS
   Trainium3SR, wildlife crossing (duplicated themes, never region-unique).
2. **DATE CHECK fixed.** LEFT OUT no longer mentions any card story
   (Mauritania boat + UN Lebanon report removed from LEFT OUT; build script
   now fails if they appear there). Format ala #6: "Buffett died 1 Dec;
   today is the tributes. Spain voted 29 Nov: PP 132 + Vox 52 = 184 of 350
   (186 with UPN). Kim reached Beijing 1 Dec; today he heads home. Boat
   capsized 1 Dec; today is the confirmed toll of 224." LEFT OUT (truly
   absent only): Caine 1 Dec · Sánchez term ended 1 Dec · Iran methanol 51 ·
   Kabila Goma 1 Dec · Alaska quake 29–30 Nov. NOT YET kept.
3. **Timeline naratif 5 segmen** (was 5 raw UTC stamps): OVERNIGHT 01:27
   Gaza tents flood · EARLY 02:48 Papua toll 17 · MORNING 03:46 Kyiv toll 24
   · DAYTIME Kim ends China visit · TONIGHT 20:14 Clipper flyby. Clock times
   only where verified in research; OpenAI Dots filler removed. Hero 3 tag
   OFFICIAL → **SCHEDULED** (purple). No separate TONIGHT box: the only
   verified still-to-come item is the Clipper flyby itself, already TONIGHT
   in the timeline (Rajya Sabha / chess Game 8 not in our verified research).
4. **Map 332 → 380px wide (≥1/3); list 32 → 28 items.** On-map numbered pins
   kept; 12-item legend replaced by 1-line caption ("Pins mark each pictured
   story. 3 is global — the Clipper flyby, west of Africa."). List texts
   shortened so most items fit one line; sources kept per item; 3 columns kept.
5. **Hero art 62 → 96px** (~42% of hero card height, was ~30%); small-card
   art 32 → 46px. Redrawn: card 4 NATO (big star + large POLAND/RUSSIA
   flags), card 10 chart (tall bars + big "1.5TN" + $), card 13 yen (big ¥
   coin + $ coin + "160"). Hero 3 Clipper brightened: dark space navy →
   light blue sky + sun + bright Earth.

## Fact audit (live web search, 3 Dec 2026)

- **Nepal flood toll — KEEP 5,366.** AFP 3 Dec: "Nepal has declared dead
  3,915 people missing… taking the total number killed to 5,366" (1,451
  previously declared + 3,915 newly declared = 5,366). Reuters/AP confirm
  3,915 declared dead. #1/#3's "revised to 3,915" is the newly-declared
  subset, NOT the total — v2's 5,366 is the correct total. Same figure in
  banner + list item 23. Source: AFP via NAMPA/Reuters, 3 Dec 2026.
- **Spain seats — PP 132 + Vox 52 = 184 of 350 (186 with UPN).** Final
  provisional count (99.99%): PP 132, PSOE 116, Vox 52 (LSE Europpblog,
  ING Think, Xinhua). #7's "PP 134" was an early count (99% counted) later
  revised down to 132; 134+52=186 only coincides with the UPN-inclusive
  bloc total. v3 DATE CHECK states the full breakdown once, nowhere else.

## Verification counts (build script enforces all)

41 stories = 13 cards (3 big + 10 small) + 28 list · 12 regions, chips sum
41 · 12 map pins · 5 timeline segments · 5 Key Figures · 10 footer sources
+ status legend · WHY on all 13 cards · DATE CHECK present (red box).
Visual check at full size + 2× crops (heroes, list, DATE CHECK/footer):
no clipped text, footer fully visible, no internal number contradiction
(224 / 24 / 5,366 consistent in banner, cards, list, DATE CHECK).

## Known deviations / risks (honest)

- Playbook wants hero art ~50% of card height; v3 reaches ~42% (96px) —
  50% would overflow the 1024px budget with 13 cards + 28 list + DATE CHECK.
- Typography thresholds (hero ≥28px ✓ met; small-card headline 18px vs
  20px target; list 10.5px vs 13px target): 13px list text cannot fit 28
  items × 3 columns in the 1024px height without 2-line items overflowing
  the page (v2 shipped 10.5px list / 17px small headlines). Bumped from v2
  (24→28 hero, 17→18 small, 10.5 stays for list) rather than breaking layout.
- 12 regions exceeds the playbook's "10 at most" — teardown explicitly
  required 11–12 geographic pure; followed the teardown.
- Map pin labels still crowd in the Europe/Middle-East cluster (same as v2).
- Card 9 (Epstein bill) kept as v2: Senate passage was Wed 2 Dec, reported
  3 Dec (news-day convention) — same dating as v2, not relitigated.

## Files in v3/

- `data-v3.json` — 41 stories + timeline + datecheck (built by
  `build-data-v3.py` from v2 `src/data.json`; transform script kept here).
- `template-v3.mjs`, `build-v3.mjs`, `render-v3.html`, `entry-v3.png`,
  `main-v3.ts` (digest-filled, byte-identical re-render verified).
- Root copies on branch `v3-candidate`: `entry.png`, `render.html`,
  `main.ts`, `src/data.json`, `src/template.mjs`, `src/build.mjs`, README.
