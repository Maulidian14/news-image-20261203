# news-image v4 — candidate notes (built 3 Dec 2026, ~18:40 WIB)

**Status: CANDIDATE ONLY — NOT SUBMITTED.** v2 stays live (submission
`01a23b3e-fc86-7356-9dfc-0e3dc7c1b9b0`, commit `643e240` on main).
Branch: `v4-candidate` (from `v3-candidate` 8d6cb1a). Render:
`entry-v4.png`, 1024×1024, 357,350 bytes, sha256
`f4bbdf5606593d341136ff4c03b19573751eca398def156af14197939b56024e`.
`main-v4.ts` re-renders byte-identical (verified: 3 independent renders,
same sha; `main-v4.ts` delivery to a scratch dir confirmed).

## Changes vs v3 — ONE fix: density (the judge's real complaint)

1. **List 28 → 22 items; type 10.5px → 12px; line-height 1.2 → 1.55.**
   Every item stays on ONE line (max line 34 chars incl. number + source;
   build script now fails any list line over 34 chars or text over 30).
   Columns 3, rows 8/7/7. Freed space went to line spacing, not content.
2. **Region strip: 1 cramped row → 2 rows of 6**, 11px (was 10px),
   gap 4px, padding 4px 8px. Chips still sum to the story total.
3. **Map: box 380 → 364px wide (still ≥ 1/3 of 1024), height 90 → 132px.**
   viewBox cropped from `0 0 332 200` to `0 10 332 160` (empty ocean bands
   removed) so the map draws ~25% larger (sea span 217px → 271px measured)
   instead of letterboxing small with wide cream margins.
4. **Map label collisions fixed (found on 2× zoom, v3-known deviation).**
   Kyiv's label moved above its pin; Brussels' label moved to the pin's
   left (empty Atlantic) — in v3 Kyiv's pin circle struck through the word
   "Brussels". All 12 pin labels now legible at 2× zoom.
5. **Hero art 96 → 104px** (measured 40.3% → ~42% of hero-card height;
   funded net-zero by small-card art 46 → 42px, page still ends at row
   1019 of 1024, footer fully visible). Small-card headline 18 → 19px.
   Hero headlines, decks, WHY, sources unchanged.

## Dropped stories (6, all verified in stories-20261203.json)

- #14 Germany space defence — duplicates the NATO defence theme in the
  same region (card 4 Brussels); W. EUROPE stays 4.
- #17 Nobel chair loses mandate — niche committee-internal row; the Nobel
  ceremony itself is NOT YET 10 Dec in DATE CHECK, so dropping also removes
  a confusable near-duplicate; W. EUROPE stays 4.
- #22 PNG rejects Bougainville — the LONGEST list line (38 chars incl.
  source); it cannot fit one line at 12px in a 3-column layout. Oceania
  keeps 2 stories (warmth + coalmine).
- #29 Storm floods S. California — weather item, softest N. AMERICA list
  item; N. AMERICA stays 5.
- #34 Argentina poverty hits 43.4% — single stat, softest S. AMERICA list
  item; S. AMERICA stays 3.
- #37 Hakimi, Chawinga win — sport awards, softest AFRICA list item;
  AFRICA stays 4.

## Text trims (meaning preserved — audit trail)

- "EU boards shadow tanker" → "EU boards tanker" (shadow-fleet qualifier
  trimmed; boarding event + EUNAVFOR source kept).
- "Police implicate Sánchez" → "Sánchez implicated" (same fact).
- "Trump clears Syria arms" → "Trump OKs Syria arms" (same fact).
- "China patrols near Japan" → "China patrols off Japan" (off = near).
- "China curbs robot exports" → "China curbs robots" (robot-export curbs).
- "Buffett tributes, dead 96" → "Buffett tributes, 96" (96 = his age;
  death date already in DATE CHECK).
- "Nvidia chief faces Congress" → "Nvidia chief grilled" (questioned by
  Congress).
- "Paraguay ex-first lady charged" → "Ex-first lady charged" (country
  qualifier trimmed; S. AMERICA dot kept; the CHARGE — the 3 Dec news,
  distinct from the 1 Dec arrest — is kept).
- "Bolivia jails coup chief" → "Coup chief jailed" (country trimmed;
  S. AMERICA dot kept).
