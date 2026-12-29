# De-branding summary

## Removed or neutralized

- No company or product names, logos, or design-system names in participant HTML.
- No external fonts, CDN scripts, analytics, or network calls.
- No `localStorage`, `sessionStorage`, cookies, or APIs.

## Visual

- **Palette:** Neutral charcoal / grey scale (`#1F2323`, `#2A2E2E`, `#F5F6F6`, etc.) replacing brand greens and blues while keeping semantic roles (primary button = dark fill, page = light grey, chips = light grey fill).
- **Typography:** System UI stack only (no Gilroy or other brand fonts).

## Content

- **Counsellor names:** Fictional names unchanged from approved mock data (e.g. Maren Ellison, Tobias Wren).
- **Photos:** Bundled portrait crops from [Unsplash](https://unsplash.com/) under `assets/portraits/c01.jpg`–`c10.jpg` (see `assets/portraits/UNSPLASH_CREDITS.md`). Same file per counsellor ID on directory cards, profile, and favourites. Images are local; the prototype does not load Unsplash at runtime.

## Unchanged (by requirement)

- Layout, spacing, component sizes, border radii, copy (except brand references), card information density, questionnaire placement per variant, accordion interaction model, and mock matching rules (language = only hard filter).

## Researcher-only material

- Do not distribute `README.md` or comparison tooling to participants if you add a researcher page later.