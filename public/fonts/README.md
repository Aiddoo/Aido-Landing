# Aido fonts

Two SIL Open Font License families:

| Role | Family | Weights | Source |
|---|---|---|---|
| Headings and hand-written notes (`font-display`) | Aido Hand | 700 | Gaegu Bold, respaced (see below) |
| Body and UI (`font-sans`) | Wanted Sans 1.003 | 400, 600, 700 | The Wanted Sans Project Authors |

The licensed originals live in `scripts/fonts/source/` (not served). License texts: `gaegu-OFL.txt`,
`wanted-sans-OFL.txt`. Gaegu draws every syllable on one wide advance, so `generate-fonts.py` fits
each advance to its outline, enlarges the letters to match the body font and renames the result
to Aido Hand.

## Visitor assets: unicode-range slices

`src/components/fonts/web-fonts.css` (generated) is imported by `globals.css`, so the faces ship
inside the one bundled stylesheet. Korean pages use the families below, split into slices that the
browser downloads only when the page renders one of their characters. English pages use
`"<Family> Latin"`, one slice per face, so they never touch the Korean slices.

| Slice | Contents | Who downloads it |
|---|---|---|
| `home` | everything `/ko` renders in this face (Hangul, Latin, digits, punctuation) | Korean home, and most Korean pages |
| `ascii` | the rest of printable ASCII (list markers are not text nodes) | Korean pages that render one of them |
| `pages` | further characters from guides, compare and the invite pages | those pages |
| `updates` | further characters from patch notes | patch notes |
| `legal` | further characters from terms, privacy and account deletion | legal pages |
| `rest` | the remaining public text, so every glyph stays available | only a page that renders one of them |
| `latin` (`"<Family> Latin"`) | ASCII and what the English pages render (`한국어` included) | English pages |

`globals.css` maps `font-medium` to 600 so every weight utility keeps a real face. Aido Hand has
one weight (700); headings are already bold.

## Loading policy (CLS 0, no FOIT)

- **Exactly one preload per page**: the Aido Hand slice of the first heading,
  `koreanDisplayFont` (`home`) on Korean pages and `englishDisplayFont` (`latin`) on English pages.
  Never preload body weights.
- `font-display: swap` for both families.
- Every family has metric-adjusted fallbacks with `size-adjust`, `ascent-override`,
  `descent-override` and `line-gap-override` computed from the real font: Korean pages use
  `"<Family> Fallback Apple"` (Apple SD Gothic Neo) and `"<Family> Fallback Noto"` (Noto Sans CJK KR)
  weighted by the Korean public text, with separate faces for Hangul and for Latin letters, digits
  and spaces because one average made lines wrap differently after the swap; English pages use
  `"<Family> Fallback Arial"` weighted by the English text. The stacks in `globals.css` list them
  right after the web font.
- `/fonts/*` uses a one-year immutable cache. Never change the bytes of a hashed asset; the
  generator writes a new filename instead.

## Regeneration

Inputs: `src/components/fonts/data/font-subset-inputs.json` (text sources, page groups, families)
and `font-usage.json` (characters each built page renders per face, recorded in light and dark,
with the analytics consent card visible).

```bash
# 1. Record what every page renders.
pnpm build:production
VERCEL_ENV=production VERCEL=1 NEXT_PUBLIC_GA_MEASUREMENT_ID=G-TEST123 \
  NODE_OPTIONS='--import ./tests/browser/support/mock-invite-api.ts' pnpm start --port 3217 &
pnpm fonts:usage
# 2. Generate slices and the WOFF files for next/og, then check.
python3 -m venv /tmp/aido-font-tools
/tmp/aido-font-tools/bin/pip install 'fonttools[woff]==4.69.1'
rm public/fonts/*.woff2
/tmp/aido-font-tools/bin/python scripts/generate-fonts.py
pnpm test tests/assets/fonts.test.ts
```

Use the pinned version to keep the embedded license and attribution records in each subset.
When only text changes, step 2 alone keeps every glyph available (new characters fall into
`rest`); re-run step 1 when a page's copy changes noticeably, so that page does not download
`rest`. The generator refuses files over 300KiB and hash collisions. Python/fontTools and
Playwright are authoring tools only.

`tests/assets/fonts.test.ts` compares the public text with the manifest and checks that each face's
slices cover it exactly once with non-overlapping `unicode-range`s, that only declared slices remain
in `public/fonts`, WOFF2 signatures, content hashes, the 300KiB limit and the fallback metric
overrides. See [performance](../../docs/performance.md) for page transfer costs.
