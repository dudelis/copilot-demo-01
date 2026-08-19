# Create the First Theory Deck

Status: ready-for-human

## Parent

[Presentation specification](../spec.md)

## What to build

Create a reviewable PowerPoint presentation containing the approved title, presenter, theory, scenario, architecture, and live-demo transition slides from the specification. The result must work as a coherent 15-minute narrative, preserve exact approved wording, include speaker notes and transitions, and use one intentional visual system across the deck.

This slice is complete when Konstantin can present slides 1-9 without needing additional explanatory material outside the deck.

## Acceptance criteria

- [x] Slides 1-9 from the specification are present in the correct narrative order.
- [x] The title is exactly "AI Agents in Practice: From Enterprise Challenge to Working Agent" and no subtitle is added.
- [x] Exact approved on-slide wording is preserved, allowing only layout-driven line breaks.
- [x] Every slide includes a meaningful visual element and uses the shared visual motif (see spec.md revision note).
- [x] Speaker notes include the approved explanation, timing, transition, and relevant Microsoft Learn sources.
- [x] The complete theory section is paced for no more than 15 minutes.
- [x] Content QA confirms no missing text, placeholder content, or unsupported claims.
- [x] Visual QA includes rendered slide inspection and at least one fix-and-verify cycle.

## Blocked by

None - can start immediately.

## Comments

Built via the pptxgenjs "create from scratch" workflow in `generate-deck.js` (`npm run build` produces `ai-agents-in-practice-theory.pptx`). All 9 theory slides use the exact approved wording and the graphite/off-white palette with Microsoft accent colors. Speaker notes carry the explanation, timing, transition, and sources for every slide. Total theory pacing sums to ~11.5 minutes (20+40+60+90+90+90+120+120+60s), within the 15-minute budget.

**Design revision (superseded the original signal-path/dotted-line motif):** Konstantin reviewed the first build and rejected the circle-badge + dotted-connector-line visual system as generic. Per his direction, the deck was rebuilt around an original (non-franchise) sci-fi droid character shown in generated photographic scenes as the recurring "agent" motif, with solid color accent bars instead of thin lines. Narrative slides (1, 3, 4, 5, 6, 9) use real generated photography; process/structure slides (7, 8) kept clean bold vector diagrams for legibility, with one photo accent on slide 8 and a circular droid portrait anchoring the slide 7 loop. `spec.md`'s Visual Direction section was updated accordingly since Konstantin, the spec's own author, changed this element directly. All 10 generated images were reviewed for quality and IP risk (no trademarked characters/names/logos) before use.

QA performed:
- Content QA via `markitdown` + placeholder-text grep: clean.
- Visual QA: rendered all 9 slides to JPEG (PowerPoint COM export, since LibreOffice/pdftoppm weren't available on this machine) and inspected each for overlap, clipping, contrast, and spacing issues.
- Fix-and-verify cycle: found and fixed a leftover dev placeholder label on slide 1 (pre-photo version), and a text/arrow collision on slide 8 ("Controlled execution" title overlapped by a connector arrow) - moved the connector into a dedicated gutter column and re-verified. Also discovered and worked around a stale cached PowerPoint COM process that was causing rendered exports to reuse an old presentation instance instead of the freshly built file; killing the process before each export resolved it.

Note: `enterprise-workplace.jpg` and `content-check.md`, which existed in this folder early in the session, went missing from disk (folder isn't under git, so unrecoverable). Neither was needed for the final build.

Status set to `ready-for-human` for presenter review/approval of the generated deck before moving to issue 03.