- "Kenya starts oil production" → "Kenya starts oil output".
- "November record warmth" → "Nov record warmth".
- "Australia OKs coalmine" → "Aust. OKs coalmine".
- "NHS AI heart-attack test" → "NHS AI heart test".
- Source short forms (full names stay in the footer where listed):
  Reuters → Rtrs (2 items), Al Jazeera → AJ, France 24 → F24,
  Oxford → Oxf, The Hindu → Hindu, BBC Hindi → BBC.

## Kept unchanged from v3

13 cards (headlines/decks/WHY/sources/tags verbatim); 12 geographic-pure
regions; DATE CHECK discipline text + LEFT OUT list (only "All 41" →
"All 35"); 5-segment narrative timeline; 5 Key Figures; 10 footer sources
+ status legend; 12 map pins (card-based, unaffected by list renumbering);
Clipper tag SCHEDULED (purple); palet krem/navy/merah; hero headlines ≤6
words, present tense. Audited figures untouched: Nepal 5,366; Spain
PP 132 + Vox 52 = 184 of 350 (186 with UPN); Kyiv 24; Mauritania 224.

## Verification counts (build script enforces + eyeballed)

35 stories = 13 cards (3 big + 10 small) + 22 list · 12 regions, chips sum
35 (E. EUROPE 1 · W. EUROPE 4 · MIDDLE EAST 5 · E. ASIA 4 · S. ASIA 3 ·
SE ASIA 1 · OCEANIA 2 · N. AMERICA 5 · C. AMERICA 2 · S. AMERICA 3 ·
AFRICA 4 · GLOBAL 1) · 12 map pins · 5 timeline segments · 5 Key Figures ·
10 footer sources + status legend · WHY on all 13 cards · DATE CHECK
present (red box, "All 35 above first reported today").
Visual check: full page + 2× crops (heroes, small cards, list/map,
DATE CHECK/footer) + 768px downscale — no clipped text, footer fully
visible (last content row 1019/1024), all 22 list items one line, region
dots checked 2× per item against data-v4.json (14–15 W. EUROPE blue,
16–17 MIDDLE EAST red, 18 E. ASIA teal, 19 SE ASIA green, 20–21 S. ASIA
gold, 22 E. ASIA teal, 23–25 N. AMERICA brown, 26–27 S. AMERICA green,
28 C. AMERICA orange, 29 S. AMERICA green, 30–31 AFRICA gold, 32 MIDDLE
EAST red, 33–34 OCEANIA purple, 35 W. EUROPE blue). Numbers consistent:
224 (hero badge + deck + Key Figures + DATE CHECK), 24, 5,366 (Key Figures
+ list item 20). Re-rendered 3× byte-identical (sha f4bbdf56…).

## Known deviations / risks (honest)

- **List is 12px, not 13px.** 13px is the target, but 13px needs ~31
  chars/line max and 5 of the 22 items need 32–34 chars even after honest
  trims; at 13px they would wrap, breaking the one-line rule. 2 columns
  at 13px would fit the text but needs ~+105px of page height, which only
  fits by cutting hero art below its required range. 12px (+14% vs v3)
  with 1.55 line-height is the largest size that keeps every item on one
  line inside the 1024px budget.
- Playbook wants hero art ~50% of card height; v4 reaches ~42% (104px).
  50% would overflow the 1024px budget with 13 cards + DATE CHECK.
- 12 regions exceeds the playbook's "10 at most" — teardown explicitly
  required 11–12 geographic pure; followed the teardown (same as v3).
- Map pin labels are still tight in the Europe/Middle-East cluster, but
  all 12 are now legible (v3 had "Brussels" struck through by Kyiv's pin).
- Source abbreviations (Rtrs/AJ/F24/Oxf) are standard short forms; the
  full outlet names for Reuters, Al Jazeera, BBC, Guardian, etc. remain
  in the footer source list, except France 24 / Oxford / Folha / Rystad,
  which were never in the footer (same as v3).

## Files in v4/

- `data-v4.json` — 35 stories + timeline + datecheck (built by
  `build-data-v4.py` from v3 `data-v3.json`; transform script kept here).
- `template-v4.mjs`, `build-v4.mjs`, `render-v4.html`, `entry-v4.png`,
  `main-v4.ts` (digest-filled, byte-identical re-render verified).
