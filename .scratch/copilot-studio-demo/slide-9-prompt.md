# Slide 9 content brief — "What We Will Build"

> Content reference only. The combined deck generator is intentionally not part of this repository.

## Task

Use this wording when manually updating **Slide 9** of the presentation. Slide 9 is the
~60-second bridge from the reusable architecture on Slide 8 to live authoring in
Copilot Studio. The source of truth is `.scratch/theoretical-slides/spec.md`,
"Slide 9 - What We Will Build".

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
| 5 | Generate an engineer plan in an inline-agent workflow | Controlled execution | Green |

Each step is a numbered badge plus a short verb-first label.

**Outcome banner (green-tinted, centered)**
- **Outcome: a raw support request becomes an assigned, actionable ticket.**

**Left visual**
- Full-height photo panel matching the deck's split-photo composition (droid presenting a glowing support-triage package).

## Speaker notes (must convey)

- This is the concrete implementation of the Slide 8 architecture.
- The agent is built manually, one capability at a time: instructions -> GitHub MCP -> VPN Troubleshooting Guide -> triage skill -> conversational confirmation -> Generate engineer resolution plan.
- GitHub Issues is a lightweight stand-in for an enterprise ITSM platform.
- Data, connections, workflow, assignee, and Teams destination are prepared beforehand; live time is spent on agent composition.
- After confirmation, the skill updates GitHub through MCP and assigns `dudelis`; Generate engineer resolution plan runs an isolated inline agent grounded on specialist sources excluded from the main agent, generates Adaptive Card JSON, and posts the rendered card to Teams.
- Timing: 60 seconds. Transition line: "Let's build it, one capability at a time."

## Hard constraints

- **Slide 8 must remain unchanged** — verify pixel-identical at 1280x720 against the pre-change render.
- Keep wording on the slide identical to the content brief in `spec.md` so source and generated deck do not drift.
- Use the term **VPN Troubleshooting Guide** consistently — never "runbook".
- No secrets, tenant identifiers, or product claims beyond the ITSM-substitute framing.
- Keep each step's text and colors together in one object (no parallel text/color arrays).

## Content checks

- Confirm no stale "incident coordination" wording remains.
- Keep Slide 8 unchanged.
- Check Slide 9 contrast, wrapping, spacing, and color consistency with Slide 8.
