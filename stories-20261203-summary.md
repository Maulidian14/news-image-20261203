# News research — Thursday 3 December 2026
**Bounty:** `news-image-20261203` — "Sum up 3 December's world news in one image"
**Deadline:** Sat 5 Dec 2026 00:00 UTC (07:00 WIB) · **Prize:** $100 shared by top 50 (1st $20)
**File:** `stories-20261203.json` (this folder) — **49 stories, 8 regions**
**Research date:** Thu 3 Dec 2026 ~12:45 WIB · **Sources:** One Turn day edition 3 Dec (68 stories, crawled 05:45 UTC), Reuters, BBC, AP, AFP, NASA/EarthSky, Guardian, CNBC, TechCrunch, UN OHCHR, EUNAVFOR.

## Method / date rule
Date = news **reported/published on 3 Dec 2026**. Events that happened 2 Dec but were first reported/confirmed on 3 Dec count as 3 Dec news (the same convention as the One Turn day edition). Events whose reporting date is clearly 1 Dec or earlier are excluded — see `date_check.left_out` and `dropped` in the JSON.

## Region counts (49)
| Region | n |
|---|---|
| Asia-Pacific | 8 |
| Europe | 6 |
| Middle East | 6 |
| North America | 6 |
| Latin America | 6 |
| Africa | 6 |
| Global Economy/Tech | 5 |
| Climate/Science | 6 |

## 3 hero candidates (hero panels)
1. **#1 Kyiv — "Russian strikes kill 24 across Ukraine"** — German embassy + National Opera House damaged in central Kyiv, 10 dead in Kyiv, 6 at Kharkiv bus station, 90+ injured. Strongest visual: drone debris/fire in front of the embassy, opera house facade.
2. **#33 Mauritania — "224 dead as migrant boat capsizes"** — 395 aboard, 171 survived, boat from Bargny (Senegal) to Spain capsized near Nouadhibou. Strongest visual: overcrowded pirogue / rescue at sea. *Caution: sinking was 1 Dec; the 224 toll was confirmed 2–3 Dec — date the badge to the toll, not the sinking.*
3. **#44 Europa Clipper — "Europa Clipper slingshots past Earth"** — closest approach 20:14 UTC, ~3,200 km west of Africa, on the way to Jupiter (arrival Apr 2030). Strongest visual: spacecraft sweeping past Earth. The day's one hopeful/science image; balances two tragedies.

## Key figures (6, all unit-checked)
- 224 dead — migrant boat off Mauritania (BBC)
- 24 killed — Ukraine strikes (Interior Minister via AFP/BBC; BBC separately said ≥25 — use 24)
- $1.5 trillion — Trump FY2027 defence budget request (Truth Social)
- 20,000 tents — Gaza tents flooded (Hamas-run Gaza media office via Reuters; do NOT mix with civil defence's separate 2,000 buildings at collapse risk)
- 5,366 dead — Nepal August floods, revised toll (Nepal disaster authority via The Hindu)
- 6,086 deaths — Congo Bundibugyo Ebola outbreak as of 29 Nov (CDC via Healio)

## UTC strip (5)
01:27 Gaza tents · 02:00 OpenAI Dots rollout · 02:48 Papua toll at 17 · 03:46 Kyiv toll at 24 · 20:14 Europa Clipper closest approach

## Top-10 hints — all verified independently
- Kyiv 24 dead ✓ (see #1; 24 vs 25 discrepancy noted)
- Kim ends Beijing visit ✓ (#13; first state visit in 44 years, Tianjin tour, expected home Thu 3 Dec)
- "Clipper flies" ✓ (#44; Europa Clipper, 20:14 UTC)
- 224 dead off Mauritania ✓ (#33; see caution above)
- UN war crimes in Lebanon ✓ (#7; report published 1 Dec, presented 2 Dec, 3,798 killed 2 Mar–15 Jun 2026)

## Doubts / traps for the build (see `doubts` in JSON)
- **Mauritania date trap** (above) and early reports saying "more than 100" — that was the earlier, lower toll of the same boat, not a second boat.
- **Kyiv 24 vs 25** — provisional tolls; use "at least 24".
- **Gaza 20,000 vs 2,000** — different measures (tents flooded vs buildings at collapse risk).
- **UN Lebanon report** — published 1 Dec, not 3 Dec; do not badge it as released 3 Dec.
- **Buffett / OpenAI Dots** — death/announcement 1–2 Dec, 3 Dec is the tributes/rollout coverage.
- **AWS Trainium3SR speed** ("~5× / 2,200 tokens/sec") — from the EventGraph brief summarising re:Invent, not a directly opened AWS page; marked REPORTED.

## Dropped (5, in JSON)
Taiwan local-election claims (date unverifiable) · AI-agent credit-card theft 740,000 (aggregator only) · Pentagon China space-weapon test (reported 2 Dec, test in Oct) · Chile French-athletes geoglyph arrest (date unverified) · Russia/Albania-Libya vessel claim (incident 22 Nov).

## Left out (other days) / not yet (in JSON)
Left out: Sánchez term ending 1 Dec; Iran methanol toll 51 (data to 30 Nov, reported 1 Dec); Kabila Goma presser 1 Dec; Paraguay ex-first lady's *arrest* 1 Dec (only the 3 Dec *charge* is story #27).
Not yet: Nobel Peace Prize ceremony 10 Dec · Fort Hood execution 5 Dec · Mexico alert test 19 Mar 2027 · Europa Clipper Jupiter arrival Apr 2030.

## Not built
No image built, nothing submitted — research only, per task.
