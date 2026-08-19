# Prompt: Build Slide 9 — "What We Will Build"

> Reusable prompt for a later session. Hand this to the agent when you are ready to
> (re)generate Slide 9 of the theory deck. Do not run it now.

## Task

Rewrite **Slide 9** of the presentation so it introduces the concrete demo that follows
the theory section. Slide 9 is the ~60-second bridge from the reusable architecture on
Slide 8 to live authoring in Copilot Studio. Edit the slide source and its content brief
only; regenerate the deck artifacts; do not touch any other slide.

- Slide source: `.scratch/theoretical-slides/generate-deck.js` (`addSlide9`)
- Content brief (source of truth for wording): `.scratch/theoretical-slides/spec.md`, "Slide 9 - What We Will Build"
- Build command: `node generate-deck.js` from `.scratch/theoretical-slides`

## Required content

**Title block**
- Title: **What We Will Build**
- Named artifact (emphasized): **Workplace Support Triage Agent**

**Framing line (high contrast, projection-readable)**
- **GitHub Issues stands in for enterprise ITSM. We will:**

**Five ordered, color-coded build steps** — colors must match the Slide 8 layer semantics:

| # | Step label | Slide 8 layer | Color |
|---|------------|---------------|-------|
| 1 | Set role and boundaries with instructions | Reasoning | Yellow |
| 2 | Read live tickets through GitHub MCP | Grounding / tools | Microsoft blue |
| 3 | Ground triage in the VPN guide + skill | Grounding / procedure | Microsoft blue |
| 4 | Confirm the proposed ticket update | Human control | Red |
| 5 | Run workflow: label, assign, notify Teams | Deterministic execution | Green |

Each step is a numbered badge plus a short verb-first label.

**Outcome banner (green-tinted, centered)**
- **Outcome: a raw support request becomes an assigned, actionable ticket.**

**Left visual**
- Full-height photo panel matching the deck's split-photo composition (droid presenting a glowing support-triage package).

## Speaker notes (must convey)

- This is the concrete implementation of the Slide 8 architecture.
- The agent is built manually, one capability at a time: instructions -> GitHub MCP -> VPN Troubleshooting Guide -> triage skill -> conversational confirmation -> workflow.
- GitHub Issues is a lightweight stand-in for an enterprise ITSM platform.
- Data, connections, workflow, assignee, and Teams destination are prepared beforehand; live time is spent on agent composition.
- Final workflow applies labels, adds the triage comment, assigns the ticket, notifies Teams.
- Timing: 60 seconds. Transition line: "Let's build it, one capability at a time."

## Hard constraints

- **Slide 8 must remain unchanged** — verify pixel-identical at 1280x720 against the pre-change render.
- Keep wording on the slide identical to the content brief in `spec.md` so source and generated deck do not drift.
- Use the term **VPN Troubleshooting Guide** consistently — never "runbook".
- No secrets, tenant identifiers, or product claims beyond the ITSM-substitute framing.
- Keep each step's text and colors together in one object (no parallel text/color arrays).

## Validation before done

- Rebuild the full deck with `SLIDE_NUMBER`, `SLIDE_COUNT`, and `OUTPUT_FILE` unset so the combined nine-slide deck is produced (not a single-slide build).
- Extract deck text/notes and confirm no stale "incident coordination" wording remains.
- Confirm rendered Slide 8 is pixel-identical to the pre-change render at 1280x720.
- Do a fresh visual pass on Slide 9: contrast, wrapping, spacing, and color consistency with Slide 8.
