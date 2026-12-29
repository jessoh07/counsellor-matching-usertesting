# Matching simulation (UserTesting prototype)

Not production logic. Mirrors documented Individual Matching rules at a high level.

## Rules implemented in `src/data.js`

| Preference type | Behaviour |
| --- | --- |
| **Language** | Hard filter: counsellors must speak at least one selected language. |
| **Modality (Video/Voice)** | Does not remove counsellors. Contributes to **Meets X preferences** only. Does not add to Best fit score in `evaluate()`. |
| **All other categories** | Soft: partial credit by `weight × (hits / selections)` added to `raw` score; counsellors can remain visible without matching every chip. |
| **Tie-breakers** | Fixed `effectiveness` + `capacity` on each mock counsellor; then next availability when sort is **Next availability**. |

## Sorting

- **Next availability:** `next` ISO timestamp ascending.
- **Best fit:** higher `raw` score first, then next availability.

After **Save changes**, if any **optional** preference is applied, the prototype switches to **Best fit** so ranking changes from specialty and similar prefs are visible without extra steps. If no optional preferences are applied, sort returns to **Next availability** (language/modality defaults only).

## Determinism

Same `applied` object + same `sort` always yields the same order. No randomness or session storage.

## Gaps vs production (flag, do not assume)

- Modality may affect matching in production beyond the meets badge; not simulated as a filter here.
- Session settings toolbar row (separate chips) from native/Figma handoff may differ from this accordion summary chips.
- Match percentages are not shown by design.