# UserTesting — mobile counsellor matching (de-branded)

Interactive mobile prototype for external usability research. Based on Figma **Counsellor Preferences** mobile flows (`SUylHngKXDZnPiGYW6N5c4`, section **Test [A/B/C]**, node `652:111496`).

**Local only.** No commit, push, deploy, or GitHub Pages unless explicitly approved.

## Participant entry

| File | Use |
| --- | --- |
| `index.html` | **Default:** Instant matching directory, questionnaire card after 3rd counsellor (Variant A). |
| `version-a.html` | Same as `index.html`. |
| `version-b.html` | Compact questionnaire link above results. |
| `version-c.html` | Questionnaire card after 2nd counsellor. |

Send **one** standalone file per study cell. Do not link participants to a comparison page.

## Run locally

```bash
cd /Users/jessoh/Downloads/GS/usertesting-mobile-counsellor-matching
python3 -m http.server 8091 --bind 127.0.0.1
```

Open http://127.0.0.1:8091/index.html on a phone or mobile emulator (320–430px wide).

Rebuild after editing `src/`:

```bash
node build.mjs
```

## Matching simulation

See `docs/MATCHING_SIMULATION.md`. Language is the only hard filter; other preferences affect **Best fit** ranking. After **Save changes**, if any optional preference is applied, sort switches to **Best fit** so order changes are visible.

## Starting state (instant matching, first-time)

- **Directory:** English, Video, and Voice applied; no optional preferences; **no** badge on Personalize until optional prefs are saved.
- **Sort:** Next availability (default).
- **No** onboarding, tooltips, or researcher UI inside participant screens.

## Interactions included

Directory scroll, Personalize modal (accordion), chips, search, Show more/less, Your selections box, Clear selection, required Language/Modality guards, Save changes / Cancel, preference summary and count, mock re-rank, sort, favourites, profile, match confirmation (simulated), questionnaire entry, Show More Counsellors, Enter Direct Code (simulated), browser Back on sub-views.

## Assets

Portrait images live in `assets/portraits/` (stock/sample files bundled with the prototype). Counsellor names are fictional and fixed across screens.

## Docs

- `DEBRANDING.md` — what changed visually.
- `OPEN_QUESTIONS.md` — spec gaps; do not assume without PM/design confirmation.

## QA

```bash
python3 qa/verify_brand.py
```

Uses Chromium via Playwright if available; otherwise runs string checks only.